
import { useState } from "react";
import { PlayCircle, CheckCircle2, Clock, BookOpen } from "lucide-react";

const initialLessons = [
  { id: 1, course: "Full Stack Development", title: "Introduction to Web Development", duration: "18 min", completed: true },
  { id: 2, course: "Full Stack Development", title: "HTML and CSS Fundamentals", duration: "32 min", completed: false },
  { id: 3, course: "Machine Learning", title: "Introduction to Machine Learning", duration: "25 min", completed: true },
  { id: 4, course: "Machine Learning", title: "Supervised Learning", duration: "40 min", completed: false },
  { id: 5, course: "UI/UX Design", title: "Design Thinking Principles", duration: "20 min", completed: false }
];

export default function LearningManagement() {
  const [lessons, setLessons] = useState(initialLessons);
  const [selected, setSelected] = useState("All");

  const courses = ["All", ...new Set(lessons.map(l => l.course))];
  const filtered = lessons.filter(l => selected === "All" || l.course === selected);
  const completed = lessons.filter(l => l.completed).length;

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><span className="eyebrow">LEARNING CENTER</span><h1>Learning Management</h1><p>Access lessons, learning materials and course content.</p></div>
        <span className="category-tag">{completed}/{lessons.length} Lessons Completed</span>
      </div>

      <div className="welcome-banner learning-banner">
        <div><span>YOUR LEARNING JOURNEY</span><h2>Knowledge grows one lesson at a time.</h2><p>Complete your lessons and build your skills consistently.</p></div>
        <div className="banner-art"><BookOpen size={95} /></div>
      </div>

      <div className="section-heading"><div><h2>Learning materials</h2><p>Choose a course to explore its lessons.</p></div></div>

      <div className="filter-row">
        {courses.map(course => <button key={course} onClick={() => setSelected(course)} className={selected === course ? "filter-btn selected" : "filter-btn"}>{course}</button>)}
      </div>

      <div className="lesson-list">
        {filtered.map(lesson => (
          <div className="lesson-card" key={lesson.id}>
            <div className="lesson-icon"><PlayCircle size={25} /></div>
            <div className="lesson-info"><span>{lesson.course}</span><h3>{lesson.title}</h3><small><Clock size={14} /> {lesson.duration}</small></div>
            <button className={lesson.completed ? "completed-btn" : "primary-btn"} onClick={() => setLessons(lessons.map(l => l.id === lesson.id ? { ...l, completed: !l.completed } : l))}>
              {lesson.completed ? <><CheckCircle2 size={17} /> Completed</> : <><PlayCircle size={17} /> Mark Complete</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
