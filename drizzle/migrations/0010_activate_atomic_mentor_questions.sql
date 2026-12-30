-- Apply through the Lovable Cloud migration tool before deploying mentoria-chat.
-- User questions are immutable quota records; assistant messages keep their own paths.
DROP POLICY IF EXISTS "Users can insert own mentorship messages" ON public.mentorship_messages;
CREATE POLICY "Users can insert own assistant messages" ON public.mentorship_messages
FOR INSERT TO authenticated WITH CHECK (auth.uid() = professional_id AND role = 'assistant');
DROP POLICY IF EXISTS "Users can delete own mentorship messages" ON public.mentorship_messages;
CREATE POLICY "Users can delete own assistant messages" ON public.mentorship_messages
FOR DELETE TO authenticated USING (auth.uid() = professional_id AND role = 'assistant');

CREATE OR REPLACE FUNCTION public.claim_mentor_question(p_user_id uuid, p_content text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_limit integer;
  v_count integer;
  v_month timestamptz := date_trunc('month', now() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC';
BEGIN
  IF p_content IS NULL OR length(trim(p_content)) = 0 OR length(p_content) > 4000 THEN
    RAISE EXCEPTION 'Invalid question';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));
  v_limit := CASE WHEN public.has_active_paid_plan(p_user_id) OR EXISTS (SELECT 1 FROM public.pro_subscriptions WHERE user_id = p_user_id AND status IN ('active', 'trialing') AND (current_period_end IS NULL OR current_period_end > now())) THEN 50 ELSE 5 END;
  SELECT count(*) INTO v_count FROM public.mentorship_messages
  WHERE professional_id = p_user_id AND role = 'user' AND created_at >= v_month;
  IF v_count >= v_limit THEN
    RETURN jsonb_build_object('accepted', false, 'used', v_count, 'limit', v_limit);
  END IF;
  INSERT INTO public.mentorship_messages (professional_id, role, content)
  VALUES (p_user_id, 'user', p_content);
  RETURN jsonb_build_object('accepted', true, 'used', v_count + 1, 'limit', v_limit);
END;
$$;
REVOKE ALL ON FUNCTION public.claim_mentor_question(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_mentor_question(uuid, text) TO service_role;
