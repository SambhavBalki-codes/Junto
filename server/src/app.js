import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import healthRoutes from "./routes/healthRoutes.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json());
  app.use(healthRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}