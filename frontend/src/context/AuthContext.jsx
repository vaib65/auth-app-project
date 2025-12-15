import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("authToken") || null);
  const [loading, setLoading] = useState(true);

  const formatUser = (rawUser) => {
    if (!rawUser) return null;

    return {
      id: rawUser.id || rawUser._id,
      name: rawUser.name,
      email: rawUser.email,
    };
  };
  //on first load check if token exist and call fetch or axios /me
  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem("authToken");

      if (!storedToken) {
        setLoading(false);
        return;
      }

      setToken(storedToken);

      try {
        const response = await api.get("/auth/me");
        const rawUser = response.data.user || response.data;
        setUser(formatUser(rawUser));
      } catch (error) {
        localStorage.removeItem("authToken");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  //after successfull login
  const login = (tokenFromApi, userFromApi) => {
    localStorage.setItem("authToken", tokenFromApi);
    setToken(tokenFromApi);
    if (userFromApi) {
      setUser(formatUser(userFromApi));
    }
  };

  //on logout
  const logout = () => {
    localStorage.removeItem("authToken");
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    login,
    logout,
    setUser,
  };
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
