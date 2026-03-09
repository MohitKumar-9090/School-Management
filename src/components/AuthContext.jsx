import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

// Using local mock API server instead of Firebase for authentication.
// The mock server provides POST /api/login and GET /api/dashboard

const AuthContext = createContext(null);

const ROLE_KEY = "sms_role";
const PRINCIPAL_KEY = "sms_principal";

const buildGuestUser = () => ({
  uid: "guest",
  email: "guest@local",
  displayName: "Guest",
  providerId: "local",
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(localStorage.getItem(ROLE_KEY) || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize from localStorage for mock auth
    const principalSession = localStorage.getItem(PRINCIPAL_KEY);
    if (principalSession === "true") {
      setUser({ uid: "principal", email: "mk9658173@gmail.com", displayName: "Principal", providerId: "local" });
      setRole("principal");
      setLoading(false);
      return;
    }

    const storedRole = localStorage.getItem(ROLE_KEY);
    const storedEmail = localStorage.getItem('userEmail');
    if (storedRole) {
      setRole(storedRole);
      setUser({ uid: storedRole + '-local', email: storedEmail || `${storedRole}@local`, displayName: (storedEmail || storedRole).split('@')[0], providerId: 'local' });
    }
    setLoading(false);
  }, [role]);

  const loginStudent = async ({ email, password }) => {
    // call local mock API
    const resp = await fetch('http://localhost:4000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'student', email, password }),
    });
    const json = await resp.json();
    if (resp.ok && json.success) {
      localStorage.setItem(ROLE_KEY, 'student');
      localStorage.setItem('userEmail', email);
      setRole('student');
      setUser({ uid: json.user.uid, email: json.user.email, displayName: json.user.displayName, providerId: 'local' });
      return json.user;
    }
    throw new Error(json.message || 'Login failed');
  };

  const loginTeacher = async ({ email, password }) => {
    const resp = await fetch('http://localhost:4000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'teacher', email, password }),
    });
    const json = await resp.json();
    if (resp.ok && json.success) {
      localStorage.setItem(ROLE_KEY, 'teacher');
      localStorage.setItem('userEmail', email);
      setRole('teacher');
      setUser({ uid: json.user.uid, email: json.user.email, displayName: json.user.displayName, providerId: 'local' });
      return json.user;
    }
    throw new Error(json.message || 'Login failed');
  };

  const loginPrincipal = ({ email, password }) => {
    if (email === "mk9658173@gmail.com" && password === "111111") {
      localStorage.setItem(PRINCIPAL_KEY, "true");
      localStorage.setItem(ROLE_KEY, "principal");
      const principalUser = {
        uid: "principal",
        email,
        displayName: "Principal",
        providerId: "local",
      };
      setUser(principalUser);
      setRole("principal");
      return principalUser;
    }
    return null;
  };

  const logout = async () => {
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem(PRINCIPAL_KEY);
    localStorage.removeItem('userEmail');
    setRole('');
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user: user || buildGuestUser(),
      role,
      loading,
      loginStudent,
      loginTeacher,
      loginPrincipal,
      logout,
    }),
    [user, role, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

