import { ResposeNotSuccessError, InternalServerError } from "../../utils/ErrorResponse";

export async function getUser(req,res){
    try {
        const response = await requestDriver({
            base:"database",
            route:"/read/users",
            method:"GET",
            params:{
                id:req.params.id
            }
        });
        
        if(!response.success){
            return ResposeNotSuccessError(res,response);
        }

        return res.status(200).json({
            status:"success",
            data:response.data.data
        })

    } catch (error) {
        return InternalServerError(res,error);
    }
}
