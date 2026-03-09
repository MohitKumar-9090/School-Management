import React from "react";

export default function StudentCard({ title, value, subtitle }) {
  return (
    <div className="student-card">
      <p className="student-card-title">{title}</p>
      <h3 className="student-card-value">{value}</h3>
      <p className="student-card-subtitle">{subtitle}</p>
    </div>
  );
}

