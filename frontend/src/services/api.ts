const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

const tgInitData = () => window.Telegram?.WebApp?.initData || "";

export const api = {
  async generateWorkout(context: unknown) {
    const res = await fetch(`${API_BASE}/api/workouts/generate`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-telegram-init-data": tgInitData()
      },
      body: JSON.stringify(context)
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      const message = typeof payload?.error === "string" ? payload.error : "Failed to generate workout";
      throw new Error(message);
    }
    return payload;
  }
};
