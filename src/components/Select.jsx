import React from "react";

export default function Select({ label, value, onChange, options = [] }) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <select className="input-control" value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

