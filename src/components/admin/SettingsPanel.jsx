import React, { useState } from "react";

export default function SettingsPanel({ settings, onChange }) {
  const [form, setForm] = useState(settings);

  const handleSubmit = (event) => {
    event.preventDefault();
    onChange(form);
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <input
        className="admin-input"
        placeholder="School name"
        value={form.schoolName}
        onChange={(event) => setForm({ ...form, schoolName: event.target.value })}
      />
      <input
        className="admin-input"
        placeholder="Academic year"
        value={form.academicYear}
        onChange={(event) => setForm({ ...form, academicYear: event.target.value })}
      />
      <input
        className="admin-input"
        placeholder="Support email"
        value={form.supportEmail}
        onChange={(event) => setForm({ ...form, supportEmail: event.target.value })}
      />
      <button className="admin-btn" type="submit">
        Save Settings
      </button>
    </form>
  );
}

