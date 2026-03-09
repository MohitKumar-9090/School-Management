// src/layout/AuthLayout.jsx
import React from "react";
import Logo from "../components/Logo";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-layout">
      <div className="auth-card">
        <Logo subtitle={subtitle} />
        <div className="auth-header">
          <h2>{title}</h2>
        </div>
        {children}
      </div>
      <div className="auth-side">
        <div className="auth-side-inner">
          <h3>SP Anglo Academy</h3>
          <p>
            Noneya Mahto Tola, East Champaran, Bihar. Build confident learners
            with organized attendance, fees, and reporting.
          </p>
          <div className="auth-stats">
            <div>
              <strong>1,240</strong>
              <span>Active Students</span>
            </div>
            <div>
              <strong>86</strong>
              <span>Teachers</span>
            </div>
            <div>
              <strong>54</strong>
              <span>Classes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

