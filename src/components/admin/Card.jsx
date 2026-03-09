import React from "react";

export default function AdminCard({ title, value, subtitle, trend }) {
  return (
    <div className="admin-card">
      <div className="admin-card-header">
        <p>{title}</p>
        {trend && <span className={`admin-badge ${trend.type}`}>{trend.label}</span>}
      </div>
      <h3 className="admin-card-value">{value}</h3>
      <p className="admin-card-subtitle">{subtitle}</p>
    </div>
  );
}

