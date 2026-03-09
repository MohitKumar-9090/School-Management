import React from "react";

export default function NoticeCard({ title, body, date }) {
  return (
    <div className="notice-card">
      <div>
        <h4>{title}</h4>
        <p>{body}</p>
      </div>
      <span>{date}</span>
    </div>
  );
}

