
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Upload,
  FileText,
  History,
  LogOut,
  BrainCircuit,
  UserRound
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <BrainCircuit size={25} />
        </div>

        <div>
          <h2>ResumeAI</h2>
          <small>Smart Career Assistant</small>
        </div>
      </div>

      <p className="nav-heading">MENU</p>

      <nav className="side-nav">
        <NavLink to="/" end>
          <LayoutDashboard /> Dashboard
        </NavLink>

        <NavLink to="/upload">
          <Upload /> Upload Resume
        </NavLink>

        <NavLink to="/analysis">
          <FileText /> Analysis
        </NavLink>

        <NavLink to="/history">
          <History /> History
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/profile">
          <UserRound /> Profile
        </NavLink>

        <button onClick={handleLogout}>
          <LogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
