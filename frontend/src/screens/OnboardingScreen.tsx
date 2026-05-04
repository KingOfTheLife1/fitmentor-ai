export const OnboardingScreen = ({ onDone }: { onDone: () => void }) => {
  return (
    <div className="card">
      <h2>Welcome to FitMentor AI</h2>
      <p>Set your fitness level, goals, equipment, and time preferences.</p>
      <button className="button" onClick={onDone}>
        Complete Onboarding
      </button>
    </div>
  );
};
