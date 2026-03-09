import React from "react";

export default function Badge({ label, tone = "info" }) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}

