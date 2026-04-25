import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [adminData, setAdminData] = useState(null);
  const [loading, setLoading] = useState(true);

  // DUMMY ADMIN DATA FOR TESTING
  const DUMMY_ADMIN_PROFILE = {
    uid: 'dummy-uid-1',
    name: "Junaid Shaikh",
    email: "junaid@gmail.com",
    role: "Super Admin",
    status: "Active",
    joined: "2026-04-01"
  };

  useEffect(() => {
    // Check localStorage for dummy auth
    const isAuth = localStorage.getItem("adminAuth") === "true";
    if (isAuth) {
      setCurrentUser({ email: 'junaid@gmail.com', uid: 'dummy-uid-1' });
      setAdminData(DUMMY_ADMIN_PROFILE);
    } else {
      setCurrentUser(null);
      setAdminData(null);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Dummy Login Logic
    if (email === "junaid@gmail.com" && password === "junaid") {
      localStorage.setItem("adminAuth", "true");
      setCurrentUser({ email: 'junaid@gmail.com', uid: 'dummy-uid-1' });
      setAdminData(DUMMY_ADMIN_PROFILE);
      return true;
    } else {
      throw new Error("Invalid credentials. Try junaid@gmail.com / junaid");
    }
  };

  const signup = async (email, password, name) => {
    // Mock signup
    localStorage.setItem("adminAuth", "true");
    setCurrentUser({ email, uid: 'new-dummy-uid' });
    setAdminData({
      name,
      email,
      role: 'Admin',
      status: 'Active',
      joined: new Date().toISOString().split('T')[0]
    });
    return true;
  };

  const logout = async () => {
    localStorage.removeItem("adminAuth");
    setCurrentUser(null);
    setAdminData(null);
  };

  const value = {
    currentUser,
    adminData,
    isAdmin: !!adminData,
    isSuperAdmin: adminData?.role === 'Super Admin',
    loading,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
