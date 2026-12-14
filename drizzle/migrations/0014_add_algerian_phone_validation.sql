CREATE OR REPLACE FUNCTION public.normalize_dz_phone(_input text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
STRICT
SET search_path = 'public'
AS $function$
DECLARE
  v text;
  subscriber text;
  i integer;
  current_digit integer;
  previous_digit integer;
  is_ascending boolean := true;
  is_descending boolean := true;
BEGIN
  v := translate(_input, '٠١٢٣٤٥٦٧٨٩', '0123456789');
  v := regexp_replace(v, '[[:space:]().-]', '', 'g');

  IF v ~ '^\+213[567]' THEN
    v := '0' || substr(v, 5);
  ELSIF v ~ '^00213[567]' THEN
    v := '0' || substr(v, 6);
  ELSIF v ~ '^213[567]' THEN
    v := '0' || substr(v, 4);
  END IF;

  IF v !~ '^0[567][0-9]{8}$' THEN
    RETURN NULL;
  END IF;

  subscriber := substr(v, 3);
  IF subscriber = repeat(substr(subscriber, 1, 1), 8) THEN
    RETURN NULL;
  END IF;

  FOR i IN 2..8 LOOP
    previous_digit := substr(subscriber, i - 1, 1)::integer;
    current_digit := substr(subscriber, i, 1)::integer;
    IF current_digit <> previous_digit + 1 THEN
      is_ascending := false;
    END IF;
    IF current_digit <> previous_digit - 1 THEN
      is_descending := false;
    END IF;
  END LOOP;

  IF is_ascending OR is_descending THEN
    RETURN NULL;
  END IF;

  RETURN v;
END;
$function$;

CREATE OR REPLACE FUNCTION public.orders_validate_phone()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = 'public'
AS $function$
DECLARE
  normalized text;
BEGIN
  IF coalesce((
    SELECT s.features->>'phone_validation'
    FROM public.app_settings s
    WHERE s.id = 1
  ), 'true') = 'true' THEN
    normalized := public.normalize_dz_phone(NEW.phone);
    IF normalized IS NULL THEN
      RAISE EXCEPTION 'invalid_phone';
    END IF;
    NEW.phone := normalized;
  END IF;

  RETURN NEW;
END;
$function$;

CREATE TRIGGER orders_validate_phone
BEFORE INSERT ON public.orders
FOR EACH ROW
EXECUTE FUNCTION public.orders_validate_phone();