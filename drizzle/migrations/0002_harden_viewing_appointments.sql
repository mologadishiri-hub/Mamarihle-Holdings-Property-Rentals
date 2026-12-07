REVOKE ALL ON public.viewing_appointments FROM anon, authenticated;
GRANT ALL ON public.viewing_appointments TO service_role;
ALTER TABLE public.viewing_appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.viewing_appointments FORCE ROW LEVEL SECURITY;
ALTER TABLE public.viewing_appointments
  ADD CONSTRAINT va_full_name_len CHECK (char_length(full_name) BETWEEN 2 AND 120) NOT VALID,
  ADD CONSTRAINT va_phone_len CHECK (char_length(phone) BETWEEN 7 AND 30) NOT VALID,
  ADD CONSTRAINT va_email_len CHECK (email IS NULL OR char_length(email) <= 254) NOT VALID,
  ADD CONSTRAINT va_location CHECK (location_slug IN ('white-city','vusimuzi','mhluzi')) NOT VALID,
  ADD CONSTRAINT va_occupancy CHECK (occupancy IN ('Single individual','Couple')) NOT VALID,
  ADD CONSTRAINT va_contact CHECK (preferred_contact_method IS NULL OR preferred_contact_method IN ('WhatsApp','Phone call','Email')) NOT VALID,
  ADD CONSTRAINT va_room_len CHECK (room_interest IS NULL OR char_length(room_interest) <= 160) NOT VALID,
  ADD CONSTRAINT va_time_len CHECK (char_length(preferred_time) <= 40) NOT VALID,
  ADD CONSTRAINT va_notes_len CHECK (notes IS NULL OR char_length(notes) <= 1000) NOT VALID,
  ADD CONSTRAINT va_privacy CHECK (privacy_acknowledged) NOT VALID;
COMMENT ON TABLE public.viewing_appointments IS 'Prospective tenant PII. No anon/authenticated access; inserts only via validated server function (service role). Admin read access requires a user_roles-based admin setup.';