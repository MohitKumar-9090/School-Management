// src/components/Logo.jsx
import React from "react";

export default function Logo({ subtitle = "School Management System" }) {
  return (
    <div className="logo">
      <div className="logo-mark">SPA</div>
      <div className="logo-text">
        <div className="logo-title">SP Anglo Academy</div>
        <div className="logo-subtitle">{subtitle}</div>
      </div>
    </div>
  );
}

