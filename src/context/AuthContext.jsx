import { createContext, useContext, useState, useEffect } from 'react';
import { login as loginAPI, getProfile, verifyToken } from '../services/auth.api.js';

/**
 * Auth Context
 * Manages authentication state and provides auth methods
 * Prepared for future admin panel integration
 */

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken') || null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if token is valid on mount
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('authToken');
      if (storedToken) {
        try {
          const response = await verifyToken();
          if (response.success) {
            setToken(storedToken);
            setUser(response.data?.user || null);
            setIsAuthenticated(true);
          } else {
            // Token invalid, clear it
            localStorage.removeItem('authToken');
            setToken(null);
            setUser(null);
            setIsAuthenticated(false);
          }
        } catch (error) {
          // Token invalid or expired
          localStorage.removeItem('authToken');
          setToken(null);
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  /**
   * Login function
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise} Login response
   */
  const login = async (email, password) => {
    try {
      const response = await loginAPI({ email, password });
      if (response.success && response.data?.token) {
        const authToken = response.data.token;
        localStorage.setItem('authToken', authToken);
        setToken(authToken);
        setUser(response.data.user);
        setIsAuthenticated(true);
        return { success: true, data: response.data };
      }
      throw new Error(response.message || 'Login failed');
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Login failed',
        errors: error.errors || [],
      };
    }
  };

  /**
   * Logout function
   */
  const logout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  /**
   * Refresh user profile
   */
  const refreshProfile = async () => {
    try {
      const response = await getProfile();
      if (response.success) {
        setUser(response.data?.user || null);
        return { success: true, user: response.data?.user };
      }
    } catch (error) {
      // If profile fetch fails, user might be logged out
      logout();
      return { success: false, message: error.message };
    }
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
