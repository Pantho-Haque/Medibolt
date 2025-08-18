const express = require("express");
const authRouter = require("./authRouter");

const router = express.Router();



router.use("/api/v1/auth",(req,res,next)=>{
  console.log("hello from users router"); 
  next();
} ,authRouter);




router.use("*", (req, res, next) => {
  return res.status(404).json({
    status:"Not Foun",
    message:`this route ${req.originalUrl} doesn't exist on server`
  })
});

module.exports = router;