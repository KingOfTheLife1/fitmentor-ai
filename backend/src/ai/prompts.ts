export const buildWorkoutPrompt = (context: unknown) => `
Generate a personalized workout in JSON only.
Context:
${JSON.stringify(context, null, 2)}
Output format:
{
  "title": "Today's Workout Title",
  "description": "Brief explanation",
  "estimatedDuration": 25,
  "difficultyLevel": "moderate",
  "exercises": [{ "name": "Push-ups", "sets": 3, "reps": 12, "restSeconds": 60, "notes": "Keep core tight" }],
  "cooldownNotes": "Post-workout recovery tips"
}
`;
