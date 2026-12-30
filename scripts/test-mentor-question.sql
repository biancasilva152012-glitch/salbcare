-- Regression check for the live database. All fixtures are rolled back.
BEGIN;
DO $$
DECLARE
  v_user uuid := gen_random_uuid();
  v_quota jsonb;
  v_status text;
  i integer;
BEGIN
  PERFORM set_config('request.jwt.claim.role', 'service_role', true);
  IF NOT has_function_privilege('service_role', 'public.claim_mentor_question(uuid,text)', 'EXECUTE')
    OR has_function_privilege('authenticated', 'public.claim_mentor_question(uuid,text)', 'EXECUTE')
    OR has_function_privilege('anon', 'public.claim_mentor_question(uuid,text)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Question claiming must be service-only';
  END IF;
  FOR i IN 1..5 LOOP
    v_quota := public.claim_mentor_question(v_user, 'Pergunta fictícia de teste');
    IF v_quota <> jsonb_build_object('accepted', true, 'used', i, 'limit', 5) THEN
      RAISE EXCEPTION 'Free quota mismatch: %', v_quota;
    END IF;
  END LOOP;
  v_quota := public.claim_mentor_question(v_user, 'Pergunta bloqueada de teste');
  IF v_quota <> jsonb_build_object('accepted', false, 'used', 5, 'limit', 5) THEN
    RAISE EXCEPTION 'Free sixth question was not blocked: %', v_quota;
  END IF;
  IF (SELECT count(*) FROM public.mentorship_messages WHERE professional_id = v_user) <> 5 THEN
    RAISE EXCEPTION 'Accepted questions must be saved exactly once';
  END IF;
  FOREACH v_status IN ARRAY ARRAY['trialing', 'active'] LOOP
    v_user := gen_random_uuid();
    INSERT INTO public.pro_subscriptions (user_id, plan, status, current_period_end)
      VALUES (v_user, 'monthly', v_status, now() + interval '7 days');
    FOR i IN 1..50 LOOP
      v_quota := public.claim_mentor_question(v_user, 'Pergunta fictícia de teste');
      IF v_quota <> jsonb_build_object('accepted', true, 'used', i, 'limit', 50) THEN
        RAISE EXCEPTION 'Pro % quota mismatch: %', v_status, v_quota;
      END IF;
    END LOOP;
    v_quota := public.claim_mentor_question(v_user, 'Pergunta bloqueada de teste');
    IF v_quota <> jsonb_build_object('accepted', false, 'used', 50, 'limit', 50) THEN
      RAISE EXCEPTION 'Pro % 51st question was not blocked: %', v_status, v_quota;
    END IF;
    IF (SELECT count(*) FROM public.mentorship_messages WHERE professional_id = v_user) <> 50 THEN
      RAISE EXCEPTION 'Blocked questions must not create history entries';
    END IF;
  END LOOP;
END;
$$;
ROLLBACK;
