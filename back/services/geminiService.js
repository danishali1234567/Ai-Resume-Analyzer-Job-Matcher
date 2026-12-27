
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

export const analyzeResumeWithAI = async (
  resumeText,
  jobDescription = "",
  targetRole = "MERN Stack Developer"
) => {
  try {
    // Check API key
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing in .env file");
    }

    // Initialize Gemini AI
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    // Gemini Prompt
    const prompt = `
You are an expert technical recruiter and ATS resume analyzer.

Analyze the following resume for this target role:
${targetRole}

JOB DESCRIPTION:
${jobDescription || "No job description provided. Use a standard MERN Stack Developer job profile."}

RESUME:
${resumeText}

Evaluate only information supported by the resume.
Do not invent candidate experience or skills.

Return ONLY valid JSON in this exact structure:

{
  "score": 78,
  "summary": "Short professional resume summary",
  "skills": ["React", "Node.js", "MongoDB"],
  "missingSkills": ["TypeScript", "Docker"],
  "matchedSkills": ["React", "Node.js"],
  "jobMatch": 75,
  "experienceMatch": 80,
  "keywordMatch": 70,
  "strengths": ["Good technical knowledge"],
  "weaknesses": ["Missing measurable achievements"],
  "suggestions": ["Add measurable project achievements"],
  "missingKeywords": ["REST API"],
  "interviewQuestions": [
    {
      "question": "What is middleware in Express.js?",
      "answer": "Middleware functions execute during the request-response cycle.",
      "difficulty": "Easy"
    }
  ]
}

Rules:
1. All scores must be between 0 and 100.
2. Score should reflect resume quality and target role relevance.
3. Identify actual skills from the resume.
4. Missing skills should be relevant to the target role.
5. Generate 10 technical interview questions.
6. Include short model answers.
7. Provide practical resume suggestions.
8. Do not claim that a skill is present if it is not supported by the resume.
`;

    // Retry System
    let response;
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        console.log(`Gemini API Attempt ${attempt}/${maxAttempts}`);

        response = await ai.models.generateContent({
          model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        });

        break;

      } catch (error) {
        const status = Number(error.status || error.code);

        const retryableErrors = [408, 429, 500, 502, 503, 504];

        if (!retryableErrors.includes(status) || attempt === maxAttempts) {
          throw error;
        }

        const delay = 2000 * Math.pow(2, attempt - 1);

        console.log(
          `Gemini temporarily unavailable. Retrying in ${delay / 1000} seconds...`
        );

        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }

    // Get AI Response
    const rawText = response?.text;

    if (!rawText) {
      throw new Error("Gemini returned an empty response");
    }

    // Clean JSON response
    const cleanedText = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const result = JSON.parse(cleanedText);

    // Validate scores
    const validScore = (value) =>
      Math.max(0, Math.min(100, Number(value) || 0));

    result.score = validScore(result.score);
    result.jobMatch = validScore(result.jobMatch);
    result.experienceMatch = validScore(result.experienceMatch);
    result.keywordMatch = validScore(result.keywordMatch);

    console.log("Resume analyzed successfully!");

    return result;

  } catch (error) {
    console.error("Gemini AI Error:", error.message);
    throw error;
  }
};
