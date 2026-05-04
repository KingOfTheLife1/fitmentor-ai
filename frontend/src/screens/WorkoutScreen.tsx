import { useEffect, useState } from "react";
import { api } from "../services/api";

type Exercise = { name: string; sets: number; reps: number; restSeconds: number };
type Workout = { title: string; description: string; estimatedDuration: number; exercises: Exercise[] };

export const WorkoutScreen = () => {
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .generateWorkout({ source: "mini-app" })
      .then((data) => {
        const safeWorkout: Workout = {
          title: typeof data?.title === "string" ? data.title : "Adaptive Workout",
          description: typeof data?.description === "string" ? data.description : "Generated based on your current context.",
          estimatedDuration: typeof data?.estimatedDuration === "number" ? data.estimatedDuration : 25,
          exercises: Array.isArray(data?.exercises) ? data.exercises : []
        };
        if (safeWorkout.exercises.length === 0) {
          safeWorkout.exercises = [
            { name: "Bodyweight Squat", sets: 3, reps: 12, restSeconds: 60 },
            { name: "Push-up", sets: 3, reps: 10, restSeconds: 60 },
            { name: "Plank", sets: 3, reps: 1, restSeconds: 45 }
          ];
        }
        setWorkout(safeWorkout);
      })
      .catch((e: Error) => {
        setError(e.message || "Workout service is unavailable");
        setWorkout({
          title: "Fallback Workout",
          description: "Could not load AI workout right now, so here is a quick session.",
          estimatedDuration: 20,
          exercises: [
            { name: "Bodyweight Squat", sets: 3, reps: 12, restSeconds: 60 },
            { name: "Push-up", sets: 3, reps: 10, restSeconds: 60 },
            { name: "Plank", sets: 3, reps: 1, restSeconds: 45 }
          ]
        });
      });
  }, []);

  if (!workout) return <div className="card">Generating workout...</div>;

  return (
    <div className="card">
      <h2>{workout.title}</h2>
      {error ? <p style={{ color: "#f59e0b" }}>Note: {error}</p> : null}
      <p>{workout.description}</p>
      <ol>
        {workout.exercises.map((e, i) => (
          <li key={`${e.name}-${i}`}>{e.name} - {e.sets}x{e.reps}</li>
        ))}
      </ol>
    </div>
  );
};
