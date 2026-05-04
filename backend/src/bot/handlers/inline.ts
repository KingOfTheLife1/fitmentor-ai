import { Context } from "telegraf";

export const inlineHandler = async (ctx: Context) => {
  await ctx.reply("Inline mode is not configured yet.");
};
