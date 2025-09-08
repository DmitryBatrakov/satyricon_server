export const PORT = 3001;

import "dotenv/config";

export const HOST = process.env.HOST || "0.0.0.0";
export const DEFAULT_PORT = 3001;

export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS
  ?? "http://localhost:3000")
  .split(",")
  .map(s => s.trim());
