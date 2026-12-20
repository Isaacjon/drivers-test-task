import express from "express";
import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { cleanDrivers, type RawDriver } from "./clean.js";
import { ORDERS, queryDrivers, SORT_FIELDS, STATUSES } from "./drivers.js";

const file = new URL("../data/drivers.json", import.meta.url);
const raw: RawDriver[] = JSON.parse(readFileSync(file, "utf8"));
const drivers = cleanDrivers(raw);

const app = express();

// Artificial latency, so the client has a real loading state to handle.
app.use("/api", async (_req, _res, next) => {
  await sleep(800);
  next();
});

function readParam(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function isOneOf<T extends string>(allowed: readonly T[], value: string): value is T {
  return (allowed as readonly string[]).includes(value);
}

app.get("/api/drivers", (req, res) => {
  const search = readParam(req.query.search);
  const status = readParam(req.query.status);
  const sort = readParam(req.query.sort);
  const order = readParam(req.query.order);

  if (status !== undefined && !isOneOf(STATUSES, status)) {
    res.status(400).json({ error: `status must be one of: ${STATUSES.join(", ")}` });
    return;
  }
  if (sort !== undefined && !isOneOf(SORT_FIELDS, sort)) {
    res.status(400).json({ error: `sort must be one of: ${SORT_FIELDS.join(", ")}` });
    return;
  }
  if (order !== undefined && !isOneOf(ORDERS, order)) {
    res.status(400).json({ error: `order must be one of: ${ORDERS.join(", ")}` });
    return;
  }

  res.json(queryDrivers(drivers, { search, status, sort, order }));
});

app.get("/api/drivers/:id", (req, res) => {
  const driver = drivers.find((d) => d.id === req.params.id);
  if (!driver) {
    res.status(404).json({ error: "Driver not found" });
    return;
  }
  res.json(driver);
});

const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
