import { apiService } from './api.js';

/**
 * Blog API Module
 * Handles all blog-related API calls
 */

/**
 * Get all blogs
 * @param {object} params - Query parameters (category, publishedOnly)
 * @returns {Promise} Blogs array
 */
export const getBlogs = async (params = {}) => {
  try {
    const response = await apiService.get('/blogs', {
      params: { publishedOnly: true, ...params },
    });
    return response.data?.blogs || [];
  } catch (error) {
    throw error;
  }
};

/**
 * Get blog by slug
 * @param {string} slug - Blog slug
 * @returns {Promise} Blog object
 */
export const getBlogBySlug = async (slug) => {
  try {
    const response = await apiService.get(`/blogs/${slug}`);
    return response.data?.blog || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Get blogs by category
 * @param {string} category - Blog category
 * @returns {Promise} Blogs array
 */
export const getBlogsByCategory = async (category) => {
  try {
    const response = await apiService.get('/blogs', {
      params: { category, publishedOnly: true },
    });
    return response.data?.blogs || [];
  } catch (error) {
    throw error;
  }
};
