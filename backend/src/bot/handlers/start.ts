import { Context } from "telegraf";
import { WEBAPP_URL } from "../utils/telegram.js";

export const startHandler = async (ctx: Context) => {
  await ctx.reply(
    "Welcome to FitMentor AI. Open the app to run onboarding and get your personalized workout.",
    {
      reply_markup: {
        inline_keyboard: [[{ text: "Open FitMentor", web_app: { url: `${WEBAPP_URL}?startapp=onboarding` } }]]
      }
    }
  );
};
