import { Router } from "express";
import { generateWorkout } from "../../ai/workout-generator.js";

export const workoutRoutes = Router();

workoutRoutes.post("/generate", async (req, res) => {
  const workout = await generateWorkout(req.body || {});
  res.json(workout);
});
