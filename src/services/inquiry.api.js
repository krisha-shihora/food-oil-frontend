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

/**
 * Get all bulk inquiries (admin only)
 * @param {object} params - Query parameters (page, limit, status, search)
 * @returns {Promise} Bulk inquiries with pagination
 */
export const getAllBulkInquiries = async (params = {}) => {
  try {
    const response = await apiService.get('/inquiries/bulk', { params });
    return response.data || { inquiries: [], pagination: {} };
  } catch (error) {
    throw error;
  }
};

/**
 * Get all contact inquiries (admin only)
 * @param {object} params - Query parameters (page, limit, status, search)
 * @returns {Promise} Contact inquiries with pagination
 */
export const getAllContactInquiries = async (params = {}) => {
  try {
    const response = await apiService.get('/inquiries/contact', { params });
    return response.data || { inquiries: [], pagination: {} };
  } catch (error) {
    throw error;
  }
};

/**
 * Get pending inquiries count (admin only)
 * @returns {Promise} Total pending inquiries count
 */
export const getPendingInquiriesCount = async () => {
  try {
    const [bulkResponse, contactResponse] = await Promise.all([
      apiService.get('/inquiries/bulk', {
        params: { status: 'pending', limit: 1 },
      }),
      apiService.get('/inquiries/contact', {
        params: { status: 'pending', limit: 1 },
      }),
    ]);

    const bulkCount = bulkResponse.data?.pagination?.total || 0;
    const contactCount = contactResponse.data?.pagination?.total || 0;

    return bulkCount + contactCount;
  } catch (error) {
    throw error;
  }
};

/**
 * Get recent inquiries (admin only)
 * @param {number} limit - Number of recent inquiries to fetch
 * @returns {Promise} Recent inquiries array
 */
export const getRecentInquiries = async (limit = 5) => {
  try {
    const [bulkResponse, contactResponse] = await Promise.all([
      apiService.get('/inquiries/bulk', {
        params: { limit, page: 1 },
      }),
      apiService.get('/inquiries/contact', {
        params: { limit, page: 1 },
      }),
    ]);

    const bulkInquiries = (bulkResponse.data?.inquiries || []).map((inq) => ({
      ...inq,
      type: 'bulk',
    }));
    const contactInquiries = (contactResponse.data?.inquiries || []).map((inq) => ({
      ...inq,
      type: 'contact',
    }));

    // Combine and sort by createdAt (most recent first)
    const allInquiries = [...bulkInquiries, ...contactInquiries].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    return allInquiries.slice(0, limit);
  } catch (error) {
    throw error;
  }
};

/**
 * Update bulk inquiry status (admin only)
 * @param {string} id - Bulk inquiry ID
 * @param {object} updateData - Update data (status, notes, etc.)
 * @returns {Promise} Updated inquiry
 */
export const updateBulkInquiry = async (id, updateData) => {
  try {
    const response = await apiService.put(`/inquiries/bulk/${id}`, updateData);
    return response.data?.inquiry || null;
  } catch (error) {
    throw error;
  }
};

/**
 * Update contact inquiry status (admin only)
 * @param {string} id - Contact inquiry ID
 * @param {object} updateData - Update data (status, notes, etc.)
 * @returns {Promise} Updated inquiry
 */
export const updateContactInquiry = async (id, updateData) => {
  try {
    const response = await apiService.put(`/inquiries/contact/${id}`, updateData);
    return response.data?.inquiry || null;
  } catch (error) {
    throw error;
  }
};