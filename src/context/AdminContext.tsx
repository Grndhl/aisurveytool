import { createContext, useContext, useState } from "react";
import { getAdminSession, setAdminSession } from "@/utils/storage";

type AdminContextType = {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => getAdminSession());

  function login(username: string, password: string): boolean {
    if (username === "admin" && password === "admin123") {
      setAdminSession(true);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }

  function logout() {
    setAdminSession(false);
    setIsAuthenticated(false);
  }

  return (
    <AdminContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
