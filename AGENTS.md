
- Static blog articles in src/pages/blog are indexable (no noindex) because the blog exists to bring organic traffic; dynamic journal pages keep their own setting.
- Onboarding (/primeiros-passos) is 2 optional steps; work modes are stored in profiles.work_modes (text[]). Why: value in under 60 seconds, profile details are filled later.
- Agenda and Patients open their create dialog on ?novo=1. Why: onboarding and dashboard shortcuts deep-link into first actions.
- Keep the public financial diagnostic isolated from account financial records; reuse the calculation hook for the UI and client-generated PDF. Why: visitors must get consistent results without changing existing account flows.
- Never send diagnostic values to analytics; track only funnel event names and step numbers. Why: financial inputs remain private to the device.
- Keep the mentor's investment education boundaries in its server-side policy module and append them after general prompt examples. Why: educational questions must remain available without financial records, while trading advice and promised returns stay excluded.
- Preserve only allowlisted UTM attribution in session storage and on public funnel links. Why: Instagram acquisition remains measurable without propagating financial inputs or changing authentication.

- The financial education blog uses a static shared catalog and article template under /blog; preserve existing /journal routes. Why: one catalog keeps cards, dates, reading time and sitemap synchronized without changing the editorial journal.
- /diagnostico and /financeiro render the same public reserve diagnostic, using a self-referencing canonical. Why: campaign links must reach the reserve tool without changing account finance or its calculations.

- Only the public diagnostic and its dedicated result route bypass account protection in the main platform flow; other modules require authentication. Why: visitors can inspect their own result without opening account records.

- Completed guest diagnostics are imported after validated authentication into owner-scoped financial_diagnostics; existing account answers require an explicit replacement choice. Why: cross-device recovery must not overwrite prior data or trust a caller-supplied owner.
- Pro checkout and the verified Stripe webhook use the shared server-side Pro price allowlist. Why: trial activation and cancellation must recognize the same current and legacy subscriptions without changing prices.

- Mentor user questions are claimed and stored atomically by the service-only claim_mentor_question RPC; clients write user messages only for the legacy function without the atomic header. Why: concurrent requests and deletions must not bypass the monthly product quota.
- Mentor limits are shared through supabase/functions/_shared/mentorQuota.ts, with matching constants in the claim RPC. Why: paid/trial and free entitlements must stay aligned across the screen and server.
