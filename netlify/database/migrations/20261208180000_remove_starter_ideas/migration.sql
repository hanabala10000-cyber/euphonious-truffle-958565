-- Remove the pre-made starter ideas so the list starts empty.
DELETE FROM "supports" WHERE "idea_id" IN (SELECT "id" FROM "ideas" WHERE "author" = 'Laboratori');
--> statement-breakpoint
UPDATE "ideas" SET "duplicate_of" = NULL WHERE "duplicate_of" IN (SELECT "id" FROM "ideas" WHERE "author" = 'Laboratori');
--> statement-breakpoint
DELETE FROM "ideas" WHERE "author" = 'Laboratori';
