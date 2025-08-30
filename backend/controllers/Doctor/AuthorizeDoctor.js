import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";
import requestDriver from "../../helpers/requestDriver.js";
import { BadRequestError, ResposeNotSuccessError } from "../../utils/ErrorResponse.js";

export async function AuthorizeDoctor(req,res){
    try {
        console.log('Session info:', req.session);
        let userType = req.session?.userInfo?.type;
        let userId = req.session?.userInfo?.id;
        
        if(!userType || !userId) {
            console.error('Missing user type or ID in session');
            return res.status(401).json({
                status: "error",
                message: "Authentication required"
            });
        }
        
        if(userType !== "hospital"){
            console.error('Unauthorized user type:', userType);
            return UnauthorizedError(res);
        }

        let doctorResponse= await requestDriver({
            base:"database",
            route:"/read/doctors",
            method:"GET",
            params:{
                id_exact:req.params.id
            }
          });
        
        if(!doctorResponse.success){
            return ResposeNotSuccessError(res,doctorResponse);
        }
        let doctorInfo=doctorResponse.data.data[0];
        if(doctorInfo.authorized){
            return res.status(200).json({
                status:"success",
                message:"Doctor is already authorized"
            })
        }

        console.log('Doctor info:', doctorInfo);
        console.log('User ID from session:', userId);
        console.log('Doctor hospital ID:', doctorInfo.hospital_id);
        
        if(doctorInfo.hospital_id != userId){
            console.error('Hospital ID mismatch:', {
                doctorHospitalId: doctorInfo.hospital_id,
                sessionUserId: userId
            });
            return res.status(403).json({
                status: "error",
                message: "You are not authorized to perform this action"
            });
        }

        let writingResponse = await requestDriver({
            base:"database",
            route:"/update/doctors",
            method:"PUT",
            data:{
                where:{
                    id_exact:req.params.id
                },
                data:{
                    authorized:true
                }
            }
        })

        if(!writingResponse.success){
            return ResposeNotSuccessError(res,writingResponse);
        }

        await AddToBlockchain({
            initiator_id:userId,
            initiator_type:userType,
            action:"authorize",
            action_on:"doctors",
        },res);

        res.status(200).json({
            status:"success",
            data:writingResponse.data.data
        })
    } catch (error) {
        return ResposeNotSuccessError(res,error);
    }
        
}