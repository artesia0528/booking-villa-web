CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "bookings"
ADD CONSTRAINT "bookings_no_overlap_excl"
EXCLUDE USING gist (
  "villa_id" WITH =,
  daterange("check_in", "check_out", '[)') WITH &&
)
WHERE ("status" IN ('hold', 'confirmed'));
