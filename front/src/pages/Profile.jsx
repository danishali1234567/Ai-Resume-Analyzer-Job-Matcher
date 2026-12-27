
import { useAuth } from "../context/AuthContext";
import { UserRound, Mail, CalendarDays } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your account information.</p>
        </div>
      </div>

      <div className="panel profile-panel">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <h2>{user?.name}</h2>
        <p>ResumeAI Candidate</p>

        <div className="profile-detail">
          <UserRound/>
          <span>Name</span>
          <strong>{user?.name}</strong>
        </div>

        <div className="profile-detail">
          <Mail/>
          <span>Email</span>
          <strong>{user?.email}</strong>
        </div>

        <div className="profile-detail">
          <CalendarDays/>
          <span>Account</span>
          <strong>Registered User</strong>
        </div>
      </div>
    </div>
  );
};

export default Profile;
