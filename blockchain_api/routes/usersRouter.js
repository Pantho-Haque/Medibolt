const express = require("express");
const userController = require("../controllers/userControllers");
const Router = express.Router();

Router.post(
  "/signup",
  userController.ValidateSignUpData,
  userController.SignUp
);
Router.post("/login", userController.ValidateLogInData, userController.LogIn);

Router.get("/profile",(req,res)=>{
  return res.status(200).json({
    status:"success",
    data:{
     name:'Pantho Haque',
     address:"gazipur" 
    }
  });
})



module.exports = Router;
