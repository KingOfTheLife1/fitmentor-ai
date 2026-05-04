import crypto from "node:crypto";
import { RequestHandler } from "express";

const verifyTelegramInitData = (initData: string): boolean => {
  const token = process.env.BOT_TOKEN;
  if (!token || !initData) return false;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return false;
  params.delete("hash");
  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort((a, b) => a.localeCompare(b))
    .join("\n");
  const secretKey = crypto.createHmac("sha256", "WebAppData").update(token).digest();
  const computed = crypto.createHmac("sha256", secretKey).update(dataCheckString).digest("hex");
  return computed === hash;
};

export const webAppAuth: RequestHandler = (req, res, next) => {
  const initData = String(req.headers["x-telegram-init-data"] || "");
  if (!verifyTelegramInitData(initData)) {
    res.status(401).json({ error: "Invalid Telegram init data" });
    return;
  }
  next();
};
