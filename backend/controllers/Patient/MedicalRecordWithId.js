import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import { decryptData } from "../../services/EncDec.js";

export async function MedicalRecordWithId(req,res){
    try {
        let userId = req.session.userInfo.id;

        const record = await requestDriver(
            {
                base:"database",
                route:`/read/medical_records`,
                method:"GET",
                params:{
                    patient_id_exact: userId,
                    id_exact: req.params.id
                }
            }
        );

        if (!record.success) {
            return ResposeNotSuccessError(res, record);
        }

        const decryptedRecord = decryptData(record.data.data, "medical_records", req.session.privateKey);
        return res.status(200).json({
            status: "success",
            data: decryptedRecord
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}