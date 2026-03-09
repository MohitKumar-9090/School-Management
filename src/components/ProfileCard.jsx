import React from "react";
import Badge from "./Badge";

export default function ProfileCard({ name, role, grade, email }) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">{name.slice(0, 1)}</div>
      <div className="profile-info">
        <h4>{name}</h4>
        <p>{email}</p>
        <div className="profile-tags">
          <Badge label={role} tone="info" />
          {grade && <Badge label={`Grade ${grade}`} tone="success" />}
        </div>
      </div>
    </div>
  );
}

