import hexToBinary from "hex-to-binary";
import {  deterministicComplexHash } from "./crypto-hash.js";
import { v4 as uuidv4 } from 'uuid';


const MINE_RATE = 1000;
const INITIAL_DIFFICULTY = 2;
const GENESIS_DATA = Object.freeze({
  id: "00000000-0000-0000-0000-000000000000",
  timestamp: "1970-01-01T00:00:00.001Z",
  prev_hash: "0000000000000000000000000000000000000000000000000000000000000000",
  current_hash: "0000000000000000000000000000000000000000000000000000000000000000",
  difficulty: INITIAL_DIFFICULTY,
  nonce: 0,
  data: [],
  mining_time:0,
});



export class Block {
  id;
  timestamp;
  prev_hash;
  current_hash;
  data;
  nonce;
  difficulty;
  mining_time;

  constructor(newData) {
    const { id,timestamp, prev_hash, current_hash, data, nonce, difficulty ,mining_time} = newData;
    this.id=id;
    this.timestamp = timestamp;
    this.prev_hash = prev_hash;
    this.current_hash=current_hash;
    this.data = data;
    this.nonce = nonce;
    this.difficulty = difficulty;
    this.mining_time=mining_time;
  }

  static genesis() {
    return new this(GENESIS_DATA);
  }


  static async mineBlock({ prevBlock, data }) {
    let current_hash, timestamp;
    let nonce = 0;
    const prev_hash = prevBlock.current_hash;
    let { difficulty } = prevBlock;

    const miningStartTime = Date.now();
    
    do {
      nonce++;
      timestamp = Date.now();
      difficulty = Block.adjustDifficulty({
        originalBlock: prevBlock,
        timestamp,
      });
      current_hash = await deterministicComplexHash(timestamp, prev_hash, data, nonce, difficulty);
    } while (
      hexToBinary(current_hash).substring(0, difficulty) !== "0".repeat(difficulty)
    );

    return new Block({
      id: uuidv4(),
      timestamp,
      prev_hash,
      data,
      current_hash,
      nonce,
      difficulty,
      mining_time:timestamp - miningStartTime,
    });
  }

  static adjustDifficulty({ originalBlock, timestamp }) {
    const { difficulty } = originalBlock;

    if (difficulty < 1) return 1;

    const timeDifference = timestamp - originalBlock.timestamp;

    if (timeDifference > MINE_RATE) return difficulty - 1;
    return difficulty + 1;
  }
}
 
