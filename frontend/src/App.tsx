import { useState } from "react";
import { useTelegramWebApp } from "./hooks/useTelegramWebApp";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { WorkoutScreen } from "./screens/WorkoutScreen";
import { ProgressScreen } from "./screens/ProgressScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { PaymentScreen } from "./screens/PaymentScreen";

type Screen = "onboarding" | "home" | "workout" | "progress" | "settings" | "payment";

export default function App() {
  const { user } = useTelegramWebApp();
  const [screen, setScreen] = useState<Screen>("onboarding");

  return (
    <main className="container">
      <h1>FitMentor AI</h1>
      <p>{user ? `Hi ${user.first_name || user.username || "athlete"}!` : "Telegram user not detected."}</p>
      {screen === "onboarding" && <OnboardingScreen onDone={() => setScreen("home")} />}
      {screen === "home" && <HomeScreen onWorkout={() => setScreen("workout")} />}
      {screen === "workout" && <WorkoutScreen />}
      {screen === "progress" && <ProgressScreen />}
      {screen === "settings" && <SettingsScreen />}
      {screen === "payment" && <PaymentScreen />}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="button" onClick={() => setScreen("home")}>Home</button>
        <button className="button" onClick={() => setScreen("progress")}>Progress</button>
        <button className="button" onClick={() => setScreen("settings")}>Settings</button>
        <button className="button" onClick={() => setScreen("payment")}>Premium</button>
      </div>
    </main>
  );
}
