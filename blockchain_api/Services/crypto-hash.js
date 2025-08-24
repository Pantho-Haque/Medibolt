import crypto from "crypto";
import jsSha3 from "js-sha3";
import blakejs from "blakejs";
import { createWhirlpool } from "hash-wasm";



const { blake2bHex } = blakejs;
const { keccak256} = jsSha3;

// Hash functions
const sha256Hash = (input) =>
  crypto.createHash("sha256").update(input).digest("hex");

const sha512Hash = (input) =>
  crypto.createHash("sha512").update(input).digest("hex");

const sha3Hash = (input) => keccak256(input);

const blake2bHash = (input) => blake2bHex(input);

const whirlpoolHash = async (input) => {
  const hash = await createWhirlpool();
  hash.init();
  hash.update(input);
  return hash.digest("hex");
};

// Available hash algorithms
const hashAlgorithms = [
  { name: "sha256", hashFn: sha256Hash },
  { name: "sha512", hashFn: sha512Hash },
  { name: "blake2b", hashFn: blake2bHash },
  { name: "sha3", hashFn: sha3Hash },
  { name: "whirlpool", hashFn: whirlpoolHash }, // Async
];

// Deterministic shuffle function (seeded shuffle)
function deterministicShuffle(array, seed) {
  let result = array.slice();
  const seedHash = crypto.createHash("sha256").update(seed).digest();

  for (let i = result.length - 1; i > 0; i--) {
    const byte = seedHash[i % seedHash.length];
    const j = byte % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Main complex hashing function
export const deterministicComplexHash = async (
  ...inputs
) => {
  const combinedInput = inputs.sort().join("");

  // Use the input itself as seed
  const shuffledAlgorithms = deterministicShuffle(hashAlgorithms, combinedInput);

  let intermediateHash  = combinedInput;

  // Apply hashes in deterministic shuffled order
  for (const algo of shuffledAlgorithms) {
    if (algo.name === "whirlpool") {
      intermediateHash = await algo.hashFn(intermediateHash);
    } else {
      intermediateHash = await algo.hashFn(intermediateHash);
    }
  }

  return intermediateHash;
};
