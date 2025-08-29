import { GetEntityById } from "../../helpers/GetEntityById.js";
import requestDriver from "../../helpers/requestDriver.js";
import {
  InternalServerError,
  ResposeNotSuccessError,
} from "../../utils/ErrorResponse.js";

export async function AllRequestForPrescription(req, res) {
  try {
    let patientInfo = req.session.userInfo;

    const ReqprescriptionsForThisPatientResponse = await requestDriver({
      base: "database",
      route: "/read/request_prescription",
      method: "GET",
      params: {
        patient_id_exact: patientInfo.id,
      },
    });

    if (!ReqprescriptionsForThisPatientResponse.success) {
      return ResposeNotSuccessError(
        res,
        ReqprescriptionsForThisPatientResponse
      );
    }

    const reqPrescriptions = ReqprescriptionsForThisPatientResponse.data.data;
    const reqPrescriptionsWithDoctorDetails = await Promise.all(reqPrescriptions.map(
      async (reqPrescription) => {
        let prescriptionData = {
          reqPrescription_id: reqPrescription.id,
          status: reqPrescription.status,
          doctor_id: reqPrescription.doctor_id,
        };

        const doctorResponse = await GetEntityById(
          "doctors",
          reqPrescription.doctor_id
        );

        
        if (!doctorResponse) {
          return ResposeNotSuccessError(res, doctorResponse);
        }
        prescriptionData = {
          ...prescriptionData,
          doctor_name: doctorResponse.name,
          doctor_speciality: doctorResponse.speciality,
          doctor_email: doctorResponse.email,
          doctor_hospital: doctorResponse.hospital,
        };

        return prescriptionData;
      }
    ));

    return res.status(200).json({
      success: true,
      message: "Prescription requests retrieved successfully",
      data: reqPrescriptionsWithDoctorDetails,
    });
  } catch (error) {
    return InternalServerError(res, error);
  }
}
