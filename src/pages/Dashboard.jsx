
import {
  Users, BookOpen, GraduationCap, Award, ArrowUpRight,
  Clock, Play, TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const courses = [
  { title: "Full Stack Web Development", category: "DEVELOPMENT", progress: 75, color: "purple", time: "12h 30m" },
  { title: "Machine Learning Fundamentals", category: "ARTIFICIAL INTELLIGENCE", progress: 48, color: "blue", time: "8h 15m" },
  { title: "UI/UX Design Essentials", category: "DESIGN", progress: 90, color: "orange", time: "5h 40m" }
];

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { title: "Total Users", value: "1,284", change: "+12.5%", icon: Users, color: "purple" },
    { title: "Active Courses", value: "48", change: "+8.2%", icon: BookOpen, color: "blue" },
    { title: "Lessons Completed", value: "3,642", change: "+18.4%", icon: GraduationCap, color: "orange" },
    { title: "Certificates", value: "856", change: "+6.8%", icon: Award, color: "green" }
  ];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR LEARNING SPACE</span>
          <h1>Good evening, {user?.name?.split(" ")[0]}! <span>✦</span></h1>
          <p>Here's what's happening with your learning journey today.</p>
        </div>
        <span className="date-label">DECEMBER 2026</span>
      </div>

      <div className="welcome-banner">
        <div>
          <span>YOUR NEXT MILESTONE</span>
          <h2>Keep the momentum going.</h2>
          <p>You're making progress. Just a little more every day!</p>
          <Link to="/learning" className="banner-btn">Continue Learning <ArrowUpRight size={17} /></Link>
        </div>
        <div className="banner-art"><GraduationCap size={100} /></div>
        <div className="banner-orb"></div>
      </div>

      <div className="stats-grid">
        {stats.map(({ title, value, change, icon: Icon, color }) => (
          <div className="stat-card" key={title}>
            <div className="stat-top">
              <div className={`stat-icon ${color}`}><Icon size={21} /></div>
              <span className="stat-change"><TrendingUp size={13} /> {change}</span>
            </div>
            <h2>{value}</h2>
            <p>{title}</p>
          </div>
        ))}
      </div>

      <div className="section-heading">
        <div><h2>Continue learning</h2><p>Pick up where you left off.</p></div>
        <Link to="/courses" className="text-link">Explore courses <ArrowUpRight size={16} /></Link>
      </div>

      <div className="course-grid">
        {courses.map(course => (
          <div className="course-card" key={course.title}>
            <div className={`course-cover ${course.color}`}>
              <BookOpen size={35} />
              <span>{course.category}</span>
            </div>
            <div className="course-card-body">
              <h3>{course.title}</h3>
              <div className="progress-label"><span>Course progress</span><strong>{course.progress}%</strong></div>
              <div className="progress-track"><div className={`progress-fill ${course.color}`} style={{ width: `${course.progress}%` }} /></div>
              <div className="course-bottom"><span><Clock size={14} /> {course.time}</span><Link to="/learning"><Play size={15} /> Continue</Link></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
