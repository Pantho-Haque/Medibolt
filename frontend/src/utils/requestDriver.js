import axios from 'axios';

const requestDriver = async ({
  base = 'backend',
  route,
  method = 'GET',
  data = null,
  params = {},
  headers = {}
}) => {
  try {
    // Get the base URL from environment or use default
    const baseUrls = {
      backend: import.meta.env.VITE_BACKEND_URL || 'http://localhost:16000',
      blockchain: import.meta.env.VITE_BLOCKCHAIN_URL || 'http://localhost:17000',
      database: import.meta.env.VITE_DATABASE_URL || 'http://localhost:5000'
    };

    // Get auth token from localStorage
    const token = localStorage.getItem('authToken');
    
    // Infer content type: if FormData, let axios set the boundary
    const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
    const defaultHeaders = isFormData ? {} : { 'Content-Type': 'application/json' };
    
    // Add auth token if available - ensure it has 'Bearer ' prefix
    if (token) {
      // Add 'Bearer ' prefix if it doesn't exist
      const cleanToken = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      defaultHeaders['Authorization'] = cleanToken;
    }

    // Make the request
    const response = await axios({
      method,
      url: `${baseUrls[base]}${route}`,
      data,
      params,
      headers: { ...defaultHeaders, ...headers },
      withCredentials: true
    });

    return {
      success: true,
      data: response.data,
      status: response.status
    };
  } catch (error) {
    // Handle errors
    console.error('Request failed:', error);
    
    return {
      success: false,
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
      data: error.response?.data
    };
  }
};

export default requestDriver;
