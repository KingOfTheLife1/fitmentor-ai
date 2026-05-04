import { Telegraf } from "telegraf";
import { startHandler } from "./handlers/start.js";
import { workoutHandler } from "./handlers/workout.js";
import { logHandler } from "./handlers/log.js";
import { statsHandler } from "./handlers/stats.js";
import { paymentsHandler } from "./handlers/payments.js";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("BOT_TOKEN is required");

export const bot = new Telegraf(token);

bot.start(startHandler);
bot.command("workout", workoutHandler);
bot.command("log", logHandler);
bot.command("stats", statsHandler);
bot.command("premium", paymentsHandler);
