import express from "express";
import {
  ValidateSignUpData,
  Signup,
} from "../controllers/Auth/SignupController.js";
import {
  ValidateLogInData,
  LogIn,
} from "../controllers/Auth/LoginContoller.js";
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js";
import { getUser } from "../controllers/Auth/UserController.js";

const Router = express.Router();

Router.post("/signup", ValidateSignUpData, Signup);
Router.post("/login", ValidateLogInData, LogIn);



Router.use(AuthMiddleware);
Router.get("/profile",getUser)

export default Router;


/*
POST /api/auth/register – Create a new user account.

POST /api/auth/login – Sign in to get a session token and keys.

POST /api/auth/logout – Sign out and invalidate the session.

GET /api/auth/me – Get your own user profile information.

PUT /api/auth/change-password – Update your password.
*/