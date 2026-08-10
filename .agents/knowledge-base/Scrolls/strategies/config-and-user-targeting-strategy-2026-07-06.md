# Config & User-Targeting Strategy

Last updated: 2026-07-06
Status: proposed strategy (end-state architecture + phased plan)
Owner lane: app-shell platform (registry/resolver) + per-app frontend + data/schema (per-user store, RLS)
Evidence base: `.agents/reports/platform-and-devops/feature-flag-config-strategy-2026-07-06.md` (full have-vs-gap findings, file paths)
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/config-and-user-targeting-checklist-2026-07-06.md`
Companion artifact: https://claude.ai/code/artifact/5b5ae57b-381a-4315-bdd1-f1caa0f51afc
Related lanes: `.agents/Scrolls/checklists/rbac-rls-resource-ownership-checklist.md` (role/RLS backstop), `.agents/Scrolls/checklists/posthog-all-apps-implementation-checklist-2026-06-06.md` (analytics capture; experiments are the extension this strategy needs)

## Goal — the north star

Give the business **one config resolution stack** that can shape any user's experience along a spectrum from "everyone gets this" to "this one user, tuned live" — and a **measurement loop** that proves which experience is actually best rather than eyeballing it. Concretely, land the ability to:

1. **Simulate** any user type (role × plan × cohort × locale) from a single "view-as" control, so QA and product can walk every segment's experience without hand-editing session state.
2. **Target** features and config values by rule (plan, region, behavior) with gradual/percentage rollout — not just binary company-wide on/off.
3. **Tune** per-user config from a database row in real time, with cache invalidation, no redeploy.
4. **Prove** a variant is measurably better via real experiments (deterministic assignment, goal metric, significance), reusing the PostHog wiring already present.

The unifying idea: **flags, remote config, multi-tenant settings, localization, and personalization are one resolution ladder, not five systems.** Everything below is about completing and instrumenting that one ladder.

## Why now — where the repo actually stands (2026-07-06)

The homegrown flag + registry system is real and load-bearing, but it stops exactly where "test different user types well" begins:

- **Have (🟢):** YAML flag catalog (`services/App-Shell/platform/app-registry/feature-flags.yml`), resolver (`apps/app-shell-app/src/lib/workspaceRegistry.ts` — `effectiveEnabled = app.enabled && flagEnabled`), per-company flags (`companySettings.featureFlags`, `V102__add_company_settings_feature_flags_json.sql` + admin API), release-cohort profiles (`operating-mode/shared.ts`: labs/prod × alpha/beta, 4 `RELEASE_CONTROL_PROFILES`), role bundles (`authorization-policy.json`, mirrored in `AccessModels.kt`), plan tiers (`entitlements.ts`), RLS across ~751 tables.
- **Session-scoped levers already usable today:** cookies `wa_aas_feature_flag_overrides`, `wa_aas_operating_mode`, `wa_aas_user_cohort`; session `role`/`organizationRole`/`workspaceRole`; `planTier`/`accessStatus`.
- **The blocking limitations:**
  - Flags are **binary on/off** per company or cookie — **no payloads (remote config values), no percentage rollout, no targeting-rule engine.**
  - **No durable per-user config store** — individual overrides are session cookies only; no invalidation/push path.
  - **PostHog is analytics-capture only** (`tracking/providers/posthog.ts`); `getFeatureFlag`/experiments unused — so there is **no experimentation**, the half that turns "we toggled it" into "we proved it."
  - **No localization / regional routing** surfaced anywhere (i18n greenfield). *Caveat: absence-of-evidence; confirm before treating as settled.*
  - **No personalization engine** (rules or ML); segmentation is static attributes only.

## Guiding principles this strategy encodes

1. **One ladder, one resolver, most-specific-wins.** Resolution order is explicit and single-sourced: `user ?? tenant ?? tier ?? global`. Every capability (flag, config value, locale, personalization decision) flows through the same resolve step — no parallel bespoke lookups.
2. **Default to the top of the ladder.** Keep values static/global unless there is a concrete reason they must vary. Every rung down (tenant → user) costs a lookup and adds a place for state to drift. Promote deliberately, not by habit.
3. **Deterministic assignment from day one.** Percentage rollouts and variants hash a **stable user id**, never random — because random assignment silently breaks any experiment layered on top later. Build the rollout primitive experiment-ready even before experiments ship.
4. **Flags decide *who*, remote config tunes *values*, experiments decide *which won*.** Keep these conceptually distinct even though they share delivery. A flag with eyeballed metrics is not an experiment; treat that anti-pattern as a bug.
5. **Simulation before instrumentation.** The cheapest, highest-value win — a "view-as" harness over existing levers — ships first and needs no new backend.
6. **Rules before ML.** Personalization starts as a rules tier on top of flag targeting (eligibility → decision → override/test), reusing the resolver. ML is a later swap-in of the decision module, not a prerequisite.
7. **Locale is just a segment.** Localization slots in as a Layer-4 targeting dimension via the standard cascade (URL prefix → `NEXT_LOCALE` cookie → `Accept-Language` → default), not a separate config system.
8. **Every release flag has a death date.** A flag older than 90 days with no removal ticket triggers review; stale flags are invisible complexity and a guardrail concern.
9. **Real-time means invalidated, not just re-read.** Per-user tuning pairs every write with an event-driven cache bust (tagged-storage pattern) so changes are zero-downtime and don't wait on cache TTL.
10. **RLS stays the backstop.** Config/targeting decides *experience*; RLS decides *data access*. Never let a flag become the only thing standing between a tenant and another tenant's data.

## End-state architecture — the completed ladder

```
Layer 1  Static app-wide      build-time defaults        (have)  feature-flags.yml default:, SHELL_APPS
Layer 2  Environment/remote    per-env + runtime payload  (grow)  env/registry.mjs  +  fetched remote-config payloads
Layer 3  Tenant/company        per-org overrides          (have)  companySettings.featureFlags, plan-tier table (make explicit)
Layer 4  Cohort/role/segment   group targeting + locale   (grow)  RELEASE_CONTROL_PROFILES, roles, plan, + rules engine + locale
Layer 5  Per-user/db-driven    live-tuned individual      (build) user_settings row + event-driven cache bust
         ─────────────────────────────────────────────────────────
         resolve(user ?? tenant ?? tier ?? global)  →  one value / variant / decision
         experimentation wraps the resolver: variant flags + goal metric + significance (PostHog)
```

**Key component changes:**
- **Flag record** grows from `bool` → `{ enabled, payload?, rollout?, rules? }`. `payload` unlocks remote config; `rollout` (deterministic % on stable id) unlocks gradual release; `rules` unlocks targeting + the personalization decision tier.
- **`user_settings`** JSON store mirrors the company-settings pattern one rung lower; slotted as Layer 5 in the resolver.
- **Personalization module** = eligibility (who qualifies) → decision (rules now, model later) → override/test (force + measure a variant), all reading the same resolver.
- **Experiment layer** = PostHog variant flags + declared goal metric, reusing existing capture wiring.

## Phased plan

### Phase 0 — Foundations & decisions (spec only)
- Write the resolver contract: canonical `resolve(key, identity)` with order `user ?? tenant ?? tier ?? global`; document where each existing lever plugs in.
- **Decisions to lock (see below)** before code: build-vs-buy for flag delivery, per-user store shape, experiment tooling.
- Confirm the localization gap is real (search for any i18n before committing greenfield).
- **Exit:** approved resolver contract + companion checklist created under `.agents/Scrolls/checklists/`.

### Phase 1 — "View-as" simulation harness  ·  low effort / high value
- One control (admin/QA only) that stamps `wa_aas_operating_mode`, `wa_aas_user_cohort`, `wa_aas_feature_flag_overrides`, and an impersonated role/plan onto the session.
- Pure reuse of existing levers; no backend change.
- **Exit / success:** QA can render viewer-on-starter, owner-on-enterprise, beta/alpha, (and later EU-locale) in under a minute each, no hand-edited cookies. **Guardrail:** harness is gated to privileged roles and never ships enabled to end users.

### Phase 2 — Flag payloads + targeting rules + rollout  ·  med effort / high value
- Extend flag record to `{ enabled, payload?, rollout?, rules? }`; teach the resolver to read them.
- Deterministic hashing on stable user id for `rollout`.
- Simple rule grammar (plan, role, region, later behavior) for `rules`.
- **Exit / success:** a value (not just a boolean) can be changed server-side without deploy; a feature can go to 10%→50%→100%; a rule like "enterprise + EU" targets correctly. Unlocks remote config **and** the personalization decision tier at once.

### Phase 3 — Per-user config store + real-time tuning  ·  med effort / med value
- Add `user_settings` JSON row (mirror company pattern) as Layer 5; write path + admin/self edit.
- Event-driven cache invalidation on write.
- **Exit / success:** an individual preference/tuning change takes effect on the next request with no stale-cache window and no redeploy.

### Phase 4 — Experimentation  ·  med effort / high value
- Turn on PostHog experiments: variant flags (deterministic assignment from Phase 2), a declared goal metric, significance readout.
- **Exit / success:** at least one real experiment runs end-to-end (assignment → capture → significance) and a ship decision is made on the metric, not a hunch.

### Phase 5 — Localization & regional routing  ·  med effort / scoped (parallelizable)
- `next-intl` (note Next 16 `middleware.ts` → `proxy.ts`) with cascade URL prefix → `NEXT_LOCALE` cookie → `Accept-Language` → default; edge geo header to *suggest* not force a locale.
- Slot locale as a Layer-4 segment so it composes with targeting/experiments.
- Independent of Phases 1–4; can run in parallel once Phase 0 lands.

### Later — ML personalization (out of scope for v1)
- Swap the rules decision module for a model ("73% likely to convert on B") once rules + experiments + behavioral micro-segments exist. Not before.

## Decisions to make (blocking Phase 0)

1. **Flag delivery: extend homegrown vs adopt a vendor.** The homegrown system already fits the repo; extending it (Phase 2) keeps ownership and avoids an SDK. A vendor (LaunchDarkly/Flagsmith/GrowthBook/PostHog flags) buys targeting/rollout/experiments off the shelf. **Lean:** extend homegrown for the config ladder; use **PostHog** for the experiment layer (already wired for capture) rather than a second flag vendor. Confirm.
2. **Per-user store shape.** JSON column (fast, mirrors company pattern) vs typed columns (queryable, migration-heavy). **Lean:** JSON column for parity + speed; promote hot keys to columns later if query needs arise.
3. **Rule grammar scope for v1.** Static attributes only (plan/role/region) vs include behavioral signals ("viewed pricing 3×"). **Lean:** static first in Phase 2; behavioral micro-segments as a Phase 2.5 add-on.
4. **Localization priority.** Ship in parallel (Phase 5) or defer until a concrete multi-region/multi-language need exists. **Lean:** confirm the gap, then defer unless there's a real locale requirement — don't build i18n speculatively.

## Risks & trade-offs

- **Ladder sprawl:** if teams push values to lower rungs by default, every request grows lookups and drift surface. Mitigated by Principle 2 (default to top) enforced in review.
- **Flag rot:** targeting makes flags stickier; without the 90-day death-date discipline (Principle 8) the catalog becomes unauditable.
- **Random-assignment trap:** shipping Phase 2 rollout with non-deterministic assignment quietly poisons Phase 4 experiments. Deterministic hashing is non-negotiable, not a Phase 4 concern.
- **Simulation leakage:** the view-as harness must never reach end users or cross tenant boundaries — gate to privileged roles, keep RLS as the hard backstop (Principle 10).
- **Localization false-start:** the greenfield claim rests on absence of evidence; a hidden i18n layer would change Phase 5 scope. Verify in Phase 0.

## Success metrics

- **Simulation:** time to render any named segment's experience < 1 min, zero manual cookie edits.
- **Targeting:** a config value changed server-side reaches users with no deploy; a gradual rollout observable at 10/50/100%.
- **Real-time tuning:** per-user change visible on next request with no stale-cache window.
- **Experimentation:** ≥1 ship/kill decision made on a significance-tested metric.
- **Hygiene:** zero release flags older than 90 days without a removal ticket.

## Repo hygiene

Execution is tracked in the companion checklist: `.agents/knowledge-base/Scrolls/checklists/config-and-user-targeting-checklist-2026-07-06.md` (phase-by-phase, burn-down discipline). Adopt — don't duplicate — the RBAC/RLS and PostHog checklists noted in the header for their overlapping surface.
