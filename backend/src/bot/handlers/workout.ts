import { Context } from "telegraf";
import { generateWorkout } from "../../ai/workout-generator.js";

export const workoutHandler = async (ctx: Context) => {
  await ctx.replyWithChatAction("typing");
  await ctx.reply("Creating your personalized workout...");
  const workout = await generateWorkout({ source: "telegram-bot" });

  const exercises = workout.exercises.map((e, i) => `${i + 1}. ${e.name} - ${e.sets}x${e.reps}`).join("\n");
  await ctx.reply(
    `*${workout.title}*\n\n${workout.description}\n\n${exercises}\n\nEstimated: ${workout.estimatedDuration} min`,
    { parse_mode: "Markdown" }
  );
};
