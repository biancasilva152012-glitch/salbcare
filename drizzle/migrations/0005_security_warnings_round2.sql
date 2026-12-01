CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT (auth.role() = 'service_role' OR current_user IN ('postgres','supabase_admin') OR _user_id = auth.uid()
          OR EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'))
     AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE OR REPLACE FUNCTION public.has_active_paid_plan(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT (auth.role() = 'service_role' OR _user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role))
  AND (
    public.has_role(_user_id, 'admin'::public.app_role)
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.user_id = _user_id
        AND p.payment_status <> 'suspended'
        AND (p.suspended_until IS NULL OR p.suspended_until <= now())
        AND (
          p.payment_status IN ('active','trialing')
          OR (p.trial_start_date IS NOT NULL AND p.trial_start_date > now() - interval '7 days')
        )
    )
  );
$$;

CREATE OR REPLACE FUNCTION public.has_active_pro(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT (auth.role() = 'service_role' OR _user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role))
  AND (
    public.has_role(_user_id, 'admin'::public.app_role)
    OR EXISTS (
      SELECT 1 FROM public.pro_subscriptions s
      WHERE s.user_id = _user_id
        AND s.status IN ('active', 'trialing')
        AND (s.current_period_end IS NULL OR s.current_period_end > now())
    )
  );
$$;

REVOKE EXECUTE ON FUNCTION public.check_email_user_type(text) FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Paid pros insert own pro appointments" ON public.pro_appointments;
CREATE POLICY "Paid pros insert own pro appointments" ON public.pro_appointments AS RESTRICTIVE
FOR INSERT TO authenticated WITH CHECK (public.has_active_paid_plan(auth.uid()));