const express = require("express");
const {
  ValidateSignUpData,
  signup,
} = require("../controllers/Auth/SignupController");
const Router = express.Router();

Router.post("/signup", ValidateSignUpData, signup);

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

module.exports = Router;
