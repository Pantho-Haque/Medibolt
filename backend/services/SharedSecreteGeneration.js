import crypto from "crypto";
import ellip from "elliptic";
import requestDriver from "../helpers/requestDriver.js";
import { ENCRYPT,DECRYPT } from "./EncDec.js";
      
const ec = new ellip.ec("secp256k1");

export async function generateSharedSecret(){
  return crypto.randomBytes(32).toString('hex');
}

export async function storeSharedSecret(doc_id,secrete,patientPublicKey, doctorPublicKey, hospitalPublicKey) {
  try {
    
    
    const patientEncryptedSecret = ENCRYPT(secrete, patientPublicKey);
    const doctorEncryptedSecret = ENCRYPT(secrete, doctorPublicKey);
    const hospitalEncryptedSecret = ENCRYPT(secrete, hospitalPublicKey);
    const response = await requestDriver({
      base: "database",
      route: "/write/secrets",
      method: "POST",
      data: {
        id: doc_id,
        patient_secret: patientEncryptedSecret,
        doctor_secret: doctorEncryptedSecret,
        hospital_secret: hospitalEncryptedSecret,
      }
    });
    
    return response;
  } catch (error) {
    console.error("Error generating shared secret:", error);
    return error;
    };
}

export async function getSharedSecretForDoctor(doc_id,doctorPrivateKey) {
  try {
    const response = await requestDriver({
      base: "database",
      route: "/read/secrets",
      method: "GET",
      params: {
        id_exact: doc_id,
      }
    });
    
    if (response.success && response.data.data.length > 0) {
      const secret = response.data.data[0];
      
      
      // Decrypt the doctor's copy of the shared secret
      const sharedSecretKey = DECRYPT(secret.doctor_secret, doctorPrivateKey);
      
      return sharedSecretKey;
    }
    
    return "No shared secret found";
  } catch (error) {
    console.error("Error retrieving shared secret:", error);
    return error;
  }
}

export async function getSharedSecretForPatient(doc_id, patientPrivateKey) {
  try {
    const response = await requestDriver({
      base: "database",
      route: "/read/secrets",
      method: "GET",
      params: {
        id_exact: doc_id,
      }
    });
    
    if (response.success && response.data.data.length > 0) {
      const secret = response.data.data[0];
      
      const sharedSecretKey = DECRYPT(secret.patient_secret, patientPrivateKey);
      
      return sharedSecretKey;
    }
    
    return "No shared secret found";
  } catch (error) {
    console.error("Error retrieving shared secret:", error);
    return error;
  }
}

export async function getSharedSecretForHospital(doc_id, hospitalPrivateKey) {
  try {
    const response = await requestDriver({
      base: "database",
      route: "/read/secrets",
      method: "GET",
      params: {
        id_exact: doc_id,
      }
    });
    
    if (response.success && response.data.data.length > 0) {
      const secret = response.data.data[0];
      
      const sharedSecretKey = DECRYPT(secret.hospital_secret, hospitalPrivateKey);
      
      return sharedSecretKey;
    }
    
    return "No shared secret found";
  } catch (error) {
    console.error("Error retrieving shared secret:", error);
    return error;
  }
}
