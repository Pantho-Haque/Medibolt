import { ResposeNotSuccessError, UnauthorizedError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";

export async function AllMedicalRecords(req,res){
    try {
        let userType = req.session.type;
        let userId = req.session.userInfo.id;
        
        if(userType != "patient"){
            return UnauthorizedError(res);
        }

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

        return res.status(200).json({
            status: "success",
            data: records.data.data
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}