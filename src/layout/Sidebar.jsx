// src/layout/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

const linksByRole = {
  student: [
    { label: "Overview", to: "/dashboard/student" },
    { label: "My Courses", to: "/dashboard/student#courses" },
    { label: "Attendance", to: "/dashboard/student#attendance" },
    { label: "Assignments", to: "/dashboard/student#assignments" },
  ],
  teacher: [
    { label: "Overview", to: "/dashboard/teacher" },
    { label: "Classes", to: "/dashboard/teacher#classes" },
    { label: "Gradebook", to: "/dashboard/teacher#gradebook" },
    { label: "Messages", to: "/dashboard/teacher#messages" },
  ],
  principal: [
    { label: "Overview", to: "/dashboard/admin" },
    { label: "Faculty", to: "/dashboard/admin#faculty" },
    { label: "Budgets", to: "/dashboard/admin#budget" },
    { label: "Reports", to: "/dashboard/admin#reports" },
  ],
};

export default function Sidebar() {
  const { role } = useAuth();
  const links = linksByRole[role] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Navigation</div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink key={link.label} to={link.to} className="sidebar-link">
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-card">
          <h4>SP Anglo Academy</h4>
          <p>Noneya Mahto Tola, East Champaran, Bihar</p>
          <div className="sidebar-help">support@spangloacademy.edu</div>
        </div>
      </div>
    </aside>
  );
}

