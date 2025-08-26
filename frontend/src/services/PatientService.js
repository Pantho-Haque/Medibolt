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
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patient/add-medical-record',
      method: 'POST',
      data: recordData
    });
  },

  /**
   * Request a prescription
   * @param {Object} prescriptionData - Prescription request data
   * @returns {Promise} - Promise with response data
   */
  requestPrescription: async (prescriptionData) => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/patient/request-prescription',
      method: 'POST',
      data: prescriptionData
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
