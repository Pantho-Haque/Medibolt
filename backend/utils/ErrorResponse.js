export const ResposeNotSuccessError = (res,response)=>{
    console.log("ResposeNotSuccessError : ",response);
    return res.status(response.status || 500).json({
        status:"error",
        message:response.data?.message || response.message || "Failed to get user"
    })
}


export const InternalServerError = (res,error=null)=>{
    if(error) console.log("InternalServerError : ",error);
    return res.status(500).json({
        status:"error",
        message:"Internal server error"
    })
}
    
export const UnprocessableEntityError = (res,error=null)=>{
    if(error) console.log("unprocessableEntityError : ",error);
    return res.status(422).json({
        status:"error",
        message:error.message ?? "Unprocessable entity"
    })
}