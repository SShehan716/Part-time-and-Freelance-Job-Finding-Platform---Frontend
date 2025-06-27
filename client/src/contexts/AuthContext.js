import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper to get auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem('jwt');
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  // Fetch user profile if token exists
  useEffect(() => {
    const token = localStorage.getItem('jwt');
    if (token) {
      api.get('/profile')
        .then(res => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    // TEMP: Mock login for development
    if (
      credentials.email === 'dev@example.com' &&
      credentials.password === 'password'
    ) {
      const fakeToken = 'dev-jwt-token';
      const fakeUser = { email: 'dev@example.com', role: ['user', 'publisher', 'admin'], name: 'Dev User' };
      localStorage.setItem('jwt', fakeToken);
      setUser(fakeUser);
      setLoading(false);
      return { success: true };
    }
    // END TEMP
    try {
      const res = await api.post('/login', credentials);
      const { token } = res.data;
      localStorage.setItem('jwt', token);
      // Fetch user profile
      const profileRes = await api.get('/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(profileRes.data);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setUser(null);
      setLoading(false);
      return { success: false, error };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('jwt');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, getAuthHeaders }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); 