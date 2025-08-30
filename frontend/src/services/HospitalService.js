import requestDriver from '../utils/requestDriver';

export const HospitalService = {
  listAll: async () => {
    return await requestDriver({
      base: 'backend',
      route: '/api/v1/hospitals',
      method: 'GET'
    });
  },


  getDoctorsByHospitalId: async (hospitalId) => {
    return await requestDriver({
      base: 'backend',
      route: `/api/v1/hospitals/${hospitalId}/doctors-list`,
      method: 'GET'
    });
  },

  authorizeDoctor: async (doctorId) => {
    return await requestDriver({
      base: 'backend',
      route: `/api/v1/doctors/${doctorId}/authorize-doctor`,
      method: 'POST',
      data: {}
    });
  },

};

