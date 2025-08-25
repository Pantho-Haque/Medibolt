import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import { decryptData } from "../../services/EncDec.js";

export async function PrescriptionsRequests(req,res){
    try {
        let doctorId = req.session.userInfo.id;
        const response = await requestDriver(
            {
                base:"database",
                route:`/read/request_prescription`,
                method:"GET",
                params:{
                    doctor_id_exact: doctorId
                }
            }
        );

        if (!response.success) {
            return ResposeNotSuccessError(res, response);
        }

        const decryptedResponse = decryptData(response.data.data, "request_prescription", req.session.privateKey);
        return res.status(200).json({
            status: "success",
            data: decryptedResponse
        });
    } catch (error) {
        return ResposeNotSuccessError(res, error);
    }
}
