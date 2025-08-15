const express = require("express");
const usersRouter = require("./usersRouter");

const router = express.Router();



router.use("/api/v1/users",(req,res,next)=>{
  console.log("hello from users router"); 
  next();
} ,usersRouter);




router.use("*", (req, res, next) => {
  return res.status(404).json({
    status:"Not Foun",
    message:`this route ${req.originalUrl} doesn't exist on server`
  })
});

module.exports = router;