import { ResposeNotSuccessError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";
import { encryptData } from "../../services/EncDec.js";
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";

export async function AddMedicalRecord(req, res) {
    try {
        let patientInfo = req.session.userInfo;
        

        if (!req.file || !req.file.ipfsLink) {
            return res.status(400).json({
                status: "error",
                message: "No file uploaded or IPFS processing failed"
            });
        }

        const { originalname:file_name, mimetype:file_type, size:file_size, ipfsLink:file_link } = req.file;

        const payload = {
            patient_id: patientInfo.id,
            file_name,
            file_type,
            file_size,
            file_link,
            title:req.body.title,
            issue_date:req.body.issue_date,
            record_type:req.body.record_type,
            description:req.body.description,
        }
        const response = await requestDriver(
            {
                base:"database",
                route:`/write/medical_records`,
                method:"POST",
                data:encryptData(payload,"medical_records",req.session.publicKey)
            }
        );

        
        if (!response.success) {
            return ResposeNotSuccessError(res, response);
        }
        await AddToBlockchain({
            initiator_id:patientInfo.id,
            initiator_type:patientInfo.type,
            action:"create",
            action_on:"medical_records",
        },res);

        return res.status(200).json({
            status: "success",
            message: "Medical record added successfully",
            data: response.data.data
        });
    } catch (error) {
        console.error("Error in AddMedicalRecord:", error);
        return ResposeNotSuccessError(res, error);
    }
}