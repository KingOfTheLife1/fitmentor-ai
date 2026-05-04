CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  telegram_id BIGINT UNIQUE NOT NULL,
  username VARCHAR(255),
  first_name VARCHAR(255),
  fitness_level VARCHAR(50),
  primary_goal VARCHAR(100),
  available_equipment TEXT[],
  workout_frequency INTEGER,
  session_duration INTEGER,
  health_conditions TEXT[],
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exercises (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  equipment VARCHAR(100),
  difficulty VARCHAR(50),
  muscle_groups TEXT[],
  instructions TEXT,
  image_url VARCHAR(500),
  demo_gif_url VARCHAR(500),
  duration_seconds INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workouts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  date DATE NOT NULL,
  type VARCHAR(100),
  title VARCHAR(255),
  description TEXT,
  total_duration INTEGER,
  difficulty_level VARCHAR(50),
  ai_context JSONB,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workout_exercises (
  id SERIAL PRIMARY KEY,
  workout_id INTEGER REFERENCES workouts(id),
  exercise_id INTEGER REFERENCES exercises(id),
  order_index INTEGER,
  sets INTEGER,
  reps INTEGER,
  duration_seconds INTEGER,
  rest_seconds INTEGER,
  weight_kg DECIMAL(5,2),
  notes TEXT
);

CREATE TABLE IF NOT EXISTS progress_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  workout_id INTEGER REFERENCES workouts(id),
  exercise_id INTEGER REFERENCES exercises(id),
  sets_completed INTEGER,
  reps_completed INTEGER,
  weight_used DECIMAL(5,2),
  duration_seconds INTEGER,
  difficulty_rating INTEGER,
  notes TEXT,
  logged_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS daily_checkins (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  date DATE NOT NULL,
  energy_level INTEGER,
  available_time INTEGER,
  mood VARCHAR(50),
  sleep_hours DECIMAL(3,1),
  soreness_level INTEGER,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, date)
);

CREATE TABLE IF NOT EXISTS user_achievements (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  achievement_type VARCHAR(100),
  achievement_data JSONB,
  earned_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  telegram_payment_charge_id VARCHAR(255) UNIQUE,
  provider_payment_charge_id VARCHAR(255),
  currency VARCHAR(10),
  total_amount INTEGER,
  plan_type VARCHAR(100),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);
CREATE INDEX IF NOT EXISTS idx_workouts_user_date ON workouts(user_id, date);
CREATE INDEX IF NOT EXISTS idx_progress_user_date ON progress_logs(user_id, logged_at);
CREATE INDEX IF NOT EXISTS idx_checkins_user_date ON daily_checkins(user_id, date);
