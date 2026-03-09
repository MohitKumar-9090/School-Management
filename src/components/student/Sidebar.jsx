import React from "react";

export default function StudentSidebar({ items, active, onSelect }) {
  return (
    <aside className="student-sidebar">
      <div className="student-sidebar-title">Student Portal</div>
      <nav className="student-sidebar-nav">
        {items.map((item) => (
          <button
            key={item.key}
            className={`student-sidebar-link ${active === item.key ? "active" : ""}`}
            onClick={() => onSelect(item.key)}
            type="button"
          >
            <span className="student-sidebar-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

