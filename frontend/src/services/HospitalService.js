import requestDriver from '../utils/requestDriver';

/**
 * Service for hospital related API calls
 */
export const HospitalService = {
  /**
   * List all hospitals (public)
   * @returns {Promise}
   */
  listAll: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/hospitals',
      method: 'GET'
    });
  },

  /**
   * Get hospital doctors
   * @returns {Promise} - Promise with response data
   */
  getDoctors: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/hospital/doctors',
      method: 'GET'
    });
  },

  /**
   * Get doctors by hospital ID (public)
   * @param {string} hospitalId
   * @returns {Promise}
   */
  getDoctorsByHospitalId: async (hospitalId) => {
    return await requestDriver({
      base: 'backend',
      route: `/api/v1/hospitals/${hospitalId}/doctors-list`,
      method: 'GET'
    });
  },

  /**
   * Authorize a doctor
   * @param {string} doctorId - ID of the doctor to authorize
   * @returns {Promise} - Promise with response data
   */
  authorizeDoctor: async (doctorId) => {
    return await requestDriver({
      base: 'backend',
      route: `/hospital/authorize-doctor/${doctorId}`,
      method: 'POST'
    });
  },

  /**
   * Get hospital patients
   * @returns {Promise} - Promise with response data
   */
  getPatients: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/hospital/patients',
      method: 'GET'
    });
  },

  /**
   * Get hospital statistics
   * @returns {Promise} - Promise with response data
   */
  getStatistics: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/hospital/statistics',
      method: 'GET'
    });
  }
};

