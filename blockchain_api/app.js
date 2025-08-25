import express, { json } from "express";
import cors from "cors";
import { AddNewBlock } from "./controllers/AddNewBlock.js";
import { GetAllBlocks } from "./controllers/GetAllBlocks.js";
import { initializeBlockchain, blockchainMiddleware } from "./middleware/blockchainInitializer.js";

const app = express();
app.use(json());
app.use(cors({ origin: true, credentials: true }));

app.use(blockchainMiddleware);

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


async function startApp() {
  try {
    await initializeBlockchain();
    
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start application:", error);
    process.exit(1);
  }
}

// Start the application
startApp();
