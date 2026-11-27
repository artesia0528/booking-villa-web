ALTER TABLE "content_pages" ADD COLUMN "hero_image_url" text;--> statement-breakpoint
ALTER TABLE "villa_images" ADD COLUMN "caption" text;--> statement-breakpoint
DELETE FROM "villa_images" a USING "villa_images" b WHERE a.villa_id = b.villa_id AND a.url = b.url AND (a.sort_order > b.sort_order OR (a.sort_order = b.sort_order AND a.id > b.id));--> statement-breakpoint
UPDATE "villa_images" SET is_hero = false WHERE is_hero AND id NOT IN (SELECT DISTINCT ON (villa_id) id FROM "villa_images" WHERE is_hero ORDER BY villa_id, sort_order, id);--> statement-breakpoint
CREATE UNIQUE INDEX "villa_images_villa_url_idx" ON "villa_images" USING btree ("villa_id","url");--> statement-breakpoint
CREATE INDEX "villa_images_hero_order_idx" ON "villa_images" USING btree ("villa_id","is_hero","sort_order");--> statement-breakpoint
CREATE UNIQUE INDEX "villa_images_one_hero_idx" ON "villa_images" USING btree ("villa_id") WHERE is_hero;
