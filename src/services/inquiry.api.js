import { apiService } from './api.js';

/**
 * Inquiry API Module
 * Handles bulk and contact inquiry submissions
 */

/**
 * Submit bulk inquiry (B2B)
 * @param {object} data - Bulk inquiry data
 * @returns {Promise} Submission response
 */
export const submitBulkInquiry = async (data) => {
  try {
    const response = await apiService.post('/inquiries/bulk', data);
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Submit contact inquiry
 * @param {object} data - Contact inquiry data
 * @returns {Promise} Submission response
 */
export const submitContactInquiry = async (data) => {
  try {
    const response = await apiService.post('/inquiries/contact', data);
    return response;
  } catch (error) {
    throw error;
  }
};
