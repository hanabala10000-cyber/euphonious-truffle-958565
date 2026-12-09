import { pgTable, serial, text, timestamp, integer, uniqueIndex, index } from "drizzle-orm/pg-core";

// Every submission is stored. `status` says what the AI decided:
// "approved" = unique idea, "duplicate" = same as `duplicateOf`, "rejected" = spam/not an idea.
export const ideas = pgTable(
  "ideas",
  {
    id: serial().primaryKey(),
    originalText: text("original_text").notNull(),
    ownerKey: text("owner_key"),
    author: text().notNull().default(""),
    title: text().notNull().default(""),
    description: text().notNull().default(""),
    firstStep: text("first_step").notNull().default(""),
    category: text().notNull().default("Komunitet"),
    status: text().notNull().default("approved"),
    duplicateOf: integer("duplicate_of"),
    supporters: integer().notNull().default(1),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("ideas_status_supporters_idx").on(t.status, t.supporters)],
);

// One support per visitor per idea.
export const supports = pgTable(
  "supports",
  {
    id: serial().primaryKey(),
    ideaId: integer("idea_id").notNull().references(() => ideas.id),
    voter: text().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("supports_idea_voter_idx").on(t.ideaId, t.voter)],
);
