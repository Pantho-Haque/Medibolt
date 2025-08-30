import express from "express";
import cors from "cors";


import route from "./routes/routes.js";


const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(express.json());
const corsOptions = {
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['set-cookie']
};

app.use(cors(corsOptions));

app.use(route);
// app.use(globalErrorHandler);

export default app;
