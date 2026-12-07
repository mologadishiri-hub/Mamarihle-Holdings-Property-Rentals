ALTER TABLE public.viewing_appointments ADD COLUMN IF NOT EXISTS submission_token uuid;
CREATE UNIQUE INDEX IF NOT EXISTS viewing_appointments_submission_token_key ON public.viewing_appointments (submission_token);
CREATE INDEX IF NOT EXISTS viewing_appointments_dup_idx ON public.viewing_appointments (phone, location_slug, preferred_date, created_at);

CREATE TABLE public.viewing_submission_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash text NOT NULL CHECK (char_length(ip_hash) = 64),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.viewing_submission_attempts FROM anon, authenticated;
GRANT ALL ON public.viewing_submission_attempts TO service_role;
ALTER TABLE public.viewing_submission_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.viewing_submission_attempts FORCE ROW LEVEL SECURITY;
CREATE INDEX viewing_submission_attempts_lookup_idx ON public.viewing_submission_attempts (ip_hash, created_at);
COMMENT ON TABLE public.viewing_submission_attempts IS 'Server-only rate-limit log for the public booking form. No policies by design.';