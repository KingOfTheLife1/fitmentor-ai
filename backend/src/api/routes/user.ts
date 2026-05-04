import { Router } from "express";
import { pg } from "../../database/connection.js";

export const userRoutes = Router();

userRoutes.get("/me/:telegramId", async (req, res) => {
  const { telegramId } = req.params;
  const { rows } = await pg.query("SELECT * FROM users WHERE telegram_id = $1 LIMIT 1", [telegramId]);
  res.json(rows[0] || null);
});
