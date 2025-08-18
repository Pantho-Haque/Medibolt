const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config()

/**
 * Standalone API request driver function
 * @param {Object} options - Request configuration options
 * @param {string} options.base - The API base URL
 * @param {string} options.route - The API endpoint URL
 * @param {string} options.method - HTTP method (GET, POST, PUT, DELETE, etc.)
 * @param {Object} [options.data] - Request body data (for POST, PUT, etc.)
 * @param {Object} [options.headers] - Custom request headers
 * @param {Object} [options.params] - URL query parameters as an object
 * @param {number} [options.timeout] - Request timeout in milliseconds
 * @param {boolean} [options.withCredentials] - Whether to send cookies with the request
 * @returns {Promise} - Promise that resolves with the API response
 */


const baseURL={
    blockchain:process.env.BLOCKCHAIN_API_URL,
    database:process.env.DATABASE_URL,
    ipfs:process.env.IPFS_API_URL
}

const authHeader={
    blockchain:process.env.AUTH_HEADER_BLOCKCHAIN,
    database:process.env.AUTH_HEADER_DATABASE,
}

const requestDriver = async (options) => {
  try {
    // Validate required options
    if (!options.base) {
      throw new Error('base is required');
    }   

    if (!options.route) {
      throw new Error('route is required');
    }
    
    if (!options.method) {
      throw new Error('HTTP method is required');
    }
    
    // Default configuration
    const config = {
      url: baseURL[options.base]+options.route,
      method: options.method.toLowerCase(),
      headers: {
        'Content-Type': 'application/json',
        accept:"application/json",
        ...options.headers,
        'Authorization': `Bearer ${authHeader[options.base]}`
      },
      timeout: options.timeout || 30000, // Default 30 seconds timeout
      withCredentials: options.withCredentials || false
    };
    
    // Add request body if provided (for POST, PUT, etc.)
    if (options.data) {
      config.data = options.data;
    }
    
    // Add query parameters if provided
    if (options.params) {
      config.params = options.params;
    }
    
    // Make the API request
    const response = await axios(config);
    
    // Return the response data
    return {
      success: true,
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      headers: response.headers
    };
  } catch (error) {
    // Handle errors
    const errorResponse = {
      success: false,
      message: error.message,
    };
    
    // Add response details if available
    if (error.response) {
      errorResponse.status = error.response.status;
      errorResponse.statusText = error.response.statusText;
      errorResponse.data = error.response.data;
      errorResponse.headers = error.response.headers;
    }
    
    return errorResponse;
  }
};

module.exports = requestDriver;