
- Static blog articles in src/pages/blog are indexable (no noindex) because the blog exists to bring organic traffic; dynamic journal pages keep their own setting.
- Onboarding (/primeiros-passos) is 2 optional steps; work modes are stored in profiles.work_modes (text[]). Why: value in under 60 seconds, profile details are filled later.
- Agenda and Patients open their create dialog on ?novo=1. Why: onboarding and dashboard shortcuts deep-link into first actions.
- Keep the public financial diagnostic isolated from account financial records; reuse the calculation hook for the UI and client-generated PDF. Why: visitors must get consistent results without changing existing account flows.
- Never send diagnostic values to analytics; track only funnel event names and step numbers. Why: financial inputs remain private to the device.
- Keep the mentor's investment education boundaries in its server-side policy module and append them after general prompt examples. Why: educational questions must remain available without financial records, while trading advice and promised returns stay excluded.
- Preserve only allowlisted UTM attribution in session storage and on public funnel links. Why: Instagram acquisition remains measurable without propagating financial inputs or changing authentication.
