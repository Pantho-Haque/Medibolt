import express from "express";
import authRouter from "./authRouter.js";
import doctorsRouter from "./doctorsRouter.js";
import hospitalsRouter from "./hospitalsRouter.js";
import patientsRouter from "./patientsRouter.js";



const router = express.Router();



router.use("/api/v1/auth",authRouter);
router.use("/api/v1/doctors",doctorsRouter);
router.use("/api/v1/hospitals",hospitalsRouter);
router.use("/api/v1/patients",patientsRouter);

router.use("*", (req, res, next) => {
  return res.status(404).json({
    status:"Not Foun",
    message:`this route ${req.originalUrl} doesn't exist on server`
  })
});

export default router;