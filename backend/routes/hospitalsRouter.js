import express from "express";
import { AllHospital } from "../controllers/Hospital/AllHospital.js";
import { HospitalWithId } from "../controllers/Hospital/HospitalWithId.js";

const Router = express.Router();

Router.get("/",AllHospital)
Router.get("/:id",HospitalWithId)

export default Router;

// GET /api/hospitals – Find and list all hospitals.

// GET /api/hospitals/:id – View a hospital's public profile.

// GET /api/hospitals/profile – Get your own hospital's complete profile.

// PUT /api/hospitals/profile – Update your hospital's details.

// GET /api/hospitals/doctors – List all doctors affiliated with your hospital.

// POST /api/hospitals/authorize-doctor – Authorize a doctor to practice.

// DELETE /api/hospitals/revoke-doctor/:doctor_id – Revoke a doctor's authorization.

