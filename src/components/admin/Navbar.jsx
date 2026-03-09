import React from "react";

export default function AdminNavbar({ name, title }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="admin-navbar">
      <div>
        <p className="admin-navbar-date">{today}</p>
        <h1 className="admin-navbar-title">{title}</h1>
        <p className="admin-navbar-subtitle">Welcome, {name}</p>
      </div>
      <div className="admin-navbar-badge">Executive Dashboard</div>
    </header>
  );
}

