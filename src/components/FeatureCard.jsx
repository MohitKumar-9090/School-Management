import React from "react";

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <div className="feature-body">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

