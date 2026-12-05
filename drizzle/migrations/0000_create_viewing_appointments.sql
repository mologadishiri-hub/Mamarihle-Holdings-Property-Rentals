CREATE TABLE public.viewing_appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  location_slug TEXT NOT NULL,
  occupancy TEXT NOT NULL,
  room_interest TEXT,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.viewing_appointments TO service_role;

ALTER TABLE public.viewing_appointments ENABLE ROW LEVEL SECURITY;

CREATE INDEX viewing_appointments_created_at_idx
  ON public.viewing_appointments (created_at DESC);