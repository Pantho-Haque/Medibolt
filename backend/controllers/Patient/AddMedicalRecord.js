import { ResposeNotSuccessError, UnauthorizedError } from "../../utils/ErrorResponse.js";
import requestDriver from "../../helpers/requestDriver.js";

export async function AddMedicalRecord(req, res) {
    try {
        let userType = req.session.type;
        let userId = req.session.userInfo.id;
        
        if(userType != "patient"){
            return UnauthorizedError(res);
        }

        if (!req.file || !req.file.ipfsLink) {
            return res.status(400).json({
                status: "error",
                message: "No file uploaded or IPFS processing failed"
            });
        }

        const { originalname:file_name, mimetype:file_type, size:file_size, ipfsLink:file_link } = req.file;

        const response = await requestDriver(
            {
                base:"database",
                route:`/write/medical_records`,
                method:"POST",
                data:{
                    patient_id: userId,
                    file_name,
                    file_type,
                    file_size,
                    file_link,
                    record_type:req.body.record_type,
                    description:req.body.description,
                }
            }
        );

        if (!response.success) {
            return ResposeNotSuccessError(res, response);
        }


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