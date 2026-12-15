import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "mazaj_auth_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
    }
  }, [user]);

  const login = ({ name, email }) => {
    const cleanName = (name || "").trim();
    const cleanEmail = (email || "").trim();

    if (!cleanEmail) return { ok: false, error: "please enter your email" };

    const derivedName =
      cleanName || cleanEmail.split("@")[0] || "Member";

    const userData = {
      name: derivedName,
      email: cleanEmail,
      loggedInAt: new Date().toISOString(),
    };

    setUser(userData);
    return { ok: true, user: userData };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}