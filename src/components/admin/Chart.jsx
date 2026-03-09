import React from "react";

export default function AdminChart({ title, data }) {
  const max = Math.max(...data.map((item) => item.value));
  return (
    <div className="admin-chart">
      <div className="admin-chart-header">
        <h4>{title}</h4>
      </div>
      <div className="admin-chart-bars">
        {data.map((item) => (
          <div key={item.label} className="admin-chart-item">
            <div
              className="admin-chart-bar"
              style={{ height: `${(item.value / max) * 100}%` }}
            />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

