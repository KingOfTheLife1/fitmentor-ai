import { buildWorkoutPrompt } from "./prompts.js";
import { openai } from "../services/openai.js";

export interface GeneratedExercise {
  name: string;
  sets: number;
  reps: number;
  restSeconds: number;
  notes?: string;
}

export interface GeneratedWorkout {
  title: string;
  description: string;
  estimatedDuration: number;
  difficultyLevel: string;
  exercises: GeneratedExercise[];
  cooldownNotes?: string;
}

export const generateWorkout = async (context: unknown): Promise<GeneratedWorkout> => {
  if (!process.env.OPENAI_API_KEY) {
    return {
      title: "Adaptive Full Body Session",
      description: "Fallback plan generated locally while AI is unavailable.",
      estimatedDuration: 25,
      difficultyLevel: "moderate",
      exercises: [
        { name: "Bodyweight Squat", sets: 3, reps: 12, restSeconds: 60 },
        { name: "Push-up", sets: 3, reps: 10, restSeconds: 60 },
        { name: "Plank", sets: 3, reps: 1, restSeconds: 45, notes: "Hold for 30-45s" }
      ],
      cooldownNotes: "Slow breathing and light stretching for 5 minutes."
    };
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: buildWorkoutPrompt(context) }],
    temperature: 0.6
  });

  const raw = response.choices[0]?.message?.content || "{}";
  return JSON.parse(raw) as GeneratedWorkout;
};
