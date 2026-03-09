import React from "react";

export default function Alert({ tone = "info", title, message }) {
  return (
    <div className={`alert alert-${tone}`}>
      <div className="alert-title">{title}</div>
      <div className="alert-message">{message}</div>
    </div>
  );
}

