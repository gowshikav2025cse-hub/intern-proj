
import { Search, Bell, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="topbar">
      <div className="mobile-brand"><Menu size={22} /> OrbitLearn</div>
      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search courses, lessons, users..." />
        <kbd>⌘ K</kbd>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" title="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        <div className="topbar-user">
          <div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <div>
            <strong>{user?.name}</strong>
            <span>{user?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
