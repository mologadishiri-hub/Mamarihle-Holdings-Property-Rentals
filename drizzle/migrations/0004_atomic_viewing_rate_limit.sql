CREATE OR REPLACE FUNCTION public.admit_viewing_attempt(_ip_hash text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  n10 int; n24 int;
BEGIN
  IF _ip_hash IS NULL OR length(_ip_hash) <> 64 THEN
    RAISE EXCEPTION 'invalid hash';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('viewing:' || _ip_hash, 0));
  SELECT count(*) FILTER (WHERE created_at > now() - interval '10 minutes'),
         count(*)
    INTO n10, n24
    FROM public.viewing_submission_attempts
   WHERE ip_hash = _ip_hash AND created_at > now() - interval '24 hours';
  IF n10 >= 3 OR n24 >= 10 THEN
    RETURN false;
  END IF;
  INSERT INTO public.viewing_submission_attempts(ip_hash) VALUES (_ip_hash);
  RETURN true;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.admit_viewing_attempt(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admit_viewing_attempt(text) TO service_role;