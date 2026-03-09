import React, { useState } from "react";

const codeFromName = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);

export default function TeacherManager({ teachers, onChange }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    subject: "",
    email: "",
    status: "Active",
    code: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    const payload = form.id
      ? teachers.map((teacher) => (teacher.id === form.id ? form : teacher))
      : [{ ...form, id: `${Date.now()}` }, ...teachers];
    onChange(payload);
    setForm({ id: "", name: "", subject: "", email: "", status: "Active", code: "" });
  };

  const handleEdit = (teacher) => {
    setForm(teacher);
  };

  const handleDelete = (id) => {
    onChange(teachers.filter((teacher) => teacher.id !== id));
  };

  const handleCode = () => {
    const generated = codeFromName(form.name || "TEACHER");
    setForm({ ...form, code: generated });
  };

  const toggleStatus = (teacher) => {
    onChange(
      teachers.map((item) =>
        item.id === teacher.id
          ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" }
          : item
      )
    );
  };

  return (
    <div className="admin-manager">
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="admin-input"
          placeholder="Teacher name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Subject"
          value={form.subject}
          onChange={(event) => setForm({ ...form, subject: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        <div className="admin-inline">
          <input
            className="admin-input"
            placeholder="Teacher code"
            value={form.code}
            onChange={(event) => setForm({ ...form, code: event.target.value })}
          />
          <button className="admin-btn ghost" type="button" onClick={handleCode}>
            Generate Code
          </button>
        </div>
        <button className="admin-btn" type="submit">
          {form.id ? "Update Teacher" : "Add Teacher"}
        </button>
      </form>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Email</th>
              <th>Code</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.name}</td>
                <td>{teacher.subject}</td>
                <td>{teacher.email}</td>
                <td>{teacher.code}</td>
                <td>
                  <span className={`admin-pill ${teacher.status.toLowerCase()}`}>
                    {teacher.status}
                  </span>
                </td>
                <td>
                  <div className="admin-table-actions">
                    <button
                      className="admin-btn ghost"
                      type="button"
                      onClick={() => handleEdit(teacher)}
                    >
                      Edit
                    </button>
                    <button
                      className="admin-btn ghost"
                      type="button"
                      onClick={() => toggleStatus(teacher)}
                    >
                      {teacher.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      className="admin-btn danger"
                      type="button"
                      onClick={() => handleDelete(teacher.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

