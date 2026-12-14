CREATE TABLE public.financial_diagnostics (
 user_id uuid PRIMARY KEY DEFAULT auth.uid(),
 answers jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT financial_diagnostics_answers_object CHECK (jsonb_typeof(answers) = 'object' AND octet_length(answers::text) <= 100000)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.financial_diagnostics TO authenticated;
GRANT ALL ON public.financial_diagnostics TO service_role;
ALTER TABLE public.financial_diagnostics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own diagnostic" ON public.financial_diagnostics FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Create own diagnostic" ON public.financial_diagnostics FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Update own diagnostic" ON public.financial_diagnostics FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Delete own diagnostic" ON public.financial_diagnostics FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);
CREATE TRIGGER financial_diagnostics_updated_at BEFORE UPDATE ON public.financial_diagnostics FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();