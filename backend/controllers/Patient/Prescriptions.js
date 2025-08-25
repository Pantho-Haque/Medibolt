import requestDriver from "../../helpers/requestDriver.js";
import { getSharedSecretForPatient } from "../../services/SharedSecreteGeneration.js";
import { SymDecryptData } from "../../services/SymmetricEncDec.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";

export async function Prescriptions(req,res){
    try {
        let patientInfo = req.session.userInfo;

        const prescriptionsForThisPatientResponse = await requestDriver({
            base:"database",
            route:"/read/prescriptions",
            method:"GET",
            params:{
                patient_id_exact:patientInfo.id
            }
        });

        if(!prescriptionsForThisPatientResponse.success){
            return ResposeNotSuccessError(res,prescriptionsForThisPatientResponse);
        }

        
        const prescriptionsPromises = prescriptionsForThisPatientResponse.data.data.map(async (prescription) => {
            try {
                const secret = await getSharedSecretForPatient(prescription.id, req.session.privateKey);
                
                if (secret && secret !== "No shared secret found" && !(secret instanceof Error)) {
                    
                    return SymDecryptData(prescription, "prescriptions", secret);
                } else {
                    console.error(`Failed to get shared secret for prescription ${prescription.id}:`, secret);
                    prescription.decryption_failed = true;
                    return prescription;
                }
            } catch (error) {
                console.error(`Error decrypting prescription ${prescription.id}:`, error);
                prescription.decryption_failed = true;
                return prescription;
            }
        });
        
        
        const prescriptionsForThisPatient = await Promise.all(prescriptionsPromises);

        return res.status(200).json({
            status: "success",
            message: "Prescriptions fetched successfully",
            data: prescriptionsForThisPatient
        });
    } catch (error) {
        console.error("Error in Prescriptions controller:", error);
        return ResposeNotSuccessError(res, error);
    }
}