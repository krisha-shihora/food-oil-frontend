import { apiService } from './api.js';

/**
 * Testimonial API Module
 * Note: Testimonials endpoint requires admin auth, so we'll use a public workaround
 * For now, we'll keep static data or create a public endpoint later
 */

/**
 * Get all testimonials
 * Note: This endpoint requires admin auth in the backend
 * For public display, we'll need a separate public endpoint or use static data
 * @returns {Promise} Testimonials array
 */
export const getTestimonials = async () => {
  try {
    // For now, return empty array as backend requires admin auth
    // TODO: Create public endpoint in backend or use static data
    return [];
  } catch (error) {
    throw error;
  }
};

/**
 * Get featured testimonials
 * @returns {Promise} Featured testimonials array
 */
export const getFeaturedTestimonials = async () => {
  try {
    // For now, return empty array as backend requires admin auth
    // TODO: Create public endpoint in backend or use static data
    return [];
  } catch (error) {
    throw error;
  }
};
