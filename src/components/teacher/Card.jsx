import React from "react";

export default function TeacherCard({ title, value, subtitle }) {
  return (
    <div className="teacher-card">
      <p className="teacher-card-title">{title}</p>
      <h3 className="teacher-card-value">{value}</h3>
      <p className="teacher-card-subtitle">{subtitle}</p>
    </div>
  );
}

