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
 * Delete a prescription request
 * @param {string} requestId - ID of the prescription request to delete
 * @returns {Promise} - Promise with response data
 */
deletePrescriptionRequest: async (requestId) => {
  return await requestDriver({
    base: 'backend',
    route: `/api/v1/patients/prescription-request/${requestId}`,
    method: 'DELETE'
  });
},


  /**
   * Add prescription to medical records
   * @param {Object} data - Prescription data
   * @returns {Promise} - Promise with response data
   */
  addPrescriptionToRecords: async (data) => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patient/add-prescription-to-records',
      method: 'POST',
      data
    });
  }
};
