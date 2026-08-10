# Lead Caravan survey question index — 2026-07-21

Every question across the three Lead Caravan surveys, after the field-type tier
rollout. Source of truth: `libraries/forms-schema/src/quiz-configs/*.ts` →
`bun run forms:generate` vendors `<key>.quiz.json` into
`sites/leadcarvan/src/generated/` (site, build-time embed) and
`services/App-Shell/app-shell/src/main/resources/forms/` (backend re-score).
Rendered by `sites/leadcarvan/public/quiz-engine.js` via `QuizModule.astro`.
Routes: `/quiz/readiness`, `/quiz/package-fit`, `/quiz/niche-fit` (hub: `/surveys`).

Scoring contract: single-choice weighted options; backend
(`LeadCaravanModuleScoring.kt`) re-scores from the same JSON and silently skips
non-option answers. Branch (`showIf`) steps are **weight-0 by invariant**
(`libraries/forms-schema/src/quiz-branching.test.ts`).

## readiness — Lead-Gen Readiness Scorecard (diagnostic, max 18, grades A–D)

| Step id | Question | Control | Weights |
| --- | --- | --- | --- |
| `lead_flow` | How predictable is your lead flow today? | cards ×4 | 0–3 |
| `speed_to_lead` | How fast does a new lead hear back from you? | **slider** ×4 | 0–3 |
| `tracking` | Can you attribute revenue back to a channel? | cards ×4 | 0–3 |
| `crm_usage` | How is your CRM actually used? | cards ×4 | 0–3 |
| `conversion_visibility` | Do you know your landing page conversion rate? | cards ×4 | 0–3 |
| `nurture` | What happens to leads that don't buy right away? | cards ×4 | 0–3 |

Buckets: 0–6 D "Leaky funnel" · 7–11 C · 12–15 B · 16–18 A.

## package-fit — Which package fits you? (matcher, max 15)

| Step id | Question | Control | Weights |
| --- | --- | --- | --- |
| `budget` | What's your monthly marketing budget? | **slider** ×4 | 0–3 |
| `volume` | How many leads do you handle each month? | cards ×4 | 0–3 |
| `team` | Who would run this internally? | cards ×4 | 0–3 |
| `goal` | What do you want most right now? | cards ×4 | 0–3 |
| `timeline` | How soon do you want to start? | cards ×4 | 0–3 |

Buckets: 0–4 Launch Kit · 5–10 Growth · 11–15 Custom.

## niche-fit — Find your funnel playbook (playbook, max 12, segmented by industry)

| Step id | Question | Control | Weights | Branch |
| --- | --- | --- | --- | --- |
| `industry` | Which best describes your business? | cards ×5 | 0 (segment key) | — |
| `solar_bill` | What does your typical customer pay for electricity monthly? | **slider** ×4 | 0 | `showIf industry=solar` |
| `trade` | Which trade is closest to your work? | cards ×7 (hvac/roofing/plumbing/electrical/landscaping/cabinetry/other) | 0 | `showIf industry=home_services` |
| `firm_type` | Which best fits your firm? | cards ×4 (real_estate/ma_advisory/agency_consulting/other) | 0 | `showIf industry=professional` |
| `commerce_type` | What do you sell? | cards ×4 (digital_products/supplements/physical_goods/mixed) | 0 | `showIf industry=ecommerce` |
| `ticket` | What's your average sale worth? | cards ×4 | 0–3 | — |
| `sales_motion` | How do deals usually close? | cards ×4 | 0–3 | — |
| `maturity` | How dialed-in is your current lead gen? | cards ×4 | 0–3 | — |
| `growth_intent` | What's your growth intent this year? | cards ×4 | 0–3 | — |

Buckets: 0–4 Starter · 5–8 Specialist · 9–12 Market-leader. Segments
(`segmentBy: industry`) personalize recommendation/pattern/bottleneck copy only.
Branch answers persist to the CRM as weight-0 qualification (`answers[step.id]`),
mapping directly to the `/niches` catalog (solar, hvac, roofing, plumbing,
electrical, landscaping, cabinetry, real estate, M&A, digital product, supplement).

## Email gate (all three surveys)

`lead-contact-fields.ts`: name (text, req) · email (email, req, dedupe key) ·
company (text) · phone (phone). Gate renderer (`quiz-engine.js fieldInput`) now
renders **every** declared `FieldType`.

## Field-type capability matrix (post-rollout)

- Tier 1 (schema-declared, now rendered by the quiz gate): `text, textarea,
  email, phone, url, number, select, radio, checkbox, rating (1–5), nps (0–10)`.
- Tier 2 (new in `field-schema.ts` + `validators.ts`): `date` (real ISO date),
  `currency` ($/comma-tolerant numeric), `range` (bounded slider).
- Tier 3 (quiz steps, `quiz-schema.ts`): `presentation: "cards" | "slider"`,
  `showIf: {stepId, values}` branching (weight-0 invariant, answer pruning on
  submit). Backend Serde ignores both fields; scoring is unaffected by design.
- Not yet supported anywhere: multi-select **scored** quiz steps and file
  upload — both need backend scoring/storage changes first.

## Drift gates

- `bun run forms:check` — vendored JSON vs configs (CI).
- `libraries/forms-schema` `bun test` — scoring vectors + branching invariants.
- Backend jar must be rebuilt (`bun run backend:rebuild-restart`) after config
  changes so the vendored resources match what the site renders.
