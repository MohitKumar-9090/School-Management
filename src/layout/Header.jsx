import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { useAuth } from "../components/AuthContext";

export default function Header({ compact }) {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className={`header ${compact ? "header-compact" : ""}`}>
      <div className="header-left">
        <Link to="/" className="header-brand">
          <Logo subtitle={compact ? "Dashboard" : "School Management System"} />
        </Link>
      </div>
      <div className="header-right">
        {role && (
          <div className="header-user">
            <div>
              <div className="header-user-name">{user.displayName || "User"}</div>
              <div className="header-user-role">{role}</div>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              Log out
            </Button>
          </div>
        )}
        {!role && (
          <Button variant="ghost" onClick={() => navigate("/student-login")}>Log in</Button>
        )}
      </div>
    </header>
  );
}

