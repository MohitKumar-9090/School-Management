import React, { useState } from "react";

export default function NoticeSender({ notices, onChange }) {
  const [form, setForm] = useState({ title: "", body: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    const newNotice = {
      id: `${Date.now()}`,
      title: form.title,
      body: form.body,
      date: new Date().toLocaleDateString("en-US"),
    };
    onChange([newNotice, ...notices]);
    setForm({ title: "", body: "" });
  };

  const handleDelete = (id) => {
    onChange(notices.filter((notice) => notice.id !== id));
  };

  return (
    <div className="admin-notice">
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="admin-input"
          placeholder="Announcement title"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
        />
        <textarea
          className="admin-textarea"
          placeholder="Announcement details"
          value={form.body}
          onChange={(event) => setForm({ ...form, body: event.target.value })}
        />
        <button className="admin-btn" type="submit">
          Send Announcement
        </button>
      </form>
      <div className="admin-notice-list">
        {notices.map((notice) => (
          <div key={notice.id} className="admin-notice-card">
            <div>
              <h4>{notice.title}</h4>
              <p>{notice.body}</p>
              <span>{notice.date}</span>
            </div>
            <button
              className="admin-btn ghost"
              type="button"
              onClick={() => handleDelete(notice.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

