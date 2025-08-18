import isEmailValid from "../../utils/isEmailValid.js";
import requestDriver from "../../helpers/requestDriver.js";
import {
  UnprocessableEntityError,
  ResposeNotSuccessError,
  InternalServerError,
} from "../../utils/ErrorResponse.js";
import {
  generateSeedBuffer,
  generateKeyPairFromSeed,
} from "../../services/KeyGenerationService.js";
import { createSession } from "../../services/SessionService.js";

export function ValidateSignUpData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password.length < 6) {
      throw Error("password must be at least 6 characters long");
    }

    if (req.body.password != req.body.confirmPassword) {
      throw Error("the passwords aren't the same");
    }

    req.processedUser = {
      email: req.body.email,
      password: req.body.password,
    };
  } catch (error) {
    return UnprocessableEntityError(res, error);
  }

  next();
}

export async function Signup(req, res) {
  try {
    const processedUser = req.processedUser;

    const { seedBuffer, salt } = generateSeedBuffer(
      processedUser.email,
      processedUser.password
    );
    const keyPair = generateKeyPairFromSeed(seedBuffer);
    const publicKey = keyPair.getPublic("hex");
    const privateKey = keyPair.getPrivate("hex");

   

    const response = await requestDriver({
      base: "database",
      route: "/write/users",
      method: "POST",
      data: {
        email: processedUser.email,
        salt: salt,
        public_key: publicKey,
      },
    });

    if (!response.success) {
      return ResposeNotSuccessError(res, response);
    }

    const sessionToken = createSession({
      userInfo: response.data.data,
      publicKey,
      privateKey,
    });
    
    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: { user: response.data.data, token: sessionToken },
    });
  } catch (error) {
    return InternalServerError(res, error);
  }
}
