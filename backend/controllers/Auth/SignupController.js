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
import checkFieldsExists from "../../utils/checkFieldsExists.js";
import {
  signupRequiredFieldsForPatients,
  signupRequiredFieldsForDoctors,
  signupRequiredFieldsForHospitals,
} from "../../constants/requiredFields.js";
import { serializeData } from "../../helpers/serializeData.js";
import { encryptData } from "../../services/EncDec.js";
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";

export function ValidateSignUpData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password.length < 6) {
      throw Error("password must be at least 6 characters long");
    }

    if (req.body.password != req.body.confirmPassword) {
      throw Error("the passwords aren't the same");
    }

    if (!req.body.type) {
      throw Error(`Missing required field: type`);
    }
    let payload;

    if (req.body.type === "patient") {
      checkFieldsExists(req.body, signupRequiredFieldsForPatients);
      payload = {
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
      };
    }

    if (req.body.type === "doctor") {
      checkFieldsExists(req.body, signupRequiredFieldsForDoctors);
      payload = {
        name: req.body.name,
        hospital_id: req.body.hospital_id,
        speciality: req.body.speciality,
        license_number: req.body.license_number,
        experience_years: req.body.experience_years,
        phone: req.body.phone,
        bio: req.body.bio,
      };
    }

    if (req.body.type === "hospital") {
      checkFieldsExists(req.body, signupRequiredFieldsForHospitals);
      payload = {
        name: req.body.name,
        license_number: req.body.license_number,
        address: req.body.address,
        phone: req.body.phone,
        website: req.body.website,
        established_year: req.body.established_year,
        accreditation: JSON.stringify(req.body.accreditation),
        pharmacy_available: req.body.pharmacy_available,
        lab_services: req.body.lab_services,
        coordinates: JSON.stringify(req.body.coordinates),
      };
    }

    req.processedUser = {
      email: req.body.email,
      password: req.body.password,
      type: req.body.type,
      others: payload,
    };
  } catch (error) {
    return ResposeNotSuccessError(res, error);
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
        ...encryptData(processedUser.others, processedUser.type, publicKey),
      },
    });

    if (!response.success) {
      return ResposeNotSuccessError(res, response);
    }

    const sessionToken = createSession({
      userInfo: {
        ...response.data.data,
        ...processedUser.others,
        type: processedUser.type,
      },
      publicKey,
      privateKey,
    });

    await AddToBlockchain({
      initiator_id: response.data.data.id,
      initiator_type: processedUser.type,
      action: "create",
      action_on: processedUser.type + "s",
    },res);

    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: {
        user: serializeData(response.data.data),
        type: processedUser.type,
        token: sessionToken,
      },
    });
  } catch (error) {
    return InternalServerError(res, error);
  }
}
