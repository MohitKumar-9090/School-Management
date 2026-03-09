import React from "react";
import Badge from "./Badge";

export default function StatCard({ title, value, change, tone = "info" }) {
  return (
    <div className="stat-card">
      <div className="stat-header">
        <span>{title}</span>
        <Badge label={change} tone={tone} />
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

