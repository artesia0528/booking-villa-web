ALTER TABLE "villas" ADD COLUMN "base_nightly_rate_idr" bigint DEFAULT 2500000 NOT NULL;--> statement-breakpoint
ALTER TABLE "villas" ADD COLUMN "is_base_rate_verified" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "villas" ADD CONSTRAINT "villas_base_rate_chk" CHECK (base_nightly_rate_idr > 0);