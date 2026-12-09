CREATE TABLE "ideas" (
	"id" serial PRIMARY KEY,
	"original_text" text NOT NULL,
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
--> statement-breakpoint
CREATE TABLE "supports" (
	"id" serial PRIMARY KEY,
	"idea_id" integer NOT NULL,
	"voter" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "ideas_status_supporters_idx" ON "ideas" ("status","supporters");--> statement-breakpoint
CREATE UNIQUE INDEX "supports_idea_voter_idx" ON "supports" ("idea_id","voter");--> statement-breakpoint
ALTER TABLE "supports" ADD CONSTRAINT "supports_idea_id_ideas_id_fkey" FOREIGN KEY ("idea_id") REFERENCES "ideas"("id");