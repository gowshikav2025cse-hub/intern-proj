
import { useState } from "react";
import { Award, TrendingUp, Clock, BookOpen, Download } from "lucide-react";

const initialProgress = [
  { id: 1, course: "Full Stack Development", instructor: "Priya Sharma", progress: 75, lessons: "15/20", status: "In Progress" },
  { id: 2, course: "Machine Learning", instructor: "Arun Kumar", progress: 100, lessons: "18/18", status: "Completed" },
  { id: 3, course: "UI/UX Design", instructor: "Meera Nair", progress: 90, lessons: "9/10", status: "In Progress" },
  { id: 4, course: "Python Programming", instructor: "John David", progress: 100, lessons: "12/12", status: "Completed" }
];

export default function ProgressCertification() {
  const [progress] = useState(initialProgress);
  const completed = progress.filter(c => c.progress === 100);
  const [certificate, setCertificate] = useState(null);

  const downloadCertificate = course => {
    const content = `
      ORBITLEARN - CERTIFICATE OF COMPLETION

      This certificate is proudly presented to
      LEARNER

      for successfully completing the course:
      ${course}

      Date: ${new Date().toLocaleDateString()}
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${course.replaceAll(" ", "_")}_certificate.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><span className="eyebrow">YOUR ACHIEVEMENTS</span><h1>Progress & Certification</h1><p>Track your learning milestones and celebrate your success.</p></div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="stat-icon purple"><BookOpen /></div><h2>{progress.length}</h2><p>Enrolled Courses</p></div>
        <div className="stat-card"><div className="stat-icon green"><Award /></div><h2>{completed.length}</h2><p>Courses Completed</p></div>
        <div className="stat-card"><div className="stat-icon blue"><TrendingUp /></div><h2>{Math.round(progress.reduce((a, c) => a + c.progress, 0) / progress.length)}%</h2><p>Average Progress</p></div>
        <div className="stat-card"><div className="stat-icon orange"><Clock /></div><h2>36h</h2><p>Learning Time</p></div>
      </div>

      <div className="section-heading"><div><h2>Course progress</h2><p>Your progress across all enrolled courses.</p></div></div>
      <div className="panel progress-panel">
        {progress.map(course => (
          <div className="progress-item" key={course.id}>
            <div className="progress-item-top"><div><h3>{course.course}</h3><span>{course.instructor} · {course.lessons} lessons</span></div><span className={`status ${course.status === "Completed" ? "active" : "pending"}`}>{course.status}</span></div>
            <div className="progress-label"><span>Completion</span><strong>{course.progress}%</strong></div>
            <div className="progress-track"><div className="progress-fill purple" style={{ width: `${course.progress}%` }} /></div>
          </div>
        ))}
      </div>

      <div className="section-heading"><div><h2>Your certificates</h2><p>Certificates earned from successfully completed courses.</p></div></div>
      <div className="certificate-grid">
        {completed.length ? completed.map(course => (
          <div className="certificate-card" key={course.id}>
            <div className="certificate-art"><Award size={45} /><span>ORBITLEARN</span><strong>CERTIFICATE</strong></div>
            <div className="certificate-details"><h3>{course.course}</h3><p>Successfully completed</p><button className="primary-btn" onClick={() => setCertificate(course.course)}><Download size={16} /> Download Certificate</button></div>
          </div>
        )) : <div className="panel">Complete a course to earn your first certificate.</div>}
      </div>

      {certificate && <div className="modal-backdrop"><div className="modal"><div className="modal-heading"><h2>Certificate</h2><button onClick={() => setCertificate(null)}>×</button></div><div className="certificate-preview"><Award size={48} /><h2>Certificate of Completion</h2><p>This is awarded for successfully completing</p><h3>{certificate}</h3><span>OrbitLearn · {new Date().toLocaleDateString()}</span></div><button className="primary-btn full-btn" onClick={() => downloadCertificate(certificate)}><Download size={17} /> Download Certificate</button></div></div>}
    </div>
  );
}
