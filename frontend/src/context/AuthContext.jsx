import React, { createContext, useContext, useEffect, useState } from "react";

import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);

// Read the saved user safely so a bad localStorage value does not crash the app.
function getStoredUser() {
  try {
    const storedUser = localStorage.getItem("jobTrackerUser");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    localStorage.removeItem("jobTrackerUser");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    if (user) {
      localStorage.setItem("jobTrackerUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("jobTrackerUser");
    }
  }, [user]);

  const login = async (formData) => {
    const data = await loginUser(formData);
    setUser(data);
    return data;
  };

  const register = async (formData) => {
    const data = await registerUser(formData);
    setUser(data);
    return data;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
