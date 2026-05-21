import { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/apiClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await apiClient.get('/auth/profile');
          setUser(data.data);
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Invalid session:", error);
          localStorage.removeItem('token');
        }
      }
      setIsLoading(false);
    };
    checkUser();
  }, []);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const { data } = await apiClient.post('/auth/login', credentials);
      setUser(data.data);
      setIsAuthenticated(true);
      localStorage.setItem('token', data.data.token);
      return { success: true };
    } catch (error) {
      console.error("Login failed:", error);
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
