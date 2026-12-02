import { createContext, useContext, useState } from "react";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("volt-user") || "null"));
  function login(account) { localStorage.setItem("volt-user", JSON.stringify(account)); setUser(account); }
  function logout() { localStorage.removeItem("volt-user"); setUser(null); }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }