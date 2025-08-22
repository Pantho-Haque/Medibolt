import express from "express";
import { AllDoctors } from "../controllers/Doctor/AllDoctors.js";
import { DoctorWithId } from "../controllers/Doctor/DoctorWithId.js";
import { AuthorizeDoctor } from "../controllers/Doctor/AuthorizeDoctor.js";
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js";

const Router = express.Router();

Router.get("/",AllDoctors)
Router.get("/:id",DoctorWithId)

Router.use(AuthMiddleware);
Router.post("/:id/authorize-doctor",AuthorizeDoctor)

export default Router;
// GET /api/doctors – Find and list all doctors.

// GET /api/doctors/:id – View a doctor's public profile.

// PUT /api/doctors/profile – Update your own professional details.

// GET /api/doctors/patients – See the list of patients you can currently access.

// GET /api/doctors/hospital-authorization – Check your authorization status with hospitals.