import React from "react";

export default function TeacherSidebar({ items, active, onSelect }) {
  return (
    <aside className="teacher-sidebar">
      <div className="teacher-sidebar-title">Teacher Portal</div>
      <nav className="teacher-sidebar-nav">
        {items.map((item) => (
          <button
            key={item.key}
            className={`teacher-sidebar-link ${active === item.key ? "active" : ""}`}
            onClick={() => onSelect(item.key)}
            type="button"
          >
            <span className="teacher-sidebar-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

