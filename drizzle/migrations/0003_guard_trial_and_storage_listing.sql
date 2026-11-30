CREATE OR REPLACE FUNCTION public.guard_profiles_billing_fields()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF public.is_privileged_writer() THEN
    RETURN NEW;
  END IF;

  NEW.plan := OLD.plan;
  NEW.payment_status := OLD.payment_status;
  NEW.verification_status := OLD.verification_status;
  NEW.directory_grandfathered := OLD.directory_grandfathered;
  NEW.stripe_account_id := OLD.stripe_account_id;
  NEW.trial_start_date := OLD.trial_start_date;
  RETURN NEW;
END;
$function$;

DROP POLICY IF EXISTS "Public read access for professional assets" ON storage.objects;
DROP POLICY IF EXISTS "Public can read testimonials bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public read blog-images" ON storage.objects;