import { UnauthorizedError } from "./ErrorResponse.js";

export function CheckIfPatient(req,res,next){
    let userType = req.session.userInfo.type;
    if(userType != "patient"){
        return UnauthorizedError(res);
    }
    next();
}
