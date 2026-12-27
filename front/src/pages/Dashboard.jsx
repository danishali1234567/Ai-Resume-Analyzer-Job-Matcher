
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  TrendingUp,
  Target,
  Award,
  ArrowUpRight,
  Upload
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";

import api from "../services/api";
import ScoreCard from "../components/ScoreCard";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsRes, historyRes] = await Promise.all([
          api.get("/resumes/stats"),
          api.get("/resumes/history")
        ]);

        setStats(statsRes.data.stats);
        setHistory(historyRes.data.resumes);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  const recent = history.slice(0, 5);

  const trendData = [...history]
    .slice(0, 7)
    .reverse()
    .map((item, index) => ({
      name: `Analysis ${index + 1}`,
      score: item.score
    }));

  const skillData = [
    { name: "React", value: 90 },
    { name: "Node", value: 80 },
    { name: "MongoDB", value: 75 },
    { name: "Express", value: 85 },
    { name: "JavaScript", value: 95 }
  ];

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Analysis Dashboard</h1>
          <p>Track your resume performance and career progress.</p>
        </div>

        <Link to="/upload" className="primary-btn upload-action">
          <Upload size={18} /> New Analysis
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><FileText /></div>
          <span>Total Analyses</span>
          <h2>{stats?.totalAnalyses || 0}</h2>
          <small>Resume submissions</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><Award /></div>
          <span>Average Score</span>
          <h2>{stats?.averageScore || 0}/100</h2>
          <small>Across all analyses</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon pink"><Target /></div>
          <span>Latest Score</span>
          <h2>{stats?.latestScore || 0}/100</h2>
          <small>Most recent resume</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><TrendingUp /></div>
          <span>Target Role</span>
          <h2 className="role-text">MERN Stack</h2>
          <small>Developer</small>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel score-panel">
          <div className="panel-heading">
            <div>
              <h3>Resume Performance</h3>
              <p>Your latest resume score</p>
            </div>
            <span className="live-dot">Live Data</span>
          </div>

          <ScoreCard
            title="Overall Resume Score"
            score={stats?.latestScore || 0}
          />

          <div className="score-details">
            <div>
              <strong>{stats?.averageScore || 0}%</strong>
              <span>Average Score</span>
            </div>
            <div>
              <strong>{stats?.totalAnalyses || 0}</strong>
              <span>Analyses</span>
            </div>
          </div>
        </div>

        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Analysis Trends</h3>
              <p>Resume score history</p>
            </div>
          </div>

          {trendData.length ? (
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6335ed" stopOpacity={0.35}/>
                    <stop offset="100%" stopColor="#6335ed" stopOpacity={0}/>
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="name"/>
                <YAxis domain={[0, 100]}/>
                <Tooltip/>
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#6335ed"
                  strokeWidth={3}
                  fill="url(#scoreGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state">
              Upload your first resume to see trends.
            </div>
          )}
        </div>
      </div>

      <div className="dashboard-grid bottom-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Top Required Skills</h3>
              <p>Example MERN role skill profile</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={skillData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false}/>
              <XAxis dataKey="name"/>
              <YAxis domain={[0, 100]}/>
              <Tooltip/>
              <Bar dataKey="value" fill="#6035e8" radius={[6, 6, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Your recent resume analysis</p>
            </div>

            <Link to="/history" className="view-link">
              View all <ArrowUpRight size={15}/>
            </Link>
          </div>

          {recent.length ? recent.map((item) => (
            <Link
              className="recent-item"
              key={item._id}
              to={`/analysis/${item._id}`}
            >
              <div className="recent-icon"><FileText/></div>

              <div className="recent-info">
                <strong>{item.fileName}</strong>
                <small>{new Date(item.createdAt).toLocaleDateString()}</small>
              </div>

              <span className="recent-score">{item.score}</span>
            </Link>
          )) : (
            <div className="empty-state">
              No analysis yet. Upload your resume to start.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
