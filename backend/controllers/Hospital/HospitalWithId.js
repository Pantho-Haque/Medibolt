import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import { serializeData } from "../../helpers/serializeData.js";

export async function HospitalWithId(req,res){
    try {
        let response = await requestDriver({
            base:"database",
            route:`/read/hospitals`,
            method:"GET",
            params:{
                id_exact:req.params.id
            }
          });
        
        if(!response.success){
            return ResposeNotSuccessError(res,response);
        }

        res.status(200).json({
            status:"success",
            data:serializeData(response.data.data[0])
        })
    } catch (error) {
        return ResposeNotSuccessError(res,error);
    }
}
