import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";
import requestDriver from "../../helpers/requestDriver.js";
import { encryptData, decryptData } from "../../services/EncDec.js";
import { BadRequestError, ResposeNotSuccessError, UnauthorizedError } from "../../utils/ErrorResponse.js";

export async function RequestForPrescription(req, res) {
    try {
        let patientInfo = req.session.userInfo;
        let current_problem = req.body.current_problem;

        if(!current_problem){
            return ResposeNotSuccessError(res, new Error("Current problem is required"),404);
        }

        const doctorInfoResponse= await requestDriver({
            base: "database",
            route: `/read/doctors`,
            method: "GET",
            params: {
                id_exact: req.params.doctor_id
            }
        })

        if (!doctorInfoResponse.success) {
            return ResposeNotSuccessError(res, doctorInfoResponse);
        }
        const doctorInfo = doctorInfoResponse.data.data[0];

        if(!doctorInfo){
            return BadRequestError(res, "Doctor not found");
        }
        
        const medicalReportsResponse = await requestDriver({
            base: "database",
            route: `/read/medical_records`,
            method: "GET",
            params: {
                patient_id_exact: patientInfo.id,
                is_deleted_exact: false
            }
        })
        if (!medicalReportsResponse.success) {
            return ResposeNotSuccessError(res, medicalReportsResponse,422);
        }
        const medicalReports = medicalReportsResponse.data.data;

        const decryptDataMedicalReports = decryptData(medicalReports,"medical_records",req.session.privateKey);

        const payload={
            patient_id: patientInfo.id,
            doctor_id: doctorInfo.id,
            current_problem,
            patient_name: patientInfo.name,
            patient_email: patientInfo.email,
            patient_gender: patientInfo.gender,
            patient_blood_group: patientInfo.blood_group,
            patient_allergies: patientInfo.allergies,
            patient_chronic_conditions: patientInfo.chronic_conditions,
            patient_current_medications: patientInfo.current_medications,
            patient_medical_records: JSON.stringify(decryptDataMedicalReports),
        }
        
        const encryptedPayload = encryptData(payload,"request_prescription",doctorInfo.public_key);
        const response = await requestDriver(
            {
                base:"database",
                route:`/write/request_prescription`,
                method:"POST",
                data:encryptedPayload
            }
        );

        if (!response.success) {
            return ResposeNotSuccessError(res, response);
        }

        await AddToBlockchain({
            initiator_id:patientInfo.id,
            initiator_type:patientInfo.type,
            action:"create",
            action_on:"request_prescription",
        },res);

        return res.status(200).json({
            status: "success",
            message: "Prescription request submitted successfully",
            data: response.data.data
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}