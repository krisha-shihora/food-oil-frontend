import { apiService } from './api.js';

/**
 * Auth API Module
 * Handles admin authentication (for future admin panel)
 */

/**
 * Admin login
 * @param {object} credentials - Login credentials (email, password)
 * @returns {Promise} Auth response with token
 */
export const login = async (credentials) => {
  try {
    const response = await apiService.post('/auth/login', credentials);
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Get current user profile
 * @returns {Promise} User profile
 */
export const getProfile = async () => {
  try {
    const response = await apiService.get('/auth/profile');
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Verify token
 * @returns {Promise} Verification response
 */
export const verifyToken = async () => {
  try {
    const response = await apiService.get('/auth/verify');
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Change password (admin only)
 * @param {object} passwordData - Password change data (currentPassword, newPassword)
 * @returns {Promise} Success response
 */
export const changePassword = async (passwordData) => {
  try {
    // Note: Backend endpoint needs to be implemented
    // Expected endpoint: PUT /api/auth/change-password
    const response = await apiService.put('/auth/change-password', passwordData);
    return response;
  } catch (error) {
    throw error;
  }
};