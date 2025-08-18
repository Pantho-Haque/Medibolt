import express from "express";
import cors from "cors";


import route from "./routes/routes.js";


const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

app.use(route);
// app.use(globalErrorHandler);

export default app;
