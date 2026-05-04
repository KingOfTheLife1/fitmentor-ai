import { Context } from "telegraf";

export const statsHandler = async (ctx: Context) => {
  await ctx.reply("Stats are available in the Mini App Progress screen.");
};
