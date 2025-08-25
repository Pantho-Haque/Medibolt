import requestDriver from "../helpers/requestDriver.js";
import { Blockchain } from "../Services/blockchain.js";
import { Block } from "../Services/block.js";

const blockchain = new Blockchain();

export async function initializeBlockchain() {
  try {
    console.log("Initializing blockchain...");
    
    // First check if we have any blocks in the database
    const checkDatabaseForChain = await requestDriver({
      base: "database",
      route: "/read/blockchain",
      method: "GET"
    });

    
    // If we have blocks in the database, load them into our blockchain
    if (checkDatabaseForChain.success && checkDatabaseForChain.data && checkDatabaseForChain.data.data.length > 0) {
      console.log(`Found ${checkDatabaseForChain.data.data.length} blocks in database`);
      try {
        // Parse the data field which is stored as a JSON string
        blockchain.chain = checkDatabaseForChain.data.data.map(block => {
          return {
            ...block,
            data: JSON.parse(block.data || '[]')
          };
        });
        console.log("Blockchain loaded from database successfully");
      } catch (error) {
        console.error("Failed to load blockchain from database:", error);
        throw error; // Re-throw to be caught by the caller
      }
    } else {
      console.log("No existing blockchain found in database, checking for genesis block");
      
      // Check specifically for the genesis block by its ID
      const genesisCheck = await requestDriver({
        base: "database",
        route: "/read/blockchain",
        method: "GET",
        params: {
          id_exact: "00000000-0000-0000-0000-000000000000"
        }
      });
      
      // If genesis block doesn't exist, create it
    //   if (!genesisCheck.success || !genesisCheck.data || genesisCheck.data.data.length === 0) {
    //     console.log("Creating genesis block");
        try {
          let gen = Block.genesis();
          const response = await requestDriver({
            base: "database",
            route: "/write/blockchain",
            method: "POST",
            data: {
              id: gen.id,
              timestamp: new Date(gen.timestamp).toISOString(),
              prev_hash: gen.prev_hash,
              current_hash: gen.current_hash,
              data: JSON.stringify(gen.data),
              nonce: gen.nonce,
              difficulty: gen.difficulty,
              mining_time: gen.mining_time
            }
          });
          
          if (!response.success) {
            console.error("Failed to write genesis block:", response);
            throw new Error(`Failed to write genesis block: ${JSON.stringify(response)}`);
          }
          
          console.log("Genesis block created successfully");
          
          // Add the genesis block to our chain
          blockchain.chain = [gen];
        } catch (error) {
          // If we get a 409 conflict, it means the genesis block already exists
          if (error.response && error.response.status === 409) {
            console.log("Genesis block already exists (409 conflict)");
          } else {
            console.error("Failed to create genesis block:", error);
            throw error; // Re-throw to be caught by the caller
          }
        }
    //   } else {
    //     console.log("Genesis block exists in database but wasn't returned in the main query");
    //     // Load the genesis block into our chain
    //     try {
    //       const genesisBlock = genesisCheck.data.data[0];
    //       blockchain.chain = [{
    //         ...genesisBlock,
    //         data: JSON.parse(genesisBlock.data || '[]')
    //       }];
    //     } catch (error) {
    //       console.error("Failed to parse genesis block:", error);
    //       throw error;
    //     }
    //   }
    }
    
    console.log("Blockchain initialization complete");
    return blockchain;
  } catch (error) {
    console.error("Failed to initialize blockchain:", error);
    throw error;
  }
}

/**
 * Express middleware to attach blockchain to requests
 */
export function blockchainMiddleware(req, res, next) {
  req.blockchain = blockchain;
  next();
}

// Export the blockchain instance for direct access
export { blockchain };