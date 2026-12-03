
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, BookOpen, GraduationCap,
  ClipboardList, ChartNoAxesCombined, Award, LogOut, Sparkles
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "User Management", path: "/users", icon: Users },
  { name: "Courses", path: "/courses", icon: BookOpen },
  { name: "Learning", path: "/learning", icon: GraduationCap },
  { name: "Assessments", path: "/assessments", icon: ClipboardList },
  { name: "Progress", path: "/progress", icon: ChartNoAxesCombined },
  { name: "Certificates", path: "/certificates", icon: Award }
];

export default function Sidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Sparkles size={23} /></div>
        <div>
          <h2>OrbitLearn</h2>
          <span>LEARNING SPACE</span>
        </div>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav className="side-links">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            to={path}
            end={path === "/"}
            key={path}
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-profile">
          <div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <div className="profile-info">
            <strong>{user?.name}</strong>
            <span>{user?.role}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}
