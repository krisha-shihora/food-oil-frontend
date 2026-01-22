import { apiService } from './api.js';

/**
 * Product API Module
 * Handles all product-related API calls
 */

/**
 * Get all products
 * @param {object} params - Query parameters (featured, includeInactive)
 * @returns {Promise} Products array
 */
export const getProducts = async (params = {}) => {
  try {
    const response = await apiService.get('/products', { params });
    return response.data?.products || [];
  } catch (error) {
    throw error;
  }
};

/**
 * Get product by slug
 * @param {string} slug - Product slug
 * @returns {Promise} Product object
 */
export const getProductBySlug = async (slug) => {
  try {
    const response = await apiService.get(`/products/${slug}`);
    return response.data?.product || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Get featured products
 * @returns {Promise} Featured products array
 */
export const getFeaturedProducts = async () => {
  try {
    const response = await apiService.get('/products', {
      params: { featured: true },
    });
    return response.data?.products || [];
  } catch (error) {
    throw error;
  }
};
