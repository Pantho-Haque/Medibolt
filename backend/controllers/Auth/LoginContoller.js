import isEmailValid from "../../utils/isEmailValid.js";
import requestDriver from "../../helpers/requestDriver.js";
import {
  BadRequestError,
  ResposeNotSuccessError,
  InternalServerError,
  UnauthorizedError,
} from "../../utils/ErrorResponse.js";
import {
  generateSeedBuffer,
  generateKeyPairFromSeed,
} from "../../services/KeyGenerationService.js";
import { createSession, deleteSession, getSessionTokenFromEmail } from "../../services/SessionService.js";
import checkFieldsExists from "../../utils/checkFieldsExists.js";
import { serializeData } from "../../helpers/serializeData.js";
import { decryptData } from "../../services/EncDec.js";
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";

export function ValidateLogInData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password.length < 6) {
      throw Error("Password must be at least 6 characters long");
    }

    if (!req.body.password) {
      throw Error("Password is required");
    }

    checkFieldsExists(req.body, ["type"]);

    req.processedLogInData = {
      email: req.body.email,
      password: req.body.password,
      type: req.body.type,
    };
  } catch (error) {
    return BadRequestError(res, error);
  }

  next();
}

export async function LogIn(req, res) {
  try {
    const processedLogInData = req.processedLogInData;

    let {data:user} = await requestDriver({
      base:"database",
      route:`/read/${processedLogInData.type}s`,
      method:"GET",
      params:{
        email:processedLogInData.email
      }
    });
    if(!user.data){
      return ResposeNotSuccessError(res, { message: "User not found" }, 404);
    }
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

    user = decryptData(user,processedLogInData.type,privateKey);
    const sessionToken = createSession({
      userInfo: {
        ...user,
        type:processedLogInData.type,
      },
      publicKey,
      privateKey,
    });

    await AddToBlockchain({
      initiator_id:user.id,
      initiator_type:processedLogInData.type,
      action:"login",
      action_on:processedLogInData.type + "s",
    },res);
    
    return res.status(200).json({
      status: "success",
      message: "User created successfully",
      data: { user:serializeData(user), type:processedLogInData.type, token: sessionToken },
    });
  } catch (error) {
    return ResposeNotSuccessError(res, error);
  }
}
