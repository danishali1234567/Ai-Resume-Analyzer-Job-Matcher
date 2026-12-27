
import fs from "fs/promises";
import Resume from "../models/Resume.js";
import { analyzeResumeWithAI } from "../services/geminiService.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

// Upload and Analyze Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Extract PDF text
    const fileBuffer = await fs.readFile(req.file.path);

    const pdfData = await pdfParse(fileBuffer);

    const extractedText = pdfData.text?.trim();

    if (!extractedText) {
      await fs.unlink(req.file.path).catch(() => {});

      return res.status(400).json({
        success: false,
        message: "Could not extract text from PDF",
      });
    }

    const { targetRole, jobDescription } = req.body;

    // Gemini AI Analysis
    const analysis = await analyzeResumeWithAI(
      extractedText,
      jobDescription || "",
      targetRole || "MERN Stack Developer"
    );

    // Save Resume in MongoDB
    const resume = await Resume.create({
      user: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      targetRole: targetRole || "MERN Stack Developer",
      jobDescription: jobDescription || "",
      extractedText,
      analysis,
      score: analysis.score || 0,
    });

    return res.status(201).json({
      success: true,
      message: "Resume uploaded and analyzed successfully",
      resume: {
        id: resume._id,
        fileName: resume.fileName,
        targetRole: resume.targetRole,
        score: resume.score,
        analysis: resume.analysis,
        createdAt: resume.createdAt,
      },
    });

  } catch (error) {
    console.error("Upload Resume Error:", error);

    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Resume upload failed",
    });
  }
};


// Delete Resume
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Delete PDF file
    if (resume.filePath) {
      await fs.unlink(resume.filePath).catch(() => {});
    }

    // Delete from MongoDB
    await Resume.findByIdAndDelete(resume._id);

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });

  } catch (error) {
    console.error("Delete Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete resume",
    });
  }
};
