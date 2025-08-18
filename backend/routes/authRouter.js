import express from "express";
import {
  ValidateSignUpData,
  Signup,
} from "../controllers/Auth/SignupController.js";
const Router = express.Router();

Router.post("/signup", ValidateSignUpData, Signup);

// Router.post("/login", userController.ValidateLogInData, userController.LogIn);

Router.get("/profile", (req, res) => {
  return res.status(200).json({
    status: "success",
    data: {
      name: "Pantho Haque",
      address: "gazipur",
    },
  });
});

export default Router;
