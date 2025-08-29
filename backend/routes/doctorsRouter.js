import express from "express";
import { AllDoctors } from "../controllers/Doctor/AllDoctors.js";
import { DoctorWithId } from "../controllers/Doctor/DoctorWithId.js";
import { AuthorizeDoctor } from "../controllers/Doctor/AuthorizeDoctor.js";
import { PrescriptionsRequests } from "../controllers/Doctor/PrescriptionsRequests.js";
import { RejectPresctiptionRequest } from "../controllers/Doctor/RejectPresctiptionRequest.js";
import { Prescribe } from "../controllers/Doctor/Prescribe.js";
import { Prescriptions } from "../controllers/Doctor/Prescriptions.js";
import { CheckIfDoctor } from "../utils/CheckIfDoctor.js";

import { AuthMiddleware } from "../middlewares/AuthMiddleware.js";
import uploadWithIPFS from "../utils/uploadConfig.js";

const Router = express.Router();

Router.get("/",AllDoctors)
Router.get("/with-id/:id",DoctorWithId)

Router.use(AuthMiddleware);
Router.post("/prescribe/:req_prescription_id",CheckIfDoctor,uploadWithIPFS.single('file'),Prescribe)
Router.get("/prescriptions",CheckIfDoctor,Prescriptions)
Router.get("/prescriptions-requests",CheckIfDoctor,PrescriptionsRequests)
Router.post("/reject-prescription-request/:id", CheckIfDoctor,RejectPresctiptionRequest)
Router.post("/:id/authorize-doctor",AuthorizeDoctor)

export default Router;
// GET /api/doctors – Find and list all doctors.

// GET /api/doctors/:id – View a doctor's public profile.

// PUT /api/doctors/profile – Update your own professional details.

// GET /api/doctors/patients – See the list of patients you can currently access.

// GET /api/doctors/hospital-authorization – Check your authorization status with hospitals.