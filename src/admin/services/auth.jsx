import { createContext, useContext, useEffect, useState } from "react";
const AuthContext = createContext(undefined);
const ADMIN_SESSION_KEY = "tk-admin-session";

export const DEMO_ADMIN_CREDENTIALS = {
  email: "LoginDemo@gmail.com",
  password: "123456",
};

const demoUser = {
  id: "demo-admin",
  name: "Admin TK",
  email: DEMO_ADMIN_CREDENTIALS.email,
  role: "admin",
};

function isDemoLogin(email, password) {
  return (
    email.trim().toLowerCase() === DEMO_ADMIN_CREDENTIALS.email.toLowerCase() &&
    password === DEMO_ADMIN_CREDENTIALS.password
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const savedSession = window.localStorage.getItem(ADMIN_SESSION_KEY);

    if (savedSession === "demo") {
      setUser(demoUser);
      setLoading(false);
      return () => {
        isMounted = false;
      };
    }

    setLoading(false);

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (email, password) => {
    if (isDemoLogin(email, password)) {
      window.localStorage.setItem(ADMIN_SESSION_KEY, "demo");
      setUser(demoUser);
      return demoUser;
    }

    throw new Error("Use the demo admin credentials to sign in.");
  };

  const logout = async () => {
    window.localStorage.removeItem(ADMIN_SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
