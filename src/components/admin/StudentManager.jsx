import React, { useState } from "react";

export default function StudentManager({ students, onChange }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    grade: "",
    section: "",
    guardian: "",
    phone: "",
  });
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    if (form.id) {
      onChange(
        students.map((student) => (student.id === form.id ? form : student))
      );
    } else {
      const newStudent = { ...form, id: `${Date.now()}` };
      onChange([newStudent, ...students]);
    }
    setForm({ id: "", name: "", grade: "", section: "", guardian: "", phone: "" });
  };

  const handleEdit = (student) => {
    setForm(student);
  };

  const handleDelete = (id) => {
    onChange(students.filter((student) => student.id !== id));
  };

  const filtered = students.filter((student) =>
    `${student.name} ${student.grade} ${student.section}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="admin-manager">
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="admin-input"
          placeholder="Student name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Grade"
          value={form.grade}
          onChange={(event) => setForm({ ...form, grade: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Section"
          value={form.section}
          onChange={(event) => setForm({ ...form, section: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Guardian"
          value={form.guardian}
          onChange={(event) => setForm({ ...form, guardian: event.target.value })}
        />
        <input
          className="admin-input"
          placeholder="Phone"
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
        <button className="admin-btn" type="submit">
          {form.id ? "Update Student" : "Add Student"}
        </button>
      </form>

      <div className="admin-manager-header">
        <h3>Student List</h3>
        <input
          className="admin-input"
          placeholder="Search students"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Grade</th>
              <th>Section</th>
              <th>Guardian</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.grade}</td>
                <td>{student.section}</td>
                <td>{student.guardian}</td>
                <td>{student.phone}</td>
                <td>
                  <div className="admin-table-actions">
                    <button
                      className="admin-btn ghost"
                      type="button"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="admin-btn danger"
                      type="button"
                      onClick={() => handleDelete(student.id)}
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

