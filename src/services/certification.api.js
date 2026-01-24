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

/**
 * Get all certifications for admin (includes inactive)
 * @param {object} params - Query parameters
 * @returns {Promise} Certifications array with count
 */
export const getAdminCertifications = async (params = {}) => {
  try {
    const response = await apiService.get('/certifications', {
      params: { activeOnly: false, ...params },
    });
    return {
      certifications: response.data?.certifications || [],
      count: response.data?.count || 0,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Create new certification (admin only)
 * @param {object} certificationData - Certification data
 * @returns {Promise} Created certification
 */
export const createCertification = async (certificationData) => {
  try {
    const response = await apiService.post('/certifications', certificationData);
    return response.data?.certification || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Update certification (admin only)
 * @param {string} id - Certification ID
 * @param {object} certificationData - Certification update data
 * @returns {Promise} Updated certification
 */
export const updateCertification = async (id, certificationData) => {
  try {
    const response = await apiService.put(`/certifications/${id}`, certificationData);
    return response.data?.certification || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete certification (admin only - soft delete)
 * @param {string} id - Certification ID
 * @returns {Promise} Success response
 */
export const deleteCertification = async (id) => {
  try {
    const response = await apiService.delete(`/certifications/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};