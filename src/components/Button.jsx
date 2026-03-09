import React from "react";

export default function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  onClick,
  disabled,
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

