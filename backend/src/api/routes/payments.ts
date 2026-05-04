import { Router } from "express";

export const paymentRoutes = Router();

paymentRoutes.post("/telegram-stars/webhook", async (_req, res) => {
  res.json({ received: true });
});
