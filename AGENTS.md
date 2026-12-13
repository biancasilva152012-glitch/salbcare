
- Static blog articles in src/pages/blog are indexable (no noindex) because the blog exists to bring organic traffic; dynamic journal pages keep their own setting.
- Onboarding (/primeiros-passos) is 2 optional steps; work modes are stored in profiles.work_modes (text[]). Why: value in under 60 seconds, profile details are filled later.
- Agenda and Patients open their create dialog on ?novo=1. Why: onboarding and dashboard shortcuts deep-link into first actions.
- Keep the public financial diagnostic isolated from account financial records; reuse the calculation hook for the UI and client-generated PDF. Why: visitors must get consistent results without changing existing account flows.
- Never send diagnostic values to analytics; track only funnel event names and step numbers. Why: financial inputs remain private to the device.
- Keep the mentor's investment education boundaries in its server-side policy module and append them after general prompt examples. Why: educational questions must remain available without financial records, while trading advice and promised returns stay excluded.
- Preserve only allowlisted UTM attribution in session storage and on public funnel links. Why: Instagram acquisition remains measurable without propagating financial inputs or changing authentication.

- The financial education blog uses a static shared catalog and article template under /blog; preserve existing /journal routes. Why: one catalog keeps cards, dates, reading time and sitemap synchronized without changing the editorial journal.
- /diagnostico and /financeiro render the same public reserve diagnostic, using a self-referencing canonical. Why: campaign links must reach the reserve tool without changing account finance or its calculations.

- Guest access is restricted to explicitly allowlisted pages with local guest variants; all account-backed pages keep sign-in protection. Why: the diagnostic can open a usable free experience without granting anonymous access to account records.
