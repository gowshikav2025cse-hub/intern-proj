
import { useState } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

const initialUsers = [
  { id: 1, name: "Aarav Kumar", email: "aarav@gmail.com", role: "Student", status: "Active" },
  { id: 2, name: "Priya Sharma", email: "priya@gmail.com", role: "Instructor", status: "Active" },
  { id: 3, name: "Rahul Das", email: "rahul@gmail.com", role: "Student", status: "Inactive" },
  { id: 4, name: "Meera Nair", email: "meera@gmail.com", role: "Instructor", status: "Active" }
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "Student", status: "Active" });

  const openForm = (user = null) => {
    setEditing(user);
    setForm(user ? { ...user } : { name: "", email: "", role: "Student", status: "Active" });
    setShowForm(true);
  };

  const saveUser = (e) => {
    e.preventDefault();
    if (editing) {
      setUsers(users.map(u => u.id === editing.id ? { ...form, id: u.id } : u));
    } else {
      setUsers([...users, { ...form, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const filtered = users.filter(u =>
    `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><span className="eyebrow">ADMINISTRATION</span><h1>User Management</h1><p>Manage your learners and instructors in one place.</p></div>
        <button className="primary-btn" onClick={() => openForm()}><Plus size={18} /> Add User</button>
      </div>

      <div className="module-stats">
        <div><span>Total Users</span><strong>{users.length}</strong></div>
        <div><span>Active Users</span><strong>{users.filter(u => u.status === "Active").length}</strong></div>
        <div><span>Instructors</span><strong>{users.filter(u => u.role === "Instructor").length}</strong></div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div><h2>All Users</h2><p>Manage registered platform members.</p></div>
          <div className="table-search"><Search size={17} /><input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        </div>

        <div className="table-scroll">
          <table>
            <thead><tr><th>USER</th><th>EMAIL</th><th>ROLE</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id}>
                  <td><div className="table-user"><div className="avatar">{user.name.charAt(0)}</div><strong>{user.name}</strong></div></td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td><span className={`status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                  <td><div className="action-buttons">
                    <button onClick={() => openForm(user)} title="Edit"><Pencil size={16} /></button>
                    <button onClick={() => setUsers(users.filter(u => u.id !== user.id))} title="Delete"><Trash2 size={16} /></button>
                  </div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="5">No users found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={saveUser}>
            <div className="modal-heading"><h2>{editing ? "Edit User" : "Add New User"}</h2><button type="button" onClick={() => setShowForm(false)}><X /></button></div>
            <label>Full Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <label>Email</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <label>Role</label><select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}><option>Student</option><option>Instructor</option><option>Administrator</option></select>
            <label>Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option>Active</option><option>Inactive</option></select>
            <button className="primary-btn full-btn">Save User</button>
          </form>
        </div>
      )}
    </div>
  );
}
