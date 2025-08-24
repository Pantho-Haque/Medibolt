import {Block} from  "./block.js";
import {deterministicComplexHash} from "./crypto-hash.js";

export class Blockchain {
  chain;

  constructor() {
    this.chain = [Block.genesis()];
  }

  async addBlock({ data }) {
    const newBlock = await Block.mineBlock({
      prevBlock: this.chain[this.chain.length - 1],
      data,
    });
    this.chain.push(newBlock);
  }

  // to select the longest chain amonng created chains by miners
  replaceChain(chain) {
    if (JSON.stringify(chain) === JSON.stringify(this.chain)) return;

    if (chain.length <= this.chain.length) {
      console.error("The incomming chain is not longer");
      return;
    }
    if (!Blockchain.isValidchain(chain)) {
      console.error("The incomming chain is not valid");
      return;
    }
    this.chain = chain;
  }
 
  static async isValidchain(chain) {
    if (JSON.stringify(chain[0]) !== JSON.stringify(Block.genesis())) {
      //console.log(`chain 0 : ${chain[0]} \t genesis Block: ${Block.genesis()}`)
      return false;
    }

    for (let i = 1; i < chain.length; i++) {
      // checking prev hash
      const { timestamp, prevHash, hash, data, nonce, difficulty } = chain[i];
      const lastBlockDifficulty = chain[i - 1].difficulty;
      const lastBlockHash = chain[i - 1].hash;

      if (prevHash !== lastBlockHash) {
        //console.log(`prevHash: ${prevHash} \t lastBlockHash: ${lastBlockHash}`)
        return false;
      }

      // checking validhash
      const validHash = await deterministicComplexHash(
        timestamp, prevHash, data, nonce, difficulty
      );
      
      if (hash !== validHash) {
        console.log(`hash: ${hash} \t validHash: ${validHash}`);
        return false;
      }
      if (Math.abs(lastBlockDifficulty - difficulty) > 1) {
        console.log(`lastBlockDifficulty: ${lastBlockDifficulty} \t difficulity: ${difficulty}`)
        return false;
      }
    }

    return true;
  }
} 
