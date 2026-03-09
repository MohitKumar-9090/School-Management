import React from "react";

export default function StudentNavbar({ name, grade, section }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="student-navbar">
      <div>
        <p className="student-navbar-date">{today}</p>
        <h1 className="student-navbar-title">Welcome, {name}</h1>
        <p className="student-navbar-subtitle">
          Grade {grade} - Section {section}
        </p>
      </div>
      <div className="student-navbar-badge">Academic Year 2025-2026</div>
    </header>
  );
}

