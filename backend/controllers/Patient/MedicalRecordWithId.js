import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError, UnauthorizedError } from "../../utils/ErrorResponse.js";

export async function MedicalRecordWithId(req,res){
    try {
        let userType = req.session.type;
        let userId = req.session.userInfo.id;
        
        if(userType != "patient"){
            return UnauthorizedError(res);
        }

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

        return res.status(200).json({
            status: "success",
            data: record.data.data
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}