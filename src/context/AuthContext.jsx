
import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("orbit_user") || "null");
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  const login = async (email, password) => {
    try {
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("orbit_token", data.token);
      localStorage.setItem("orbit_user", JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Unable to sign in. Please try again."
      );
    }
  };

  const signup = async (name, email, password) => {
    try {
      const { data } = await API.post("/auth/signup", {
        name,
        email,
        password
      });
      return data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Unable to create your account."
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("orbit_token");
    localStorage.removeItem("orbit_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
