import React from "react";

export default function Section({ title, subtitle, children }) {
  return (
    <section className="section">
      <div className="section-header">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

