import React, { useState } from "react";

export default function NoticeManager({ notices, onChange }) {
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
    <div className="teacher-notice">
      <form className="teacher-notice-form" onSubmit={handleSubmit}>
        <input
          className="teacher-input"
          placeholder="Notice title"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
        />
        <textarea
          className="teacher-textarea"
          placeholder="Notice details"
          value={form.body}
          onChange={(event) => setForm({ ...form, body: event.target.value })}
        />
        <button className="teacher-btn" type="submit">
          Add Notice
        </button>
      </form>
      <div className="teacher-notice-list">
        {notices.map((notice) => (
          <div className="teacher-notice-card" key={notice.id}>
            <div>
              <h4>{notice.title}</h4>
              <p>{notice.body}</p>
              <span>{notice.date}</span>
            </div>
            <button
              className="teacher-btn ghost"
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

