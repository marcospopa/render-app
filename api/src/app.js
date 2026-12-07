import express from "express";
import cors from "cors";
import { config } from "./config.js";
import health from "./routes/health.js";
import items from "./routes/items.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.corsOrigin.split(",") }));
  app.use(express.json());

  app.use("/health", health);
  app.use("/api/items", items);

  // 404 y errores con formato JSON consistente
  app.use((req, res) => res.status(404).json({ error: "No encontrado" }));
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Error interno" });
  });

  return app;
}
