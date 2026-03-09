import React from "react";

export default function AdminSidebar({ items, active, onSelect }) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-title">Principal Panel</div>
      <nav className="admin-sidebar-nav">
        {items.map((item) => (
          <button
            key={item.key}
            className={`admin-sidebar-link ${active === item.key ? "active" : ""}`}
            onClick={() => onSelect(item.key)}
            type="button"
          >
            <span className="admin-sidebar-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

