import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";
import requestDriver from "../../helpers/requestDriver.js";
import { BadRequestError, ResposeNotSuccessError } from "../../utils/ErrorResponse.js";

export async function RejectPresctiptionRequest(req,res){
    try {
        let doctorInfo = req.session.userInfo;
        
    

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
        if(reqPrescriptionInfo.authorized){
            return res.status(200).json({
                status:"success",
                message:"Doctor is already authorized"
            })
        }

        if(reqPrescriptionInfo.doctor_id != doctorInfo.id){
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
                    status:"rejected"
                }
            }
        })

        if(!writingResponse.success){
            return ResposeNotSuccessError(res,writingResponse);
        }

        await AddToBlockchain({
            initiator_id:doctorInfo.id,
            initiator_type:doctorInfo.type,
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