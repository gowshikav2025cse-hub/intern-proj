
import { useState } from "react";
import { Plus, Search, Pencil, Trash2, BookOpen, X } from "lucide-react";

const initialCourses = [
  { id: 1, title: "Full Stack Development", category: "Development", instructor: "Priya Sharma", duration: "12 weeks", students: 245 },
  { id: 2, title: "Machine Learning", category: "AI & ML", instructor: "Arun Kumar", duration: "10 weeks", students: 180 },
  { id: 3, title: "UI/UX Design", category: "Design", instructor: "Meera Nair", duration: "8 weeks", students: 120 },
  { id: 4, title: "Python Programming", category: "Programming", instructor: "John David", duration: "6 weeks", students: 310 }
];

export default function CourseManagement() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const empty = { title: "", category: "Programming", instructor: "", duration: "", students: 0 };
  const [form, setForm] = useState(empty);

  const openForm = course => {
    setEditing(course || null);
    setForm(course ? { ...course } : { ...empty });
    setShowForm(true);
  };

  const saveCourse = e => {
    e.preventDefault();
    if (editing) {
      setCourses(courses.map(c => c.id === editing.id ? { ...form, id: c.id } : c));
    } else {
      setCourses([...courses, { ...form, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><span className="eyebrow">CONTENT MANAGEMENT</span><h1>Course Management</h1><p>Create, organize and manage your learning courses.</p></div>
        <button className="primary-btn" onClick={() => openForm()}><Plus size={18} /> Create Course</button>
      </div>

      <div className="module-stats">
        <div><span>Total Courses</span><strong>{courses.length}</strong></div>
        <div><span>Enrolled Students</span><strong>{courses.reduce((a, c) => a + Number(c.students), 0)}</strong></div>
        <div><span>Categories</span><strong>{new Set(courses.map(c => c.category)).size}</strong></div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div><h2>Available Courses</h2><p>Your complete course collection.</p></div>
          <div className="table-search"><Search size={17} /><input placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        </div>
        <div className="table-scroll">
          <table>
            <thead><tr><th>COURSE</th><th>CATEGORY</th><th>INSTRUCTOR</th><th>DURATION</th><th>STUDENTS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td><div className="table-user"><div className="course-mini"><BookOpen size={17} /></div><strong>{c.title}</strong></div></td>
                  <td><span className="category-tag">{c.category}</span></td>
                  <td>{c.instructor}</td><td>{c.duration}</td><td>{c.students}</td>
                  <td><div className="action-buttons"><button onClick={() => openForm(c)}><Pencil size={16} /></button><button onClick={() => setCourses(courses.filter(x => x.id !== c.id))}><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6">No courses found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={saveCourse}>
            <div className="modal-heading"><h2>{editing ? "Edit Course" : "Create Course"}</h2><button type="button" onClick={() => setShowForm(false)}><X /></button></div>
            <label>Course Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
            <label>Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Programming</option><option>Development</option><option>AI & ML</option><option>Design</option><option>Business</option></select>
            <label>Instructor</label><input value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })} required />
            <label>Duration</label><input placeholder="e.g. 8 weeks" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} required />
            <label>Students</label><input type="number" min="0" value={form.students} onChange={e => setForm({ ...form, students: e.target.value })} />
            <button className="primary-btn full-btn">Save Course</button>
          </form>
        </div>
      )}
    </div>
  );
}
