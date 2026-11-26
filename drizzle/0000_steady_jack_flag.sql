CREATE TYPE "public"."booking_source" AS ENUM('website', 'whatsapp', 'booking_com');--> statement-breakpoint
CREATE TYPE "public"."booking_status" AS ENUM('hold', 'pending_request', 'confirmed', 'cancelled', 'expired');--> statement-breakpoint
CREATE TYPE "public"."price_line_kind" AS ENUM('base_night', 'season', 'special_day', 'weekend', 'extra_guest', 'fee', 'discount', 'tax');--> statement-breakpoint
CREATE TYPE "public"."calendar_source_kind" AS ENUM('booking_com', 'airbnb', 'google');--> statement-breakpoint
CREATE TYPE "public"."display_currency" AS ENUM('USD', 'EUR', 'AUD');--> statement-breakpoint
CREATE TYPE "public"."payment_provider" AS ENUM('xendit');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('pending', 'paid', 'failed', 'expired', 'refunded');--> statement-breakpoint
CREATE TYPE "public"."season_kind" AS ENUM('dry', 'rainy', 'high', 'peak', 'special');--> statement-breakpoint
CREATE TYPE "public"."locale_code" AS ENUM('en', 'id');--> statement-breakpoint
CREATE TABLE "account" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" uuid NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" uuid NOT NULL,
	"impersonated_by" text,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"role" text,
	"banned" boolean DEFAULT false,
	"ban_reason" text,
	"ban_expires" timestamp,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "discounts" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid,
	"name_key" text NOT NULL,
	"min_nights" integer NOT NULL,
	"discount_bps" integer NOT NULL,
	"effective_from" date,
	"effective_to" date,
	"active" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "discounts_nights_chk" CHECK (min_nights > 0),
	CONSTRAINT "discounts_rate_chk" CHECK (discount_bps > 0),
	CONSTRAINT "discounts_dates_chk" CHECK (effective_to IS NULL OR effective_from IS NULL OR effective_to >= effective_from)
);
--> statement-breakpoint
CREATE TABLE "fees" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid,
	"name_key" text NOT NULL,
	"amount_idr" bigint NOT NULL,
	"per_night" boolean DEFAULT false NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "fees_amount_chk" CHECK (amount_idr >= 0)
);
--> statement-breakpoint
CREATE TABLE "tax_rules" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid,
	"name_key" text NOT NULL,
	"rate_bps" integer NOT NULL,
	"applies_to" text DEFAULT 'total' NOT NULL,
	"effective_from" date,
	"effective_to" date,
	"active" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tax_rules_rate_chk" CHECK (rate_bps >= 0),
	CONSTRAINT "tax_rules_applies_chk" CHECK (applies_to IN ('accommodation', 'total')),
	CONSTRAINT "tax_rules_dates_chk" CHECK (effective_to IS NULL OR effective_from IS NULL OR effective_to >= effective_from)
);
--> statement-breakpoint
CREATE TABLE "booking_price_lines" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"booking_id" uuid NOT NULL,
	"label_key" text NOT NULL,
	"kind" "price_line_kind" NOT NULL,
	"amount_idr" bigint NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "booking_price_lines_sort_chk" CHECK (sort_order >= 0)
);
--> statement-breakpoint
CREATE TABLE "booking_price_snapshots" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"booking_id" uuid NOT NULL,
	"currency" text DEFAULT 'IDR' NOT NULL,
	"subtotal_idr" bigint NOT NULL,
	"fees_idr" bigint DEFAULT 0 NOT NULL,
	"discount_idr" bigint DEFAULT 0 NOT NULL,
	"tax_idr" bigint DEFAULT 0 NOT NULL,
	"total_idr" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "booking_price_snapshots_currency_chk" CHECK (currency = 'IDR'),
	CONSTRAINT "booking_price_snapshots_amounts_chk" CHECK (subtotal_idr >= 0 AND fees_idr >= 0 AND discount_idr >= 0 AND tax_idr >= 0 AND total_idr >= 0)
);
--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"code" text NOT NULL,
	"villa_id" uuid NOT NULL,
	"user_id" uuid,
	"status" "booking_status" DEFAULT 'hold' NOT NULL,
	"source" "booking_source" NOT NULL,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"adults" integer NOT NULL,
	"children" integer DEFAULT 0 NOT NULL,
	"guest_name" text NOT NULL,
	"guest_email" text NOT NULL,
	"guest_phone" text,
	"notes" text,
	"hold_expires_at" timestamp with time zone,
	"confirmed_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bookings_dates_chk" CHECK (check_out > check_in),
	CONSTRAINT "bookings_guests_chk" CHECK (adults > 0 AND children >= 0),
	CONSTRAINT "bookings_hold_chk" CHECK (hold_expires_at IS NULL OR status = 'hold')
);
--> statement-breakpoint
CREATE TABLE "calendar_events" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"source_id" uuid NOT NULL,
	"villa_id" uuid NOT NULL,
	"external_id" text NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"is_blocked" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "calendar_events_dates_chk" CHECK (end_date >= start_date)
);
--> statement-breakpoint
CREATE TABLE "calendar_sources" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid NOT NULL,
	"kind" "calendar_source_kind" NOT NULL,
	"name" text NOT NULL,
	"url" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"last_synced_at" timestamp with time zone,
	"last_error" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "exchange_rates" (
	"currency" "display_currency" PRIMARY KEY NOT NULL,
	"rate" numeric(18, 8) NOT NULL,
	"fetched_at" timestamp with time zone DEFAULT now() NOT NULL,
	"source" text NOT NULL,
	CONSTRAINT "exchange_rates_rate_chk" CHECK (rate > 0)
);
--> statement-breakpoint
CREATE TABLE "payment_events" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"payment_id" uuid NOT NULL,
	"provider_event_id" text NOT NULL,
	"event_type" text NOT NULL,
	"status" "payment_status" NOT NULL,
	"payload" jsonb NOT NULL,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"booking_id" uuid NOT NULL,
	"provider" "payment_provider" NOT NULL,
	"provider_reference" text NOT NULL,
	"status" "payment_status" DEFAULT 'pending' NOT NULL,
	"amount_idr" bigint NOT NULL,
	"currency" text DEFAULT 'IDR' NOT NULL,
	"checkout_url" text,
	"expires_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payments_amount_chk" CHECK (amount_idr > 0),
	CONSTRAINT "payments_currency_chk" CHECK (currency = 'IDR')
);
--> statement-breakpoint
CREATE TABLE "pricing_settings" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid NOT NULL,
	"included_guests" integer DEFAULT 2 NOT NULL,
	"extra_guest_nightly_rate_idr" bigint DEFAULT 0 NOT NULL,
	"weekend_uplift_bps" integer DEFAULT 0 NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pricing_settings_guests_chk" CHECK (included_guests > 0),
	CONSTRAINT "pricing_settings_rates_chk" CHECK (extra_guest_nightly_rate_idr >= 0 AND weekend_uplift_bps >= 0)
);
--> statement-breakpoint
CREATE TABLE "seasonal_rates" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid NOT NULL,
	"kind" "season_kind" NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"nightly_rate_idr" bigint NOT NULL,
	"priority" integer DEFAULT 0 NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "seasonal_rates_date_chk" CHECK (end_date >= start_date),
	CONSTRAINT "seasonal_rates_amount_chk" CHECK (nightly_rate_idr > 0)
);
--> statement-breakpoint
CREATE TABLE "special_day_rates" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid NOT NULL,
	"date" date NOT NULL,
	"nightly_rate_idr" bigint NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"source_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "special_day_rates_amount_chk" CHECK (nightly_rate_idr > 0)
);
--> statement-breakpoint
CREATE TABLE "villa_images" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"villa_id" uuid NOT NULL,
	"url" text NOT NULL,
	"alt" text,
	"locale" "locale_code",
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_hero" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "villa_images_sort_chk" CHECK (sort_order >= 0)
);
--> statement-breakpoint
CREATE TABLE "villa_translations" (
	"villa_id" uuid NOT NULL,
	"locale" "locale_code" NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "villa_translations_villa_id_locale_pk" PRIMARY KEY("villa_id","locale")
);
--> statement-breakpoint
CREATE TABLE "villas" (
	"id" uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"booking_com_url" text,
	"whatsapp_number" varchar(32),
	"timezone" text DEFAULT 'Asia/Makassar' NOT NULL,
	"max_adults" integer DEFAULT 2 NOT NULL,
	"max_children" integer DEFAULT 2 NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"is_placeholder" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "villas_capacity_chk" CHECK (max_adults > 0 AND max_children >= 0)
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "discounts" ADD CONSTRAINT "discounts_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fees" ADD CONSTRAINT "fees_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tax_rules" ADD CONSTRAINT "tax_rules_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_price_lines" ADD CONSTRAINT "booking_price_lines_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_price_snapshots" ADD CONSTRAINT "booking_price_snapshots_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "calendar_events" ADD CONSTRAINT "calendar_events_source_id_calendar_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."calendar_sources"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "calendar_events" ADD CONSTRAINT "calendar_events_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "calendar_sources" ADD CONSTRAINT "calendar_sources_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_events" ADD CONSTRAINT "payment_events_payment_id_payments_id_fk" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pricing_settings" ADD CONSTRAINT "pricing_settings_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seasonal_rates" ADD CONSTRAINT "seasonal_rates_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "special_day_rates" ADD CONSTRAINT "special_day_rates_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "villa_images" ADD CONSTRAINT "villa_images_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "villa_translations" ADD CONSTRAINT "villa_translations_villa_id_villas_id_fk" FOREIGN KEY ("villa_id") REFERENCES "public"."villas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" USING btree ("identifier");--> statement-breakpoint
CREATE UNIQUE INDEX "discounts_villa_name_idx" ON "discounts" USING btree ("villa_id","name_key");--> statement-breakpoint
CREATE UNIQUE INDEX "fees_villa_name_idx" ON "fees" USING btree ("villa_id","name_key");--> statement-breakpoint
CREATE UNIQUE INDEX "tax_rules_villa_name_idx" ON "tax_rules" USING btree ("villa_id","name_key");--> statement-breakpoint
CREATE INDEX "booking_price_lines_booking_idx" ON "booking_price_lines" USING btree ("booking_id");--> statement-breakpoint
CREATE UNIQUE INDEX "booking_price_snapshots_booking_idx" ON "booking_price_snapshots" USING btree ("booking_id");--> statement-breakpoint
CREATE UNIQUE INDEX "bookings_code_idx" ON "bookings" USING btree ("code");--> statement-breakpoint
CREATE INDEX "bookings_villa_dates_idx" ON "bookings" USING btree ("villa_id","check_in","check_out");--> statement-breakpoint
CREATE INDEX "bookings_status_hold_idx" ON "bookings" USING btree ("status","hold_expires_at");--> statement-breakpoint
CREATE UNIQUE INDEX "calendar_events_source_external_idx" ON "calendar_events" USING btree ("source_id","external_id");--> statement-breakpoint
CREATE INDEX "calendar_events_villa_dates_idx" ON "calendar_events" USING btree ("villa_id","start_date","end_date");--> statement-breakpoint
CREATE UNIQUE INDEX "calendar_sources_villa_url_idx" ON "calendar_sources" USING btree ("villa_id","url");--> statement-breakpoint
CREATE INDEX "calendar_sources_villa_idx" ON "calendar_sources" USING btree ("villa_id");--> statement-breakpoint
CREATE UNIQUE INDEX "payment_events_provider_event_idx" ON "payment_events" USING btree ("provider_event_id");--> statement-breakpoint
CREATE INDEX "payment_events_payment_idx" ON "payment_events" USING btree ("payment_id");--> statement-breakpoint
CREATE UNIQUE INDEX "payments_provider_reference_idx" ON "payments" USING btree ("provider_reference");--> statement-breakpoint
CREATE INDEX "payments_booking_idx" ON "payments" USING btree ("booking_id");--> statement-breakpoint
CREATE INDEX "pricing_settings_villa_idx" ON "pricing_settings" USING btree ("villa_id");--> statement-breakpoint
CREATE INDEX "seasonal_rates_villa_dates_idx" ON "seasonal_rates" USING btree ("villa_id","start_date","end_date");--> statement-breakpoint
CREATE INDEX "special_day_rates_villa_date_idx" ON "special_day_rates" USING btree ("villa_id","date");--> statement-breakpoint
CREATE INDEX "villa_images_villa_idx" ON "villa_images" USING btree ("villa_id");--> statement-breakpoint
CREATE UNIQUE INDEX "villas_slug_idx" ON "villas" USING btree ("slug");