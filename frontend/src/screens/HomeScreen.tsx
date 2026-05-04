export const HomeScreen = ({ onWorkout }: { onWorkout: () => void }) => {
  return (
    <>
      <div className="card">
        <h2>Today's Workout</h2>
        <p>Your adaptive workout is ready based on your check-in.</p>
        <button className="button" onClick={onWorkout}>
          Start Workout
        </button>
      </div>
      <div className="card">
        <h3>Quick Stats</h3>
        <p>Streak: 4 days • This week: 3 workouts</p>
      </div>
    </>
  );
};
