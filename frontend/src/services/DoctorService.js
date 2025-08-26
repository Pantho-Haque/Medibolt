import requestDriver from '../utils/requestDriver';

/**
 * Service for doctor related API calls
 */
export const DoctorService = {
  /**
   * Get doctor's pending prescription requests
   * @returns {Promise} - Promise with response data
   */
  getPrescriptionRequests: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/doctor/prescription-requests',
      method: 'GET'
    });
  },

  /**
   * Create a prescription for a patient
   * @param {Object} prescriptionData - Prescription data
   * @returns {Promise} - Promise with response data
   */
  createPrescription: async (prescriptionData) => {
    return await requestDriver({
      base: 'backend',
      route: '/doctor/prescribe',
      method: 'POST',
      data: prescriptionData
    });
  },

  /**
   * Reject a prescription request
   * @param {string} requestId - ID of the prescription request
   * @param {Object} data - Rejection data with reason
   * @returns {Promise} - Promise with response data
   */
  rejectPrescriptionRequest: async (requestId, data) => {
    return await requestDriver({
      base: 'backend',
      route: `/doctor/reject-prescription-request/${requestId}`,
      method: 'POST',
      data
    });
  },

  /**
   * Get doctor's patients
   * @returns {Promise} - Promise with response data
   */
  getPatients: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/doctor/patients',
      method: 'GET'
    });
  }
};
