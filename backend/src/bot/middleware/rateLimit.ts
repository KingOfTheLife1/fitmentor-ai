import { RequestHandler } from "express";

const bucket = new Map<string, { count: number; reset: number }>();

export const rateLimitMiddleware: RequestHandler = (req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  const entry = bucket.get(key) || { count: 0, reset: now + 60_000 };
  if (entry.reset < now) {
    entry.count = 0;
    entry.reset = now + 60_000;
  }
  entry.count += 1;
  bucket.set(key, entry);
  if (entry.count > 100) {
    res.status(429).json({ error: "Too many requests" });
    return;
  }
  next();
};
