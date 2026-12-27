
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Trash2, Eye } from "lucide-react";

import api from "../services/api";

const History = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    try {
      const { data } = await api.get("/resumes/history");
      setResumes(data.resumes);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const deleteAnalysis = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/resumes/${id}`);

      setResumes((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (error) {
      alert("Unable to delete analysis");
    }
  };

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR RECORDS</span>
          <h1>Analysis History</h1>
          <p>All your previous resume analyses.</p>
        </div>
      </div>

      <div className="panel history-panel">
        {loading ? (
          <div className="loading">Loading history...</div>
        ) : resumes.length ? (
          <div className="table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Resume</th>
                  <th>Target Role</th>
                  <th>Score</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {resumes.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="file-cell">
                        <FileText color="#6335ed"/>
                        {item.fileName}
                      </div>
                    </td>

                    <td>{item.targetRole}</td>

                    <td>
                      <span className="recent-score">
                        {item.score}/100
                      </span>
                    </td>

                    <td>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      <div className="table-actions">
                        <Link to={`/analysis/${item._id}`}>
                          <Eye size={18}/>
                        </Link>

                        <button onClick={() => deleteAnalysis(item._id)}>
                          <Trash2 size={18}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <FileText size={40}/>
            <h3>No analysis history</h3>
            <p>Upload your first resume to get started.</p>
            <Link className="primary-btn" to="/upload">
              Upload Resume
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
