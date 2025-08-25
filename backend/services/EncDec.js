import crypto from "crypto";
import ellip from "elliptic";
import { SECRETE_FIELDS } from "../constants/DatabaseSecretes.js";

const ec = new ellip.ec("secp256k1");

export function ENCRYPT(text, publicKey) {
  try {
    const textBuffer = Buffer.from(text);
    
    const ephemeralKeyPair = ec.genKeyPair();
    const ephemeralPublicKeyHex = ephemeralKeyPair.getPublic().encode('hex');
    
    const recipientPublicKey = ec.keyFromPublic(publicKey, 'hex');
    const sharedSecret = ephemeralKeyPair.derive(recipientPublicKey.getPublic());
    const encryptionKey = SharedSecretToKey(sharedSecret);
    
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
    let ciphertext = cipher.update(textBuffer);
    ciphertext = Buffer.concat([ciphertext, cipher.final()]);
    
    const encryptedData = {
      ephemeralPublicKey: ephemeralPublicKeyHex,
      iv: iv.toString('hex'),
      ciphertext: ciphertext.toString('hex')
    };
    
    return JSON.stringify(encryptedData);
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error(`Encryption failed: ${error.message}`);
  }
}

export function DECRYPT(encryptedString, privateKey) {
  try {
    const encryptedData = JSON.parse(encryptedString);
    const { ephemeralPublicKey, iv, ciphertext } = encryptedData;
    
    const ephemeralPublicKeyObj = ec.keyFromPublic(ephemeralPublicKey, 'hex');
    const recipientPrivateKey = ec.keyFromPrivate(privateKey, 'hex');
    
    const sharedSecret = recipientPrivateKey.derive(ephemeralPublicKeyObj.getPublic());    
    const decryptionKey = SharedSecretToKey(sharedSecret);
    
    const ivBuffer = Buffer.from(iv, 'hex');
    const ciphertextBuffer = Buffer.from(ciphertext, 'hex');
    
    const decipher = crypto.createDecipheriv('aes-256-cbc', decryptionKey, ivBuffer);
    let text = decipher.update(ciphertextBuffer);
    text = Buffer.concat([text, decipher.final()]);
    
    return text.toString();
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error(`Decryption failed: ${error.message}`);
  }
}

function SharedSecretToKey(sharedSecret){
  const sharedSecretBuffer = Buffer.from(sharedSecret.toString(16), 'hex');
    
  const hash = crypto.createHash('sha256');
  hash.update(sharedSecretBuffer);
  const decryptionKey = hash.digest();
  return decryptionKey;
}



export function encryptData(data,tableName, publicKey) {
  if(!data) return data;
  
  const fields = SECRETE_FIELDS[tableName];
  if(!fields) return data;

  if(Array.isArray(data)){
    return data.map(item => encryptData(item,tableName, publicKey));
  }
  
  if(typeof data === 'object' && data !== null){
    const encryptedData = { ...data };
    fields.forEach(field => {
      if (field in data) {
         if(data[field]) encryptedData[field] = ENCRYPT(String(data[field]), publicKey);
      }
    });
    return encryptedData;
  }
    
}

export function decryptData(data,tableName, privateKey) {
  if(!data) return data;
  
  const fields = SECRETE_FIELDS[tableName];
  if(!fields) return data;

  if(Array.isArray(data)){
    return data.map(item => decryptData(item,tableName, privateKey));
  }

  if(typeof data === 'object' && data !== null){
    const decryptedData = { ...data };
    fields.forEach(field => {
      if (field in data) {
        if(data[field]) decryptedData[field] = DECRYPT(data[field], privateKey);
      }
    });
    return decryptedData;
  }
    
}

/**
 * ECIES - Elliptic Curve Integrated Encryption Scheme 
 * Victor Shoup's "A Proposal for an ISO Standard for Public Key Encryption" Victor Shoup (2001)
 the temporary (ephemeral) key pair serves several critical purposes:

Technical Limitations
Size Restrictions: Elliptic curve cryptography (and public key cryptography in general) can only encrypt data up to a certain size - typically smaller than most messages you'd want to encrypt. Your public key can't directly encrypt arbitrary-length data.
Performance: Public key operations are computationally expensive (slow) compared to symmetric encryption like AES, especially for larger data.

 */