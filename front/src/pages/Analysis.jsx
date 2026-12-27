
import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

import {
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  BrainCircuit,
  Target
} from "lucide-react";

import api from "../services/api";
import ScoreCard from "../components/ScoreCard";

const Analysis = () => {
  const { id } = useParams();
  const location = useLocation();

  const [resume, setResume] = useState(
    location.state?.resume || null
  );

  const [loading, setLoading] = useState(!resume);

  useEffect(() => {
    if (!id || resume) return;

    const fetchAnalysis = async () => {
      try {
        const { data } = await api.get(`/resumes/${id}`);
        setResume(data.resume);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [id, resume]);

  if (loading) {
    return <div className="loading">Loading analysis...</div>;
  }

  if (!resume) {
    return (
      <div className="empty-state">
        Analysis not found.
      </div>
    );
  }

  const result = resume.analysis || {};

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">GEMINI AI REPORT</span>
          <h1>Resume Analysis</h1>
          <p>{resume.fileName}</p>
        </div>
      </div>

      <div className="analysis-top">
        <div className="panel main-score">
          <ScoreCard
            title="Overall Resume Score"
            score={result.score ?? resume.score}
          />
          <p>{result.summary}</p>
        </div>

        <div className="analysis-metrics">
          <div className="panel metric-card">
            <Target color="#6539e9"/>
            <strong>{result.jobMatch ?? 0}%</strong>
            <span>Job Match</span>
          </div>

          <div className="panel metric-card">
            <BrainCircuit color="#2675eb"/>
            <strong>{result.experienceMatch ?? 0}%</strong>
            <span>Experience Match</span>
          </div>

          <div className="panel metric-card">
            <CheckCircle color="#16a36a"/>
            <strong>{result.keywordMatch ?? 0}%</strong>
            <span>Keyword Match</span>
          </div>
        </div>
      </div>

      <div className="analysis-grid">
        <div className="panel">
          <h3><CheckCircle color="#16a36a"/> Skills Detected</h3>

          <div className="tag-list">
            {(result.skills || []).map((skill, index) => (
              <span className="skill-tag" key={index}>
                {skill}
              </span>
            ))}
          </div>

          <h3 className="section-gap">
            <Target color="#6335ed"/> Matched Skills
          </h3>

          <div className="tag-list">
            {(result.matchedSkills || []).map((skill, index) => (
              <span className="skill-tag" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3><AlertTriangle color="#e69a20"/> Missing Skills</h3>

          <div className="tag-list">
            {(result.missingSkills || []).map((skill, index) => (
              <span className="missing-tag" key={index}>
                {skill}
              </span>
            ))}
          </div>

          <h3 className="section-gap">Missing Keywords</h3>

          <div className="tag-list">
            {(result.missingKeywords || []).map((skill, index) => (
              <span className="missing-tag" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3><CheckCircle color="#16a36a"/> Resume Strengths</h3>

          {(result.strengths || []).map((item, index) => (
            <div className="analysis-list-item" key={index}>
              <CheckCircle size={17}/>
              {item}
            </div>
          ))}
        </div>

        <div className="panel">
          <h3><AlertTriangle color="#e69a20"/> Weaknesses</h3>

          {(result.weaknesses || []).map((item, index) => (
            <div className="analysis-list-item" key={index}>
              <AlertTriangle size={17}/>
              {item}
            </div>
          ))}
        </div>

        <div className="panel full-panel">
          <h3><Lightbulb color="#6539e9"/> AI Resume Improvement Suggestions</h3>

          <div className="suggestion-grid">
            {(result.suggestions || []).map((item, index) => (
              <div className="suggestion-item" key={index}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel full-panel">
          <h3><BrainCircuit color="#6539e9"/> AI Interview Questions</h3>

          {(result.interviewQuestions || []).map((item, index) => (
            <details className="question-item" key={index}>
              <summary>
                <span>Q{index + 1}. {item.question}</span>
                <span className="difficulty">{item.difficulty}</span>
              </summary>

              <div className="answer-box">
                <strong>Suggested Answer</strong>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analysis;
