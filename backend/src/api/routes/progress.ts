import { Router } from "express";
import { z } from "zod";
import { pg } from "../../database/connection.js";

const progressSchema = z.object({
  userId: z.number(),
  workoutId: z.number().optional(),
  exerciseId: z.number().optional(),
  setsCompleted: z.number().optional(),
  repsCompleted: z.number().optional(),
  notes: z.string().optional()
});

export const progressRoutes = Router();

progressRoutes.post("/log", async (req, res) => {
  const parsed = progressSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const p = parsed.data;
  await pg.query(
    `INSERT INTO progress_logs (user_id, workout_id, exercise_id, sets_completed, reps_completed, notes)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [p.userId, p.workoutId || null, p.exerciseId || null, p.setsCompleted || null, p.repsCompleted || null, p.notes || null]
  );
  res.json({ ok: true });
});
