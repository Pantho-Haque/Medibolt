import express from "express";
import { AddMedicalRecord } from "../controllers/Patient/AddMedicalRecord.js";
import { AllMedicalRecords } from "../controllers/Patient/AllMedicalRecords.js";
import { MedicalRecordWithId } from "../controllers/Patient/MedicalRecordWithId.js";
import { RequestForPrescription } from "../controllers/Patient/RequestForPrescription.js";
import { Prescriptions } from "../controllers/Patient/Prescriptions.js";
import { AddPrescriptionToMedicalRecords } from "../controllers/Patient/AddPrescriptionToMedicalRecords.js";
import { AllRequestForPrescription } from "../controllers/Patient/AllRequestForPrescription.js";
import { CancelPrescriptionReq } from "../controllers/Patient/CancelPrescriptionReq.js";

import { AuthMiddleware } from "../middlewares/AuthMiddleware.js";
import uploadWithIPFS from "../utils/uploadConfig.js";
import { CheckIfPatient } from "../utils/CheckIfPatient.js";

const Router = express.Router();


Router.use(AuthMiddleware); 
Router.post("/add-medical-record",CheckIfPatient, uploadWithIPFS.single('file'), AddMedicalRecord)
Router.get("/all-medical-records",CheckIfPatient, AllMedicalRecords)
Router.get("/medical-record/:id",CheckIfPatient, MedicalRecordWithId)
Router.post("/request-for-prescription/:doctor_id",CheckIfPatient, RequestForPrescription)
Router.get("/all-request-for-prescription",CheckIfPatient, AllRequestForPrescription)
Router.post("/cancel-prescription-request/:id",CheckIfPatient,CancelPrescriptionReq)
Router.get("/prescriptions",CheckIfPatient,Prescriptions)
Router.post("/add-prescription-to-medical-records/:prescription_id",CheckIfPatient,AddPrescriptionToMedicalRecords)

export default Router;


// GET /api/patients/:id – View basic public info of a patient.

// GET /api/patients/profile – Get your own complete, private profile.

// PUT /api/patients/profile – Update your own profile details.

// GET /api/patients/medical-history – See your own medical records and prescriptions.

// POST /api/patients/grant-access – Grant a doctor temporary access to your data.

// GET /api/patients/doctors – List the doctors you have granted access to.

// DELETE /api/patients/revoke-access/:doctor_id – Revoke a doctor's access to your 