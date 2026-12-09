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
CREATE INDEX IF NOT EXISTS "ideas_status_supporters_idx" ON "ideas" ("status", "supporters");
CREATE TABLE IF NOT EXISTS "supports" (
  "id" serial PRIMARY KEY NOT NULL,
  "idea_id" integer NOT NULL REFERENCES "ideas"("id"),
  "voter" text NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "supports_idea_voter_idx" ON "supports" ("idea_id", "voter");
