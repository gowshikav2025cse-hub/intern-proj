
import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("orbit_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const saveSession = (data) => {
    localStorage.setItem("orbit_token", data.token);
    localStorage.setItem("orbit_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const signup = async (name, email, password) => {
    const response = await API.post("/auth/signup", {
      name,
      email,
      password
    });

    saveSession(response.data);
    return response.data;
  };

  const login = async (email, password) => {
    const response = await API.post("/auth/login", {
      email,
      password
    });

    saveSession(response.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("orbit_user");
    localStorage.removeItem("orbit_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
