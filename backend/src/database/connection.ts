import { Pool } from "pg";
import Redis from "ioredis";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

export const pg = new Pool({ connectionString: databaseUrl });
export const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
