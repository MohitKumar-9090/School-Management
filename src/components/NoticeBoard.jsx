import React from "react";

export default function NoticeBoard({ notices }) {
  return (
    <div className="notice-board">
      {notices.map((notice) => (
        <div key={notice.title} className="notice-item">
          <div className="notice-title">{notice.title}</div>
          <div className="notice-desc">{notice.description}</div>
          <div className="notice-meta">{notice.meta}</div>
        </div>
      ))}
    </div>
  );
}

