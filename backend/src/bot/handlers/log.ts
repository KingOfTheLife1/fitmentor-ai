import { Context } from "telegraf";

export const logHandler = async (ctx: Context) => {
  const message = (ctx.message as { text?: string } | undefined)?.text || "";
  const m = message.match(/\/log\s+([\w\s-]+)\s+(\d+)(?:x(\d+))?/i);
  if (!m) {
    await ctx.reply("Use: /log push-ups 20 OR /log squats 3x12");
    return;
  }
  const [, exerciseName, first, second] = m;
  const sets = second ? Number(first) : 1;
  const reps = second ? Number(second) : Number(first);
  await ctx.reply(`Logged: ${sets}x${reps} ${exerciseName}`);
};
