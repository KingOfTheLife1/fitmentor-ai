import { Context } from "telegraf";

export const paymentsHandler = async (ctx: Context) => {
  await ctx.reply("Premium checkout is available in-app using Telegram Stars.");
};
