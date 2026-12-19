import express from "express";
import { drivers } from "./drivers.js";

const app = express();

app.get("/api/drivers", (_req, res) => {
  res.json(drivers);
});

const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
