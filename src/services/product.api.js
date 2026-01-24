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

/**
 * Get product count (admin only - includes inactive)
 * @returns {Promise} Product count
 */
export const getProductCount = async () => {
  try {
    const response = await apiService.get('/products', {
      params: { includeInactive: true },
    });
    return response.data?.count || 0;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all products for admin (includes inactive)
 * @param {object} params - Query parameters
 * @returns {Promise} Products array with count
 */
export const getAdminProducts = async (params = {}) => {
  try {
    const response = await apiService.get('/products', {
      params: { includeInactive: true, ...params },
    });
    return {
      products: response.data?.products || [],
      count: response.data?.count || 0,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Create new product (admin only)
 * @param {object} productData - Product data
 * @returns {Promise} Created product
 */
export const createProduct = async (productData) => {
  try {
    const response = await apiService.post('/products', productData);
    return response.data?.product || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Update product (admin only)
 * @param {string} id - Product ID
 * @param {object} productData - Product update data
 * @returns {Promise} Updated product
 */
export const updateProduct = async (id, productData) => {
  try {
    const response = await apiService.put(`/products/${id}`, productData);
    return response.data?.product || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete product (admin only - soft delete)
 * @param {string} id - Product ID
 * @returns {Promise} Success response
 */
export const deleteProduct = async (id) => {
  try {
    const response = await apiService.delete(`/products/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};