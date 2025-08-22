import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import { serializeData } from "../../helpers/serializeData.js";

export async function GetDoctorsByHospitalId(req,res){
    try {
        let response = await requestDriver({
            base:"database",
            route:`/read/doctors`,
            method:"GET",
            params:{
                hospital_id_exact:req.params.id
            }
          });
        
        if(!response.success){
            return ResposeNotSuccessError(res,response);
        }

        res.status(200).json({
            status:"success",
            data:serializeData(response.data.data)
        })
    } catch (error) {
        return ResposeNotSuccessError(res,error);
    }
}
