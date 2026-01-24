import axios from 'axios';

/**
 * Centralized API Service
 * Axios instance with base configuration and error handling
 */

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token if available
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (for future admin auth)
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle global errors
api.interceptors.response.use(
  (response) => {
    // Return data directly if response has success structure
    if (response.data && response.data.success !== undefined) {
      return response.data;
    }
    return response;
  },
  (error) => {
    // Handle error responses
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      // Handle 401 Unauthorized - Token expired or invalid
      if (status === 401) {
        // Clear auth token
        localStorage.removeItem('authToken');
        
        // Dispatch custom event for AuthContext to handle logout
        window.dispatchEvent(new CustomEvent('auth:logout', { detail: { reason: 'token_expired' } }));
        
        // Redirect to login if on admin route
        if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
          window.location.href = '/admin/login';
        }

        // Log error in development
        if (import.meta.env.DEV) {
          console.error('API Error (401): Token expired or invalid', {
            status,
            message: data?.message || error.message,
            url: error.config?.url,
          });
        }

        // Return formatted error
        return Promise.reject({
          status,
          message: data?.message || 'Session expired. Please login again.',
          errors: data?.errors || [],
          data: data?.data || null,
        });
      }

      // Log error in development
      if (import.meta.env.DEV) {
        console.error('API Error:', {
          status,
          message: data?.message || error.message,
          errors: data?.errors,
          url: error.config?.url,
        });
      }

      // Return formatted error
      return Promise.reject({
        status,
        message: data?.message || 'An error occurred',
        errors: data?.errors || [],
        data: data?.data || null,
      });
    } else if (error.request) {
      // Request made but no response received
      const message = 'Network error. Please check your connection.';
      if (import.meta.env.DEV) {
        console.error('Network Error:', error.request);
      }
      return Promise.reject({
        status: 0,
        message,
        errors: [],
      });
    } else {
      // Something else happened
      const message = error.message || 'An unexpected error occurred';
      if (import.meta.env.DEV) {
        console.error('Request Error:', error.message);
      }
      return Promise.reject({
        status: 0,
        message,
        errors: [],
      });
    }
  }
);

/**
 * API Helper Methods
 */
export const apiService = {
  /**
   * GET request
   * @param {string} url - Endpoint URL
   * @param {object} config - Axios config
   * @returns {Promise} API response
   */
  get: async (url, config = {}) => {
    try {
      const response = await api.get(url, config);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * POST request
   * @param {string} url - Endpoint URL
   * @param {object} data - Request body
   * @param {object} config - Axios config
   * @returns {Promise} API response
   */
  post: async (url, data, config = {}) => {
    try {
      const response = await api.post(url, data, config);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * PUT request
   * @param {string} url - Endpoint URL
   * @param {object} data - Request body
   * @param {object} config - Axios config
   * @returns {Promise} API response
   */
  put: async (url, data, config = {}) => {
    try {
      const response = await api.put(url, data, config);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * DELETE request
   * @param {string} url - Endpoint URL
   * @param {object} config - Axios config
   * @returns {Promise} API response
   */
  delete: async (url, config = {}) => {
    try {
      const response = await api.delete(url, config);
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default api;
