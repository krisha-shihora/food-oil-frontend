import { apiService } from './api.js';

/**
 * Testimonial API Module
 * Handles all testimonial-related API calls (admin only)
 */

/**
 * Get all testimonials for admin
 * @param {object} params - Query parameters (approvedOnly, featuredOnly)
 * @returns {Promise} Testimonials array with count
 */
export const getAdminTestimonials = async (params = {}) => {
  try {
    const response = await apiService.get('/testimonials', {
      params: { approvedOnly: false, ...params },
    });
    return {
      testimonials: response.data?.testimonials || [],
      count: response.data?.count || 0,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Create new testimonial (admin only)
 * @param {object} testimonialData - Testimonial data
 * @returns {Promise} Created testimonial
 */
export const createTestimonial = async (testimonialData) => {
  try {
    const response = await apiService.post('/testimonials', testimonialData);
    return response.data?.testimonial || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Update testimonial (admin only)
 * @param {string} id - Testimonial ID
 * @param {object} testimonialData - Testimonial update data
 * @returns {Promise} Updated testimonial
 */
export const updateTestimonial = async (id, testimonialData) => {
  try {
    const response = await apiService.put(`/testimonials/${id}`, testimonialData);
    return response.data?.testimonial || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete testimonial (admin only - soft delete)
 * @param {string} id - Testimonial ID
 * @returns {Promise} Success response
 */
export const deleteTestimonial = async (id) => {
  try {
    const response = await apiService.delete(`/testimonials/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};
