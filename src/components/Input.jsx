import React from "react";

export default function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  name,
  icon,
  required,
  helper,
}) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          className="input-control"
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          name={name}
          required={required}
        />
      </div>
      {helper && <p className="input-helper">{helper}</p>}
    </div>
  );
}

