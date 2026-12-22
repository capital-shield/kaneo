-- Every schema change this fork adds on top of upstream. Keep it idempotent:
-- installations that ran an earlier version of this file replay it.
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "is_service_account" boolean DEFAULT false NOT NULL;
