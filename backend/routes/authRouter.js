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

// Router.post("/login", userController.ValidateLogInData, userController.LogIn);


export default Router;
