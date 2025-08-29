import requestDriver from "../../helpers/requestDriver.js";
import { ResposeNotSuccessError,UnauthorizedError } from "../../utils/ErrorResponse.js";
import { generateSharedSecret, storeSharedSecret } from "../../services/SharedSecreteGeneration.js";
import { GetEntityById } from "../../helpers/GetEntityById.js";
import { SymEncryptData } from "../../services/SymmetricEncDec.js";
import { AddToBlockchain } from "../../helpers/AddToBlockchain.js";

export async function Prescribe(req,res){
    try {
        let doctorInfo = req.session.userInfo;
        let req_prescriptionId = req.params.req_prescription_id;
        if (!req.file || !req.file.ipfsLink) {
            return res.status(400).json({
                status: "error",
                message: "No file uploaded or IPFS processing failed"
            });
        }

        const { originalname:file_name, mimetype:file_type, size:file_size, ipfsLink:file_link } = req.file;

        
        const reqPrescriptionInfo = await GetEntityById("request_prescription",req_prescriptionId);
        const patientInfo = await GetEntityById("patients",reqPrescriptionInfo.patient_id);
        const hospitalInfo = await GetEntityById("hospitals",reqPrescriptionInfo.hospital_id);


        if(reqPrescriptionInfo.doctor_id != doctorInfo.id){
            return UnauthorizedError(res);
        }

        if(reqPrescriptionInfo.status != "pending"){
            return ResposeNotSuccessError(res,{
                message:"Prescription is not pending"
            },400);
        }

        const shareSecrete= await generateSharedSecret();

        const payload = {
            patient_id: patientInfo.id,
            doctor_id: doctorInfo.id,
            hospital_id: hospitalInfo.id,
            pres_req_id: req_prescriptionId,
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
                route:`/write/prescriptions`,
                method:"POST",
                data:SymEncryptData(payload,"prescriptions",shareSecrete)
            }
        );
    
        if (!response.success) {
            return ResposeNotSuccessError(res, response);
        }

        await AddToBlockchain({
            initiator_id:doctorInfo.id,
            initiator_type:doctorInfo.type,
            action:"create",
            action_on:"prescriptions",
        },res);

        const updatePrescriptionResponse = await requestDriver(
            {
                base:"database",
                route:`/update/request_prescription`,
                method:"PUT",
                data:{
                    where:{
                        id_exact:req_prescriptionId
                    },
                    data:{
                        status:"approved"
                    }
                }
            }
        );
        await AddToBlockchain({
            initiator_id:doctorInfo.id,
            initiator_type:doctorInfo.type,
            action:"update",
            action_on:"request_prescription",
        },res);



        if (!updatePrescriptionResponse.success) {
            return ResposeNotSuccessError(res, updatePrescriptionResponse);
        }

        const storeSharedSecretResponse = await storeSharedSecret(response.data.data.id,shareSecrete,patientInfo.public_key,doctorInfo.public_key,hospitalInfo.public_key);

        if (!storeSharedSecretResponse.success) {
            return ResposeNotSuccessError(res, storeSharedSecretResponse);
        }
        await AddToBlockchain({
            initiator_id:doctorInfo.id,
            initiator_type:doctorInfo.type,
            action:"create",
            action_on:"secrets",
        },res);

        return res.status(200).json({
            status: "success",
            message: "Prescription added successfully",
            data: response.data.data
        });

        
        
    } catch (error) {
        return ResposeNotSuccessError(res,error);
    }
}
