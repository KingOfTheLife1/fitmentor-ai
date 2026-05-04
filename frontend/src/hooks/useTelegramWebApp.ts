import { useEffect, useState } from "react";
import type { TelegramWebApp } from "../types/Telegram";

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export const useTelegramWebApp = () => {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [user, setUser] = useState<{ id: number; username?: string; first_name?: string } | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    setWebApp(tg);
    setUser(tg.initDataUnsafe?.user || null);
    setTheme(tg.colorScheme || "dark");
    tg.expand();
    tg.BackButton.show();
    tg.BackButton.onClick(() => window.history.back());
  }, []);

  return { webApp, user, theme };
};
