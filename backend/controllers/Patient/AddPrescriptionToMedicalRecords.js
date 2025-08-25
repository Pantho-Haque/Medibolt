import { GetEntityById } from "../../helpers/GetEntityById.js";
import { getSharedSecretForPatient } from "../../services/SharedSecreteGeneration.js";
import { SymDecryptData } from "../../services/SymmetricEncDec.js";
import { ResposeNotSuccessError, UnauthorizedError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";
import { encryptData } from "../../services/EncDec.js";
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";

export async function AddPrescriptionToMedicalRecords(req, res) {
  try {
    let patientInfo = req.session.userInfo;
    let prescriptionId = req.params.prescription_id;

    const prescription = await GetEntityById("prescriptions", prescriptionId);

    if(prescription.patient_id != patientInfo.id){
        return UnauthorizedError(res);
    }

    const secret = await getSharedSecretForPatient(
      prescription.id,
      req.session.privateKey
    );

    const decryptedPrescription = SymDecryptData(
      prescription,
      "prescriptions",
      secret
    );

    const payload = {
        patient_id: patientInfo.id,
        file_name:decryptedPrescription.file_name,
        file_type:decryptedPrescription.file_type,
        file_size:decryptedPrescription.file_size,
        file_link:decryptedPrescription.file_link,
        title:decryptedPrescription.title,
        issue_date:decryptedPrescription.issue_date,
        record_type:decryptedPrescription.record_type,
        description:decryptedPrescription.description,
    }
    const response = await requestDriver(
        {
            base:"database",
            route:`/write/medical_records`,
            method:"POST",
            data:encryptData(payload,"medical_records",req.session.publicKey)
        }
    );

    if (!response.success) {
        return ResposeNotSuccessError(res, response);
    }

    await AddToBlockchain({
      initiator_id:patientInfo.id,
      initiator_type:patientInfo.type,
      action:"create",
      action_on:"medical_records",
  },res);


    return res.status(200).json({
        status: "success",
        message: "Medical record added successfully",
        data: response.data.data
    });


  } catch (error) {
    return ResposeNotSuccessError(res,error);
  }
}
