import { ResposeNotSuccessError, InternalServerError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";
import { serializeData } from "../../helpers/serializeData.js";

export async function getUser(req,res){
    try {
        // const response = await requestDriver({
        //     base:"database",
        //     route:"/read/users",
        //     method:"GET",
        //     params:{
        //         id:req.session.userInfo.id
        //     }
        // });
        
        // if(!response.success){
        //     return ResposeNotSuccessError(res,response);
        // }

        return res.status(200).json({
            status:"success",
            data:serializeData(req.session.userInfo)
        })

    } catch (error) {
        return InternalServerError(res,error);
    }
}
