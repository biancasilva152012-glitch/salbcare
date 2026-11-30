CREATE OR REPLACE FUNCTION public.guard_professionals_billing_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF public.is_privileged_writer() THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.plan := NULL; NEW.billing := NULL; NEW.subscription_status := NULL;
    NEW.subscription_id := NULL; NEW.stripe_customer_id := NULL;
    RETURN NEW;
  END IF;
  NEW.plan := OLD.plan; NEW.billing := OLD.billing;
  NEW.subscription_status := OLD.subscription_status;
  NEW.subscription_id := OLD.subscription_id;
  NEW.stripe_customer_id := OLD.stripe_customer_id;
  RETURN NEW;
END; $$;
DROP TRIGGER IF EXISTS guard_professionals_billing_fields ON public.professionals;
CREATE TRIGGER guard_professionals_billing_fields BEFORE INSERT OR UPDATE ON public.professionals
FOR EACH ROW EXECUTE FUNCTION public.guard_professionals_billing_fields();

CREATE OR REPLACE FUNCTION public.has_active_paid_plan(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT public.has_role(_user_id, 'admin'::public.app_role)
  OR EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.user_id = _user_id
      AND (
        p.payment_status IN ('active','trialing')
        OR (p.trial_start_date IS NOT NULL AND p.trial_start_date > now() - interval '7 days')
      )
  );
$$;

DROP POLICY IF EXISTS "Pro owners update own partner card" ON public.local_partners;
CREATE POLICY "Pro owners update own partner card" ON public.local_partners FOR UPDATE TO authenticated
USING (auth.uid() = owner_user_id)
WITH CHECK (auth.uid() = owner_user_id AND (public.has_active_pro(auth.uid()) OR is_published = false));

CREATE OR REPLACE FUNCTION public.guard_digital_documents_signed()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF public.is_privileged_writer() THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN NEW.signed_icp := false;
  ELSE NEW.signed_icp := OLD.signed_icp; END IF;
  RETURN NEW;
END; $$;
DROP TRIGGER IF EXISTS guard_digital_documents_signed ON public.digital_documents;
CREATE TRIGGER guard_digital_documents_signed BEFORE INSERT OR UPDATE ON public.digital_documents
FOR EACH ROW EXECUTE FUNCTION public.guard_digital_documents_signed();