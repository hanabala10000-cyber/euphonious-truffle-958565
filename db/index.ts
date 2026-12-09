import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema.ts";

const rawConnectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL;
if (!rawConnectionString) {
  throw new Error("Mungon DATABASE_URL. Lidh një databazë PostgreSQL në Vercel.");
}

// Neon requires encrypted database connections. Enforce TLS even if the
// connection string supplied by the hosting integration omits sslmode.
const databaseUrl = new URL(rawConnectionString);
databaseUrl.searchParams.set("sslmode", "require");

const pool = new Pool({
  connectionString: databaseUrl.toString(),
  max: 1,
});

export const db = drizzle(pool, { schema });

// Neon creates the database, but it does not automatically run this project's SQL migration.
// Create the two required tables on first API request; IF NOT EXISTS makes this safe on later requests.
let initialization: Promise<void> | undefined;
export function ensureDatabase(): Promise<void> {
  if (!initialization) {
    initialization = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS "ideas" (
          "id" serial PRIMARY KEY NOT NULL,
          "original_text" text NOT NULL,
          "owner_key" text,
          "author" text DEFAULT '' NOT NULL,
          "title" text DEFAULT '' NOT NULL,
          "description" text DEFAULT '' NOT NULL,
          "first_step" text DEFAULT '' NOT NULL,
          "category" text DEFAULT 'Komunitet' NOT NULL,
          "status" text DEFAULT 'approved' NOT NULL,
          "duplicate_of" integer,
          "supporters" integer DEFAULT 1 NOT NULL,
          "created_at" timestamp DEFAULT now() NOT NULL
        );
        CREATE INDEX IF NOT EXISTS "ideas_status_supporters_idx"
          ON "ideas" ("status", "supporters");
        CREATE TABLE IF NOT EXISTS "supports" (
          "id" serial PRIMARY KEY NOT NULL,
          "idea_id" integer NOT NULL REFERENCES "ideas"("id"),
          "voter" text NOT NULL,
          "created_at" timestamp DEFAULT now() NOT NULL
        );
        CREATE UNIQUE INDEX IF NOT EXISTS "supports_idea_voter_idx"
          ON "supports" ("idea_id", "voter");
      `);
    })().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}
