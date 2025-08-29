
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";
import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import { UnauthorizedError } from "../../utils/ErrorResponse.js";


export async function CancelPrescriptionReq(req, res) {
    try {
        let patientInfo = req.session.userInfo;

        let reqPrescriptionResponse= await requestDriver({
            base:"database",
            route:"/read/request_prescription",
            method:"GET",
            params:{
                id_exact:req.params.id
            }
          });
        
        if(!reqPrescriptionResponse.success){
            return ResposeNotSuccessError(res,reqPrescriptionResponse);
        }
        let reqPrescriptionInfo=reqPrescriptionResponse.data.data[0];

        if(reqPrescriptionInfo.patient_id != patientInfo.id){
            return UnauthorizedError(res);
        }

        let writingResponse = await requestDriver({
            base:"database",
            route:"/update/request_prescription",
            method:"PUT",
            data:{
                where:{
                    id_exact:req.params.id
                },
                data:{
                    status:"canceled"
                }
            }
        })

        if(!writingResponse.success){
            return ResposeNotSuccessError(res,writingResponse);
        }

        await AddToBlockchain({
            initiator_id:patientInfo.id,
            initiator_type:patientInfo.type,
            action:"update",
            action_on:"request_prescription",
        },res);

        res.status(200).json({
            status:"success",
            data:writingResponse.data.data
        })
    } catch (error) {
        return ResposeNotSuccessError(res,error);
    }
}
