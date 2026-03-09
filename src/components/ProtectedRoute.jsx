import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Loader from "./Loader";

export default function ProtectedRoute({ children, allow }) {
  const { role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader label="Checking session" />;
  }

  if (!role) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (allow && !allow.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

