import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({path: path.resolve(__dirname, "../../.env")});

const requiredEnv = ["PORT", "DATABASE_URL", "JWT_SECRET"];

requiredEnv.map((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(`Missing required enviroment variable: ${envVar}`);
  }
});

export const config = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  DB_URL: process.env.DB_URL as string,
  JWT_SECRET: process.env.JWT_SECRET as string,
  BCRYPT_SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS,
  REDIS_URL: process.env.REDIS_URL,
}