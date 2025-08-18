import isEmailValid from "../../utils/isEmailValid.js";
import requestDriver from "../../helpers/requestDriver.js";
import { UnprocessableEntityError, ResposeNotSuccessError, InternalServerError } from "../../utils/ErrorResponse.js";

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
    return UnprocessableEntityError(res,error);
  }

  next();
}

export async function signup(req, res) {
  try {
    const processedUser = req.processedUser;

    const response = await requestDriver({
      base: "database",
      route: "/write/users",
      method: "POST",
      data: {
        email: processedUser.email,
        password: processedUser.password,
        created_at: new Date().toISOString(),
      },
    });

    if (!response.success) {
      return ResposeNotSuccessError(res,response);
    }

    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: response.data.data,
    });
  } catch (error) {
    return InternalServerError(res,error);
  }
}
