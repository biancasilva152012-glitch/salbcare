DROP POLICY IF EXISTS "Paid pros insert own pro appointments" ON public.pro_appointments;
CREATE POLICY "Paid pros insert own pro appointments" ON public.pro_appointments AS RESTRICTIVE
FOR INSERT TO authenticated WITH CHECK (public.has_active_paid_plan(auth.uid()) OR public.has_active_pro(auth.uid()));