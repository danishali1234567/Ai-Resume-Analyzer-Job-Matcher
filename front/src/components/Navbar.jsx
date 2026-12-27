
import { Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="top-navbar">
      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search analysis..." />
      </div>

      <div className="nav-user">
        <button className="notification">
          <Bell size={20} />
          <span />
        </button>

        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="user-info">
          <strong>{user?.name}</strong>
          <small>Candidate</small>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
