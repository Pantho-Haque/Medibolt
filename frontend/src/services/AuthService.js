import requestDriver from '../utils/requestDriver';

/**
 * Service for authentication related API calls
 */
export const AuthService = {
  /**
   * Login user with credentials
   * @param {Object} credentials - User credentials
   * @param {string} credentials.email - User email
   * @param {string} credentials.password - User password
   * @param {string} credentials.type - User type (patient, doctor, hospital)
   * @returns {Promise} - Promise with response data
   */
  login: async (credentials) => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/auth/login',
      method: 'POST',
      data: credentials
    });
  },

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} - Promise with response data
   */
  register: async (userData) => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/auth/signup',
      method: 'POST',
      data: userData
    });
  },

  /**
   * Get current user information
   * @returns {Promise} - Promise with response data
   */
  getCurrentUser: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/auth/profile',
      method: 'GET'
    });
  },

  /**
   * Logout user
   * @returns {Promise} - Promise with response data
   */
  logout: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/auth/logout',
      method: 'POST'
    });
  }
};
