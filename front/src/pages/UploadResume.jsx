
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileText, X, Sparkles } from "lucide-react";

import api from "../services/api";

const UploadResume = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [targetRole, setTargetRole] = useState("MERN Stack Developer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Maximum PDF size is 5MB");
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select your resume");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("resume", file);
      formData.append("targetRole", targetRole);
      formData.append("jobDescription", jobDescription);

      const { data } = await api.post(
        "/resumes/upload",
        formData
      );

      navigate(`/analysis/${data.resume.id}`, {
        state: { resume: data.resume }
      });

    } catch (err) {
      setError(
        err.response?.data?.message || "Resume analysis failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">AI POWERED</span>
          <h1>Upload Your Resume</h1>
          <p>Let AI analyze your resume and improve your career profile.</p>
        </div>
      </div>

      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="panel upload-panel">
          <div className="panel-heading">
            <div>
              <h3>Resume Document</h3>
              <p>Upload your latest resume in PDF format.</p>
            </div>
            <FileText color="#6237ed"/>
          </div>

          <label className="drop-zone">
            <input
              type="file"
              accept=".pdf,application/pdf"
              hidden
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {file ? (
              <>
                <FileText size={45} color="#6035ed"/>
                <h3>{file.name}</h3>
                <p>{(file.size / 1024).toFixed(1)} KB</p>
              </>
            ) : (
              <>
                <UploadCloud size={48}/>
                <h3>Drag and drop your resume</h3>
                <p>Or click to browse your files</p>
                <span>PDF only · Maximum 5MB</span>
              </>
            )}
          </label>

          {file && (
            <button
              type="button"
              className="remove-file"
              onClick={() => setFile(null)}
            >
              <X size={16}/> Remove file
            </button>
          )}

          <label className="field-label">Target Job Role</label>
          <input
            className="form-input"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="MERN Stack Developer"
            required
          />

          <label className="field-label">
            Job Description <span>(Optional)</span>
          </label>

          <textarea
            className="form-textarea"
            rows="6"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here for more accurate matching..."
          />

          {error && <div className="error-message">{error}</div>}

          <button
            className="primary-btn analyze-btn"
            disabled={loading}
          >
            <Sparkles size={18}/>
            {loading ? "Gemini AI is analyzing..." : "Analyze My Resume"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadResume;
