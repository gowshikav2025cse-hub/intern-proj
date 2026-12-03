
import {
  Users,
  BookOpen,
  GraduationCap,
  Award,
  TrendingUp,
  UserPlus,
  ClipboardList,
  ArrowUpRight,
  ShieldCheck,
  LogOut
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const stats = [
    {
      title: "Total Users",
      value: "1,284",
      change: "+12.5%",
      icon: Users,
      color: "purple"
    },
    {
      title: "Total Courses",
      value: "48",
      change: "+8.2%",
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Active Instructors",
      value: "36",
      change: "+5.4%",
      icon: GraduationCap,
      color: "orange"
    },
    {
      title: "Certificates Issued",
      value: "856",
      change: "+18.6%",
      icon: Award,
      color: "green"
    }
  ];

  const activities = [
    { name: "Aarav Kumar", action: "Registered as Student", time: "10 min ago" },
    { name: "Priya Sharma", action: "Created a new course", time: "30 min ago" },
    { name: "Meera Nair", action: "Completed UI/UX Design", time: "1 hour ago" },
    { name: "Rahul Das", action: "Attempted an assessment", time: "2 hours ago" }
  ];

  const modules = [
    { title: "User Management", description: "Manage students and instructors", icon: Users, path: "/users" },
    { title: "Course Management", description: "Create and manage courses", icon: BookOpen, path: "/courses" },
    { title: "Learning Management", description: "Manage lessons and materials", icon: GraduationCap, path: "/learning" },
    { title: "Assessments & Quizzes", description: "Manage tests and assessments", icon: ClipboardList, path: "/assessments" },
    { title: "Progress Tracking", description: "Monitor learner performance", icon: TrendingUp, path: "/progress" },
    { title: "Certifications", description: "View completed certifications", icon: Award, path: "/certificates" }
  ];

  return (
    <div className="page-content">

      <div className="page-heading admin-page-heading">
        <div>
          <span className="eyebrow">ADMINISTRATION CENTER</span>
          <h1>Welcome, {user?.name || "Admin"}!</h1>
          <p>Manage your platform, users and learning activities.</p>
        </div>

        <div className="admin-heading-actions">
          <span className="category-tag">
            <ShieldCheck size={15} /> Administrator
          </span>

          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </div>

      <div className="welcome-banner">
        <div>
          <span>ORBITLEARN ADMIN CONTROL</span>
          <h2>Everything under control.</h2>
          <p>Monitor your learning platform and manage all activities from one place.</p>
          <Link to="/users" className="banner-btn">
            Manage Users <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="banner-art">
          <ShieldCheck size={100} />
        </div>

        <div className="banner-orb"></div>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-top">
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={21} />
                </div>

                <span className="stat-change">
                  <TrendingUp size={13} /> {item.change}
                </span>
              </div>

              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </div>
          );
        })}
      </div>

      <div className="section-heading">
        <div>
          <h2>Platform Management</h2>
          <p>Access all administration modules.</p>
        </div>
      </div>

      <div className="quiz-grid">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link
              to={module.path}
              className="quiz-card admin-module"
              key={module.title}
            >
              <div className="stat-icon purple">
                <Icon size={23} />
              </div>

              <h3>{module.title}</h3>
              <p>{module.description}</p>

              <span className="text-link">
                Open Module <ArrowUpRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="section-heading">
        <div>
          <h2>Recent Activities</h2>
          <p>Latest activities across your platform.</p>
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h2>Activity Overview</h2>
            <p>Recent platform updates</p>
          </div>
        </div>

        <div className="activity-list">
          {activities.map((activity, index) => (
            <div className="lesson-card" key={index}>
              <div className="lesson-icon">
                <UserPlus size={22} />
              </div>

              <div className="lesson-info">
                <h3>{activity.name}</h3>
                <span>{activity.action}</span>
              </div>

              <small>{activity.time}</small>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
