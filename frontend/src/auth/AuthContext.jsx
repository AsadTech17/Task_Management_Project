import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    return token && role ? { token, role } : null;
  });

  // COMPANY SIGNUP
  const companySignup = async (data) => {
    const res = await api.post("/company/register", data);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", "company");

    setUser({ token: res.data.token, role: "company" });
  };

  // LOGIN (company or employee)
  const login = async (email, password, role) => {
    const endpoint =
      role === "company"
        ? "/company/login"
        : "/employee/login";

    const res = await api.post(endpoint, { email, password });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", role);

    setUser({ token: res.data.token, role });
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, companySignup }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
