import isEmailValid from "../../utils/isEmailValid.js";
import requestDriver from "../../helpers/requestDriver.js";
import {
  UnprocessableEntityError,
  ResposeNotSuccessError,
  InternalServerError,
  UnauthorizedError,
} from "../../utils/ErrorResponse.js";
import {
  generateSeedBuffer,
  generateKeyPairFromSeed,
} from "../../services/KeyGenerationService.js";
import { createSession, deleteSession, getSessionTokenFromEmail } from "../../services/SessionService.js";

export function ValidateLogInData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password.length < 6) {
      throw Error("Password must be at least 6 characters long");
    }

    if (!req.body.password) {
      throw Error("Password is required");
    }

    req.processedLogInData = {
      email: req.body.email,
      password: req.body.password,
    };
  } catch (error) {
    return UnprocessableEntityError(res, error);
  }

  next();
}

export async function LogIn(req, res) {
  try {
    const processedLogInData = req.processedLogInData;

    let {data:user} = await requestDriver({
      base:"database",
      route:"/read/users",
      method:"GET",
      params:{
        email:processedLogInData.email
      }
    });
    user = user.data[0];


    const { seedBuffer } = generateSeedBuffer(
      processedLogInData.email,
      processedLogInData.password,
      Buffer.from(JSON.parse(user.salt))
    );
    
    const keyPair = generateKeyPairFromSeed(seedBuffer);
    const publicKey = keyPair.getPublic("hex");
    const privateKey = keyPair.getPrivate("hex");

    
    if(publicKey != user.public_key){
      return UnauthorizedError(res);
    }

    const existedToken = getSessionTokenFromEmail(processedLogInData.email);
    if(existedToken){
      deleteSession(existedToken);
    }

    const sessionToken = createSession({
      userInfo: user,
      publicKey,
      privateKey,
    });
    
    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: { user, token: sessionToken },
    });
  } catch (error) {
    return InternalServerError(res, error);
  }
}
