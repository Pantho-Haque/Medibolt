import { UnauthorizedError } from "./ErrorResponse.js";

export function CheckIfDoctor(req,res,next){
    let userType = req.session.userInfo.type;
    if(userType != "doctor"){
        return UnauthorizedError(res);
    }
    next();
}
