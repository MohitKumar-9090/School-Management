import React from "react";

export default function DataGrid({ items }) {
  return (
    <div className="data-grid">
      {items.map((item) => (
        <div key={item.title} className="data-grid-item">
          <div className="data-grid-title">{item.title}</div>
          <div className="data-grid-value">{item.value}</div>
          <div className="data-grid-note">{item.note}</div>
        </div>
      ))}
    </div>
  );
}

