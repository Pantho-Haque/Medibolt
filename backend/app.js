const express = require("express");
const cors = require("cors");


const route = require("./routes/routes.js");


const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

app.use(route);
// app.use(globalErrorHandler);

module.exports = app;
