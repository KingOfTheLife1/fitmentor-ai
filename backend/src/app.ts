import "dotenv/config";
import { createApiServer } from "./api/server.js";
import { bot } from "./bot/bot.js";

const app = createApiServer();
const port = Number(process.env.PORT || 3000);

app.post("/webhook", (req, res) => {
  bot.handleUpdate(req.body);
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Backend listening on :${port}`);
});
