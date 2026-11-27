CREATE TYPE "public"."content_block_kind" AS ENUM('facility', 'faq', 'highlight', 'policy');--> statement-breakpoint
CREATE TYPE "public"."booking_request_status" AS ENUM('pending', 'approved', 'rejected', 'expired');--> statement-breakpoint
CREATE TYPE "public"."media_type" AS ENUM('image', 'video');--> statement-breakpoint
CREATE TABLE "content_blocks" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"page_slug" text NOT NULL,
	"locale" "locale_code" NOT NULL,
	"kind" "content_block_kind" NOT NULL,
	"key" text NOT NULL,
	"title" text NOT NULL,
	"body" text NOT NULL,
	"meta" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "content_blocks_key_chk" CHECK (key ~ '^[a-z0-9-]+$'),
	CONSTRAINT "content_blocks_sort_order_chk" CHECK (sort_order >= 0)
);
--> statement-breakpoint
CREATE TABLE "content_pages" (
	"slug" text NOT NULL,
	"locale" "locale_code" NOT NULL,
	"title" text NOT NULL,
	"body" text NOT NULL,
	"seo_title" text,
	"seo_description" text,
	"og_image_url" text,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "content_pages_slug_locale_pk" PRIMARY KEY("slug","locale"),
	CONSTRAINT "content_pages_slug_chk" CHECK (slug ~ '^[a-z0-9-]+$')
);
--> statement-breakpoint
CREATE TABLE "booking_requests" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"code" uuid NOT NULL,
	"villa_id" uuid NOT NULL,
	"locale" "locale_code" NOT NULL,
	"source" "booking_source" NOT NULL,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"adults" integer NOT NULL,
	"children" integer DEFAULT 0 NOT NULL,
	"guest_name" text NOT NULL,
	"guest_email" text NOT NULL,
	"guest_phone" text,
	"message" text,
	"quote_reference" text NOT NULL,
	"total_idr" bigint NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"status" "booking_request_status" DEFAULT 'pending' NOT NULL,
	"expires_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "booking_requests_dates_chk" CHECK (check_out > check_in),
	CONSTRAINT "booking_requests_guests_chk" CHECK (adults > 0 AND children >= 0),
	CONSTRAINT "booking_requests_source_chk" CHECK (source <> 'booking_com'),
	CONSTRAINT "booking_requests_amount_chk" CHECK (total_idr >= 0)
);
--> statement-breakpoint
ALTER TABLE "villa_images" ADD COLUMN "category" text DEFAULT 'villa' NOT NULL;--> statement-breakpoint
ALTER TABLE "villa_images" ADD COLUMN "media_type" "media_type" DEFAULT 'image' NOT NULL;--> statement-breakpoint
ALTER TABLE "booking_requests" ADD CONSTRAINT "booking_requests_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "content_blocks_page_key_locale_idx" ON "content_blocks" USING btree ("page_slug","key","locale");--> statement-breakpoint
CREATE INDEX "content_blocks_page_kind_order_idx" ON "content_blocks" USING btree ("page_slug","locale","kind","sort_order");--> statement-breakpoint
CREATE INDEX "content_pages_published_idx" ON "content_pages" USING btree ("published");--> statement-breakpoint
CREATE UNIQUE INDEX "booking_requests_code_idx" ON "booking_requests" USING btree ("code");--> statement-breakpoint
CREATE UNIQUE INDEX "booking_requests_quote_reference_idx" ON "booking_requests" USING btree ("quote_reference");--> statement-breakpoint
CREATE INDEX "booking_requests_status_created_idx" ON "booking_requests" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "booking_requests_villa_idx" ON "booking_requests" USING btree ("villa_id");--> statement-breakpoint
CREATE INDEX "villa_images_category_idx" ON "villa_images" USING btree ("category");--> statement-breakpoint
ALTER TABLE "villa_images" ADD CONSTRAINT "villa_images_category_chk" CHECK (length(category) > 0);