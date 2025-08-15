import express, { json } from "express";
import cors from "cors";

const app = express();
// { credentials: true, origin: "http://192.168.100.117" }
app.use(json());
app.use(cors({ origin: true, credentials: true }));

app.get("/read", (req, res) => {
  res.send("hello from database");
});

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
