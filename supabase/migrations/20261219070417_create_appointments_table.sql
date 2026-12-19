/*
# Create appointments table (single-tenant, no auth)

1. New Tables
- `appointments`
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — patient full name
  - `phone` (text, not null) — contact phone number
  - `email` (text, not null) — contact email
  - `treatment` (text, not null) — selected treatment name
  - `preferred_date` (date, not null) — preferred appointment date
  - `message` (text, nullable) — additional notes
  - `status` (text, not null, default 'new') — workflow status for staff
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `appointments`.
- Grant INSERT to `anon` and `authenticated` (public booking form, no sign-in).
- Grant SELECT, UPDATE, DELETE to `service_role` for future staff/admin tooling.
- INSERT-only policy for anon/authenticated: visitors can only create requests, never read or modify others'.
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  treatment text NOT NULL,
  preferred_date date NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON appointments TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON appointments TO service_role;

DROP POLICY IF EXISTS "anyone_can_submit_appointment" ON appointments;
CREATE POLICY "anyone_can_submit_appointment"
ON appointments FOR INSERT
TO anon, authenticated
WITH CHECK (true);
