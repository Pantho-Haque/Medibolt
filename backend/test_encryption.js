import { ENCRYPT, DECRYPT } from './services/EncDec.js';

const publicKey = "046fbce7d18cebd8183f73701176932ecbcdeb269a961cc10e31549f796ee3237cfd564e0b6e769ec3f20fa073bef3e08a57d387e78bb8e6e825a570393aa0f02c";
const privateKey = "e79efefd5ca6be5abd54416905c8afc41857ef73f563886db99f24c8243a1309";
const originalText = "This is a test message that needs to be encrypted";

console.log("Original text:", originalText);


const encryptedString = ENCRYPT(originalText, publicKey);
console.log("\nEncrypted string (to store in database):");
console.log(encryptedString);


const decryptedText = DECRYPT(encryptedString, privateKey);
console.log("\nDecrypted text:");
console.log(decryptedText);

console.log("\nVerification (should be true):", originalText === decryptedText);