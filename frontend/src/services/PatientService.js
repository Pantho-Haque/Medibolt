import requestDriver from '../utils/requestDriver';

/**
 * Service for patient related API calls
 */
export const PatientService = {
  /**
   * Get patient medical records
   * @returns {Promise} - Promise with response data
   */
  getMedicalRecords: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patients/all-medical-records',
      method: 'GET'
    });
  },

  /**
   * Add a new medical record
   * @param {Object} recordData - Medical record data
   * @returns {Promise} - Promise with response data
   */
  addMedicalRecord: async (recordData) => {
    const isForm = typeof FormData !== 'undefined' && recordData instanceof FormData;
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patients/add-medical-record',
      method: 'POST',
      data: recordData,
      headers: isForm ? { 'Content-Type': 'multipart/form-data' } : {}
    });
  },

  /**
   * Request a prescription
   * @param {Object} prescriptionData - Prescription request data
   * @returns {Promise} - Promise with response data
   */
  requestPrescription: async (doctorId, prescriptionData) => {
    return await requestDriver({
      base: 'backend',
      route: `/api/v1/patients/request-for-prescription/${doctorId}`,
      method: 'POST',
      data: prescriptionData
    });
  },
  
  getPrescriptions: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patients/prescriptions',
      method: 'GET'
    });
  },

/**
 * Get all prescription requests
 * @returns {Promise} - Promise with response data
 */
getAllPrescriptionRequests: async () => {
  return await requestDriver({
    base: 'backend',
    route: '/api/v1/patients/all-request-for-prescription',
    method: 'GET'
  });
},

/**
 * Cancel a prescription request
 * @param {string} requestId - ID of the prescription request to cancel
 * @returns {Promise} - Promise with response data
 */
cancelPrescriptionRequest: async (requestId) => {
  try {
    const response = await requestDriver({
      base: 'backend',
      route: `/api/v1/patients/cancel-prescription-request/${requestId}`,
      method: 'POST',
      data: {} 
    });
    return response;
  } catch (error) {
    console.error("Error canceling prescription request:", error);
    return { success: false, message: error.message };
  }
},


  /**
   * Add prescription to medical records
   * @param {string} prescriptionId - ID of the prescription to add to medical records
   * @returns {Promise} - Promise with response data
   */
  addPrescriptionToRecords: async (prescriptionId) => {
    return await requestDriver({
      base: 'backend',
      route: `/api/v1/patients/add-prescription-to-medical-records/${prescriptionId}`,
      method: 'POST',
      data: {}
    });
  }
};
