import { ResposeNotSuccessError } from "../utils/ErrorResponse.js";
import requestDriver from "./requestDriver.js";


export async function GetEntityById(entity,id){
    const response=await requestDriver(
        {
            base:"database",
            route:`/read/${entity}`,
            method:"GET",
            params:{
                id_exact:id
            }
        }
    );
    if(!response.success){
        return ResposeNotSuccessError(res,response);
    }
    return response.data.data[0];
}