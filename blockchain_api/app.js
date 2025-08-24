import express, { json } from "express";
import cors from "cors";
import { AddNewBlock } from "./controllers/AddNewBlock.js";
import { GetAllBlocks } from "./controllers/GetAllBlocks.js";
import { Blockchain } from "./Services/blockchain.js";
import requestDriver from "./helpers/requestDriver.js";
import { Block } from "./Services/block.js";

const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(json());
app.use(cors({ origin: true, credentials: true }));

// Global blockchain instance
let blockchain = new Blockchain();

// Middleware to attach blockchain to requests
app.use((req, res, next) => {
  req.blockchain = blockchain;
  next();
});

app.post('/add-block', AddNewBlock);
app.get('/all-blocks', GetAllBlocks);

app.all("*", (req, res, next) => {
  return res.status(404).json({
    status: "Not Found",
    message: `this route ${req.originalUrl} doesn't exist on server`,
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: err?.message
  });
});

const PORT = 5000;

// Initialize blockchain before starting the server
async function initializeBlockchain() {
  try {
    console.log("Initializing blockchain...");
    
    const checkDatabaseForChain = await requestDriver({
      base: "database",
      route: "/read/blockchain",
      method: "GET"
    });
    console.log(checkDatabaseForChain.data);
    if (checkDatabaseForChain.success && checkDatabaseForChain.data && checkDatabaseForChain.data.data.length > 0) {
      console.log(`Found ${checkDatabaseForChain.data.data.length} blocks in database`);
      try {
        blockchain.chain = checkDatabaseForChain.data.data.map(block => {
          return {
            ...block,
            data: JSON.parse(block.data || '[]')
          };
        });
        console.log("Blockchain loaded from database successfully");
      } catch (error) {
        console.error("Failed to load blockchain from database:", error.message);
      }
    } else {
      console.log("No existing blockchain found in database, checking for genesis block");
      
      // Check if genesis block exists
      const genesisCheck = await requestDriver({
        base: "database",
        route: "/read/blockchain",
        method: "GET",
        params: {
          id_exact: "00000000-0000-0000-0000-000000000000"
        }
      });
      
      if (!genesisCheck.success || !genesisCheck.data || genesisCheck.data.length === 0) {
        console.log("Creating genesis block");
        try {
          let gen = Block.genesis();
          await requestDriver({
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
          console.log("Genesis block created successfully");
        } catch (error) {
          // If we get a 409 conflict, it means the genesis block already exists
          if (error.message && error.message.includes("409")) {
            console.log("Genesis block already exists");
          } else {
            console.error("Failed to create genesis block:", error.message);
          }
        }
      } else {
        console.log("Genesis block already exists in database");
      }
    }
    
    console.log("Blockchain initialization complete");
    
    // Start the server after blockchain is initialized
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize blockchain:", error);
    process.exit(1); // Exit if blockchain initialization fails
  }
}

// Start initialization process
initializeBlockchain();
