import { apiService } from './api.js';

/**
 * Health API Module
 * Handles system health check endpoints
 */

/**
 * Get basic health status
 * @returns {Promise} Health status
 */
export const getHealthStatus = async () => {
  try {
    const response = await apiService.get('/health');
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Get detailed health status
 * @returns {Promise} Detailed health information
 */
export const getDetailedHealth = async () => {
  try {
    const response = await apiService.get('/health/detailed');
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Check database readiness
 * @returns {Promise} Readiness status
 */
export const getReadiness = async () => {
  try {
    const response = await apiService.get('/health/ready');
    return response;
  } catch (error) {
    throw error;
  }
};
