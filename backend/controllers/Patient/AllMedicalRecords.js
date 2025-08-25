import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";
import { decryptData } from "../../services/EncDec.js";

export async function AllMedicalRecords(req,res){
    try {
        let userId = req.session.userInfo.id;
        

        const records = await requestDriver(
            {
                base:"database",
                route:`/read/medical_records`,
                method:"GET",
                params:{
                    patient_id_exact: userId
                }
            }
        );

        if (!records.success) {
            return ResposeNotSuccessError(res, records);
        }

        const decryptedRecords = decryptData(records.data.data, "medical_records", req.session.privateKey);
        return res.status(200).json({
            status: "success",
            data: decryptedRecords
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}