import React from "react";

export default function QuickLink({ title, description }) {
  return (
    <div className="quick-link">
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

