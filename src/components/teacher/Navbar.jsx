import React from "react";

export default function TeacherNavbar({ name, department }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="teacher-navbar">
      <div>
        <p className="teacher-navbar-date">{today}</p>
        <h1 className="teacher-navbar-title">Hello, {name}</h1>
        <p className="teacher-navbar-subtitle">{department}</p>
      </div>
      <div className="teacher-navbar-badge">Teacher Workspace</div>
    </header>
  );
}

