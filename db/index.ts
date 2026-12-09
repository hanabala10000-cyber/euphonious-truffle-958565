import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema.ts";

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL;
if (!connectionString) {
  throw new Error("Mungon DATABASE_URL. Lidh një databazë PostgreSQL në Vercel.");
}

const pool = new Pool({
  connectionString,
  max: 1,
});

export const db = drizzle(pool, { schema });
