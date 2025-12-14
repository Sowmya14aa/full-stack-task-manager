/* eslint-disable */
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.get("http://127.0.0.1:8000/users/me", {
          headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => setUser(res.data))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    // Note: sending 'name' as empty string to satisfy backend schema
    const res = await axios.post("http://127.0.0.1:8000/login", { email, password, name: "user" });
    localStorage.setItem("token", res.data.access_token);
    const userRes = await axios.get("http://127.0.0.1:8000/users/me", {
        headers: { Authorization: `Bearer ${res.data.access_token}` }
    });
    setUser(userRes.data);
  };

  const register = async (name, email, password) => {
    const res = await axios.post("http://127.0.0.1:8000/register", { name, email, password });
    localStorage.setItem("token", res.data.access_token);
    setUser({ name, email });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};