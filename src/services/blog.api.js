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

/**
 * Get blog count (admin only - includes unpublished)
 * @returns {Promise} Blog count
 */
export const getBlogCount = async () => {
  try {
    const response = await apiService.get('/blogs', {
      params: { publishedOnly: false },
    });
    return response.data?.count || 0;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all blogs for admin (includes unpublished)
 * @param {object} params - Query parameters
 * @returns {Promise} Blogs array with count
 */
export const getAdminBlogs = async (params = {}) => {
  try {
    const response = await apiService.get('/blogs', {
      params: { publishedOnly: false, ...params },
    });
    return {
      blogs: response.data?.blogs || [],
      count: response.data?.count || 0,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Create new blog (admin only)
 * @param {object} blogData - Blog data
 * @returns {Promise} Created blog
 */
export const createBlog = async (blogData) => {
  try {
    const response = await apiService.post('/blogs', blogData);
    return response.data?.blog || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Update blog (admin only)
 * @param {string} id - Blog ID
 * @param {object} blogData - Blog update data
 * @returns {Promise} Updated blog
 */
export const updateBlog = async (id, blogData) => {
  try {
    const response = await apiService.put(`/blogs/${id}`, blogData);
    return response.data?.blog || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete blog (admin only - soft delete)
 * @param {string} id - Blog ID
 * @returns {Promise} Success response
 */
export const deleteBlog = async (id) => {
  try {
    const response = await apiService.delete(`/blogs/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};