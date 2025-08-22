import isEmailValid from "../../utils/isEmailValid.js";
import requestDriver from "../../helpers/requestDriver.js";
import {
  ResposeNotSuccessError,
  InternalServerError,
  BadRequestError,
} from "../../utils/ErrorResponse.js";
import {
  generateSeedBuffer,
  generateKeyPairFromSeed,
} from "../../services/KeyGenerationService.js";
import { createSession } from "../../services/SessionService.js";
import checkFieldsExists from "../../helpers/checkFieldsExists.js";

export function ValidateSignUpData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password.length < 6) {
      throw Error("password must be at least 6 characters long");
    }

    if (req.body.password != req.body.confirmPassword) {
      throw Error("the passwords aren't the same");
    }

    checkFieldsExists(req.body, ["type","name", "date_of_birth", "gender", "phone"]);

    req.processedUser = {
      email: req.body.email,
      password: req.body.password,
      type: req.body.type,
      others: {
        name: req.body.name,
        date_of_birth: req.body.date_of_birth,
        gender: req.body.gender,
        phone: req.body.phone,
        address: req.body.address,
        blood_group: req.body.blood_group,
        allergies: req.body.allergies,
        chronic_conditions: req.body.chronic_conditions,
        current_medications: req.body.current_medications,
        insurance_info: req.body.insurance_info,
      },
    };
  } catch (error) {
    return BadRequestError(res, error);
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
      route: `/write/${processedUser.type}s`,
      method: "POST",
      data: {
        email: processedUser.email,
        salt: salt,
        public_key: publicKey,
        ...processedUser.others,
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
