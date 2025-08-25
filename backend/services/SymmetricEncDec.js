import crypto from "crypto";
import { SECRETE_FIELDS } from "../constants/DatabaseSecretes.js";

// Symmetric encryption using AES-256-GCM
export function SYMMETRIC_ENCRYPT(text, key) {
  try {
    const hash = crypto.createHash('sha256').update(key).digest();
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-gcm', hash, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');
    
    return iv.toString('hex') + ':' + authTag + ':' + encrypted;
  } catch (error) {
    console.error('Symmetric encryption error:', error);
    return null;
  }
}

export function SYMMETRIC_DECRYPT(encryptedData, key) {
  try {
    const hash = crypto.createHash('sha256').update(key).digest();
    const parts = encryptedData.split(':');
    if (parts.length !== 3) {
      throw new Error('Invalid encrypted data format');
    }
    
    const iv = Buffer.from(parts[0], 'hex');
    const authTag = Buffer.from(parts[1], 'hex');
    const encryptedText = parts[2];
    
    const decipher = crypto.createDecipheriv('aes-256-gcm', hash, iv);
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    console.error('Symmetric decryption error:', error);
    return null;
  }
}

export function SymEncryptData(data, tableName, key) {
  if(!data) return data;
  
  const fields = SECRETE_FIELDS[tableName];
  if(!fields) return data;

  if(Array.isArray(data)){
    return data.map(item => SymEncryptData(item, tableName, key));
  }
  
  if(typeof data === 'object' && data !== null){
    const encryptedData = { ...data };
    fields.forEach(field => {
      if (field in data) {
         if(data[field]) encryptedData[field] = SYMMETRIC_ENCRYPT(String(data[field]), key);
      }
    });
    return encryptedData;
  }
    
}

export function SymDecryptData(data, tableName, key) {
  if(!data) return data;
  
  const fields = SECRETE_FIELDS[tableName];
  if(!fields) return data;

  if(Array.isArray(data)){
    return data.map(item => SymDecryptData(item, tableName, key));
  }

  if(typeof data === 'object' && data !== null){
    const decryptedData = { ...data };
    fields.forEach(field => {
      if (field in data) {
        if(data[field]) decryptedData[field] = SYMMETRIC_DECRYPT(data[field], key);
      }
    });
    return decryptedData;
  }
}