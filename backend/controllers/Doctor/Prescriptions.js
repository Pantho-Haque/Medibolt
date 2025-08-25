import requestDriver from "../../helpers/requestDriver.js";
import { getSharedSecretForDoctor } from "../../services/SharedSecreteGeneration.js";
import { SymDecryptData } from "../../services/SymmetricEncDec.js";
import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";

export async function Prescriptions(req,res){
    try {
        let doctorInfo = req.session.userInfo;

        const prescriptionsForThisDoctorResponse = await requestDriver({
            base:"database",
            route:"/read/prescriptions",
            method:"GET",
            params:{
                doctor_id_exact:doctorInfo.id
            }
        });

        if(!prescriptionsForThisDoctorResponse.success){
            return ResposeNotSuccessError(res,prescriptionsForThisDoctorResponse);
        }

        // Process prescriptions one by one with proper async handling
        const prescriptionsPromises = prescriptionsForThisDoctorResponse.data.data.map(async (prescription) => {
            try {
                const secret = await getSharedSecretForDoctor(prescription.id, req.session.privateKey);
                
                if (secret && secret !== "No shared secret found" && !(secret instanceof Error)) {
                    // Decrypt the prescription data with the retrieved secret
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
        
        // Wait for all promises to resolve
        const prescriptionsForThisDoctor = await Promise.all(prescriptionsPromises);

        return res.status(200).json({
            status: "success",
            message: "Prescriptions fetched successfully",
            data: prescriptionsForThisDoctor
        });
    } catch (error) {
        console.error("Error in Prescriptions controller:", error);
        return ResposeNotSuccessError(res, error);
    }
}