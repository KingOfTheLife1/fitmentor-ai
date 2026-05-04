import express from "express";
import helmet from "helmet";
import { corsMiddleware } from "./middleware/cors.js";
import { webAppAuth } from "./middleware/webAppAuth.js";
import { rateLimitMiddleware } from "../bot/middleware/rateLimit.js";
import { userRoutes } from "./routes/user.js";
import { workoutRoutes } from "./routes/workouts.js";
import { progressRoutes } from "./routes/progress.js";
import { paymentRoutes } from "./routes/payments.js";

export const createApiServer = () => {
  const app = express();
  app.use(helmet());
  app.use(corsMiddleware);
  app.use(express.json({ limit: "1mb" }));
  app.use(rateLimitMiddleware);
  app.get("/health", (_req, res) => res.json({ ok: true }));
  app.use("/api/user", webAppAuth, userRoutes);
  app.use("/api/workouts", webAppAuth, workoutRoutes);
  app.use("/api/progress", webAppAuth, progressRoutes);
  app.use("/api/payments", paymentRoutes);
  return app;
};
