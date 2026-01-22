import { apiService } from './api.js';

/**
 * Certification API Module
 * Handles all certification-related API calls
 */

/**
 * Get all certifications
 * @param {object} params - Query parameters (activeOnly)
 * @returns {Promise} Certifications array
 */
export const getCertifications = async (params = {}) => {
  try {
    const response = await apiService.get('/certifications', {
      params: { activeOnly: true, ...params },
    });
    return response.data?.certifications || [];
  } catch (error) {
    throw error;
  }
};
