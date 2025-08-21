import crypto from "crypto";
import ellip from "elliptic";

const elc = new ellip.ec("secp256k1");

export function generateSeedBuffer(email, password,storedSalt=null) {
  const salt = storedSalt ?? crypto.randomBytes(32);
  return {
    seedBuffer: crypto.pbkdf2Sync(email + password, salt, 100000, 32, "sha256"),
    salt,
  };
}

export function generateKeyPairFromSeed(seedBuffer) {
  const keyHex = seedBuffer.toString("hex");
  return elc.keyFromPrivate(keyHex);
}
