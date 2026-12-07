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
          OR EXISTS (
            SELECT 1 FROM public.pro_subscriptions s
            WHERE s.user_id = _user_id
              AND s.status IN ('active','trialing')
              AND (s.current_period_end IS NULL OR s.current_period_end > now())
          )
        )
    )
  );
$$;