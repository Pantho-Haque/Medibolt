import requestDriver from '../utils/requestDriver';


export const DoctorService = {
  
  listAll: async () => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/api/v1/doctors',
        method: 'GET'
      });
      return response;
    } catch (error) {
      console.error("Error listing all doctors:", error);
      return { success: false, message: error.message, data: [] };
    }
  },

  getPrescriptionRequests: async () => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/api/v1/doctors/prescriptions-requests',
        method: 'GET'
      });
      return response;
    } catch (error) {
      console.error("Error fetching prescription requests:", error);
      return { success: false, message: error.message, data: [] };
    }
  },

 
  getPrescriptions: async () => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: '/api/v1/doctors/prescriptions',
        method: 'GET'
      });
      return response;
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
      return { success: false, message: error.message, data: [] };
    }
  },


  createPrescription: async (prescriptionId, formData) => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: `/api/v1/doctors/prescribe/${prescriptionId}`,
        method: 'POST',
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response;
    } catch (error) {
      console.error("Error creating prescription:", error);
      return { success: false, message: error.message };
    }
  },

  
  rejectPrescriptionRequest: async (requestId) => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: `/api/v1/doctors/reject-prescription-request/${requestId}`,
        method: 'POST',
        data: {} // Include empty data object to ensure proper content-type headers
      });
      return response;
    } catch (error) {
      console.error("Error rejecting prescription request:", error);
      return { success: false, message: error.message };
    }
  },

  getById: async (doctorId) => {
    try {
      const response = await requestDriver({
        base: 'backend',
        route: `/api/v1/doctors/with-id/${doctorId}`,
        method: 'GET'
      });
      return response;
    } catch (error) {
      console.error("Error fetching doctor by ID:", error);
      return { success: false, message: error.message };
    }
  },
};
