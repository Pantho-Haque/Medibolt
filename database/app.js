import express, { json } from "express";
import cors from "cors";
import readTable from "./controllers/readTable.js";
import writeTable from "./controllers/writeTable.js";
import { checkHeader } from "./middleware.js";
import updateTable from "./controllers/updateTable.js";
import deleteTable from "./controllers/deleteTable.js";

const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(json());
app.use(cors({ origin: true, credentials: true }));

app.get("/read", (req, res) => {
  res.send("hello from database");
});

// /read/users?role=admin&name=john
app.get("/read/:table",checkHeader,readTable);
app.post("/write/:table",checkHeader,writeTable);
app.put("/update/:table",checkHeader,updateTable);
app.delete("/delete/:table",checkHeader,deleteTable);

app.all("*", (req, res, next) => {
  return res.status(404).json({
    status: "Not Found",
    message: `this route ${req.originalUrl} doesn't exist on server`,
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`listening in port ${PORT}`);
});
