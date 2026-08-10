# Config & User-Targeting Checklist

Last updated: 2026-07-06
Status: proposed — not started (net-new; all items open)
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/config-and-user-targeting-strategy-2026-07-06.md`
Evidence: `.agents/reports/platform-and-devops/feature-flag-config-strategy-2026-07-06.md`
Companion artifact: https://claude.ai/code/artifact/5b5ae57b-381a-4315-bdd1-f1caa0f51afc
Related lanes (adopt, don't duplicate): `.agents/Scrolls/checklists/rbac-rls-resource-ownership-checklist.md`, `.agents/Scrolls/checklists/posthog-all-apps-implementation-checklist-2026-06-06.md`

Burn-down discipline: mark `- [x]` the moment an item lands with proof (file:line + which check passed); do not batch at the end. Use `- [~]` for partial/in-progress with a note on what's left.

North star: complete the one config resolution ladder (`user ?? tenant ?? tier ?? global`) and instrument it, so any user type can be **simulated**, **targeted**, **tuned live**, and **proven** via experiment. Ship the cheap high-value win (Phase 1 view-as) first; Phase 5 (localization) can run in parallel once Phase 0 lands.

## Phase 0 — Foundations & decisions (spec only; blocks everything else)

- [x] Write the resolver contract doc: canonical `resolve(key, identity)` = `user ?? tenant ?? tier ?? global`; each lever mapped to its layer. Landed as `.agents/Scrolls/architecture/adrs/adr-2026-07-06-config-resolution-ladder-and-user-targeting.md` Decision 1 (2026-07-06)
- [x] **Decision 1 — flag delivery:** set to strategy lean — extend homegrown flag record; PostHog for experiments only, no second vendor (ADR Decision 2; reversible) (2026-07-06)
- [x] **Decision 2 — per-user store shape:** set to JSON column mirroring `company_settings.feature_flags` (ADR Decision 3; reversible) (2026-07-06)
- [x] **Decision 3 — rule grammar scope for v1:** set to static attributes only (plan/role/region); behavioral deferred to 2.5 (ADR Decision 4; reversible) (2026-07-06)
- [x] **Decision 4 — localization priority:** decided — scaffold Phase 5 now as a gated deliverable (per the completion goal), slotted as a Layer-4b segment (ADR Decision 1; reversible) (2026-07-06)
- [x] **Verify the localization gap is real:** `rg -il 'next-intl|useTranslations|NEXT_LOCALE|i18next|createMiddleware' apps/ services/` → **0 hits**. Gap confirmed; Phase 5 stays greenfield (2026-07-06)
- [x] Confirm the flag record extension is non-breaking — reader audit complete: **two independent parsers** of `feature-flags.yml` (SDK `parseFeatureFlagsYaml` + `check-app-shell-data-readiness.mjs`, both key on `default:`); other readers = `workspaceRegistry`/`workspaceLaunchpad` (+tests), mobile `workspaceCards.ts`, SDK test. Constraint: new fields nested+optional so both `default:`-parsers ignore them (ADR Decision 5) (2026-07-06)
- [~] **Exit:** ADR authored with all four decisions locked to leans + reader audit + localization confirmation. **Human ratification of the ADR is still pending** (marked Proposed/reversible) — that approval is the one open item; everything else in Phase 0 is done (2026-07-06)

## Phase 1 — "View-as" simulation harness (low effort / high value)

- [x] Admin/QA-only control (`src/app/workspace/admin/view-as/page.tsx` + `POST api/admin/view-as/route.ts`) stamps a segment in one action: `wa_aas_operating_mode`, `wa_aas_user_cohort`, `wa_aas_feature_flag_overrides` (fully flow through existing resolution today), plus a new `wa_aas_view_as` cookie carrying `role`/`planTier`/`accessStatus`. **Handoff:** role/plan/accessStatus are stamped + read back by the UI but not yet consumed by `workspaceRegistry.ts` identity construction — folded into Phase 3 (2026-07-06)
- [x] Named-segment presets in `api/admin/view-as/shared.ts`: `viewer-starter`, `owner-enterprise`, `beta-alpha` (force-enables Solar), + `eu-locale` placeholder (disabled). QA picks a preset, not raw cookies (2026-07-06)
- [x] **Guardrail:** gated by `getAdminAccessContext()` (`platform.admin`, same gate as the flags admin route) + standalone `isPrivilegedViewAsAccess` predicate; wrapped in `withBrowserMutationProtection`. Tenant safety: cookie parser whitelists only 5 non-tenant fields (drops `organizationId`/`workspaceId`/etc.); roles can only impersonate downward (no `admin`/`platform-admin`). Non-privileged rejection + tenant-stripping + role-escalation-rejection all unit-tested (2026-07-06; 19/0 tests)
- [x] Persistent "Viewing as X" banner (`ViewAsBanner.tsx`) + one-click Exit (`ViewAsExitForm.tsx`), mounted via new `workspace/layout.tsx` across `/workspace/**` (SSR-safe, works without JS). NOTE: covers `/workspace/**` only, not `/launchpad`/`/profile` (root layout intentionally not edited — documented handoff) (2026-07-06)
- [~] **Verify:** privileged-gate test passes, exit-clears-state + preset-hop-leak symmetry unit-tested (19/0). **"Each preset renders the correct surface set" is runtime-gated** (needs a dev server) AND role/plan presets won't change surfaces until the Phase 3 resolver handoff lands. The cookie levers already in resolution (operating-mode/cohort/flag-overrides) are the live-verifiable ones (2026-07-06)
- [~] **Exit / success:** the UI achieves the "no hand-edited cookies" goal (one-click presets + exit). "Renders in < 1 min" is runtime-gated + pending the Phase 3 role/plan resolver wiring. Source-complete, runtime-deferred (2026-07-06)

## Phase 2 — Flag payloads + targeting rules + rollout (med effort / high value)

- [x] Extend the flag record shape `bool` → `{ enabled, payload?, rollout?, rules? }` (+ optional `owner/created/removeBy`) in `AppRegistryFeatureFlagEntry` + `parseFeatureFlagsYaml` as **nested inline-JSON** (indent-2 key + indent-4 `default:` preserved so the readiness parser is untouched); bare-boolean still parses to `{ enabled }`. Live catalog unchanged; new fields exercised only in test fixtures (2026-07-06; SDK 22 pass, check-types clean)
- [x] Resolver reads `payload`/evaluates `rules`/applies `rollout`: `applyFeatureFlagOverrides` now takes a `FeatureFlagEvaluationContext`, threads `flagPayload`, precedence **explicit boolean override → rules → rollout → default**; `createRegistryIdentityFromMicronautSession` builds `flagContext` (userId/plan/role) (2026-07-06)
- [x] Deterministic `rollout`: `featureFlagHash.ts` (new) — FNV-1a `rolloutBucket`/`isInRollout` on stable id + per-flag salt, never random; same id → stable bucket (unit-tested). Reused by Phase 4 (2026-07-06)
- [x] Rule grammar (plan/role/region only, Decision 3/4): `featureFlagRules.ts` (new) — `ruleMatches`/`evaluateFeatureFlag`; precedence vs overrides explicit (see above). Region works via explicit context; live region signal not yet sourced (see follow-up) (2026-07-06)
- [~] Extend admin API to set payloads/rollout/rules: `feature_flags_route.ts` now **validates + normalizes** a structured `flagDefinition` via the shared SDK validator (guards malformed input). **Durable persistence is NOT wired** — `companySettings.featureFlags` is boolean-typed; storing payload/rollout/rules needs the company-settings JSON contract (ADR Decision 3, backend/data lane). Validate-only for now (2026-07-06)
- [x] Flag-lifecycle hygiene: `check-feature-flag-hygiene.mjs` (new) — own regex reader for owner/created/removeBy; release flag >90d without `removeBy` fails; bare booleans exempt. CLI PASS on live catalog (0 release flags). **Follow-up:** not yet registered as `bun run quality:*` / CI (root package.json out of Phase-2 ownership) (2026-07-06)
- [x] **Verify:** value/payload passthrough, stable rollout bucket, plan/role/region rule targeting, and bare-boolean-unchanged all unit-tested; **coexistence proven** (same nested fixture → SDK reads new fields, readiness parser ignores them; readiness suite 13 pass). SDK 22/0, quality 21/0, hygiene CLI PASS, app→SDK boundary guard 0 violations (2026-07-06). NOTE: "changes with no deploy" proven at the resolution layer; the live no-deploy demo depends on the `[~]` durable-persistence item
- [x] **Exit / success:** remote-config payloads + deterministic gradual rollout + attribute targeting demonstrably work at the resolver/unit level; assignment is deterministic (experiment-ready for Phase 4). Durable admin persistence is the one open sub-item (2026-07-06)

## Phase 3 — Per-user config store + real-time tuning (med effort / med value)

- [ ] Add a `user_settings` JSON store mirroring the company-settings pattern (schema-migrator; mirror `V102__add_company_settings_feature_flags_json.sql`), one rung below tenant. Respect RLS/tenant isolation.
- [ ] Slot `user_settings` as Layer 5 in the resolver so `user` wins over `tenant ?? tier ?? global`.
- [ ] Build the write path (admin edit + user self-serve where appropriate).
- [ ] Add **event-driven cache invalidation** on write (tagged-storage pattern) so a change takes effect on the next request with no stale-cache window — not "wait for TTL."
- [ ] **Verify:** a per-user tuning change is visible on the next request, no redeploy, no stale window; a second user's row is unaffected (RLS-scoped).
- [ ] **Exit / success:** real-time per-user tuning works end-to-end with invalidation.

## Phase 4 — Experimentation (med effort / high value)

- [x] Experiment layer scaffolded on the capture wiring: `tracking/experiments.ts` (`assignExperimentVariant` reusing Phase 2's `rolloutBucket` — deterministic, never random) + `experimentExposure.ts` (`assignAndEmitExposure`) → `posthog.ts` maps exposure to canonical `$feature_flag_called`. Privacy defaults untouched. Measured even split (503/497 over 1000 ids) (2026-07-06; 31/0 tests). NOTE: a live PostHog project with matching experiment/variant keys must exist for these events to bind
- [~] Goal metric: `ExperimentGoalMetric` type + reference `checkoutCtaExperiment` (draft) with a declared conversion metric. **Significance readout is PostHog-side/offline** — not wired here (categorically can't be) (2026-07-06)
- [x] Guardrail documented: `tracking/experiments.README.md` — a flag with eyeballed metrics is NOT an experiment; requires pre-declared metric + significance before ship/kill. Links the ADR (2026-07-06)
- [~] Run one real experiment end-to-end: assignment→capture leg is unit-tested + deterministic; **capture→significance→decision needs a live PostHog project + real traffic over time — impossible headlessly.** Follow-up: session-level exposure dedupe (manual `$feature_flag_called` doesn't dedupe like `getFeatureFlag`) (2026-07-06)
- [~] **Verify:** assignment stability per user + even split + exposure shape + PostHog mapping all unit-verified (31/0). "Goal metric records" + "significance-tested decision on data" are runtime/external-gated (2026-07-06)
- [~] **Exit / success:** ≥1 significance-tested ship/kill decision — **runtime/external-gated** (live PostHog + traffic). Scaffold + guardrail complete; the decision itself cannot be produced in-session (2026-07-06)

## Phase 5 — Localization & regional routing (med effort / scoped; parallelizable after Phase 0)

- [x] Adopt `next-intl` (v4.13.1, installed) with the full cascade (URL prefix → `NEXT_LOCALE` cookie → `Accept-Language` → default) via `createIntlMiddleware(routing)`. Repo uses the Next 16 `proxy.ts` convention (no `middleware.ts`); integrated via `src/i18n/proxyIntegration.ts` + a minimal, guarded hook at the top of `src/app/proxy.ts` that only intercepts `/i18n-example` and leaves all other proxy logic untouched (2026-07-06)
- [x] Region hint = **suggestion only**: `src/i18n/regionLocaleHint.ts` reads the geo signal and sets a response header; the cascade result is never overridden (user can always override) (2026-07-06)
- [x] Locale slotted as a Layer-4b segment (ADR Decision 1) — documented so Phase 2 targeting / Phase 4 experiments can compose with it (2026-07-06)
- [x] Catalogs by namespace: `src/i18n/messages/{en,es}/{common,i18nExample}.json`; TS key type-safety via `src/i18n/global.d.ts` (2026-07-06)
- [~] **Verify:** files complete + coherent on disk, `next-intl` installed, proxy hook is additive/guarded (verified by read). **Runtime cascade + full app type-check NOT run** — app `check-types` is 430-errors-noisy + too slow to complete headlessly, and the cascade needs a running server. Static per-file verification deferred to a clean env (2026-07-06)
- [~] **Exit / success:** scaffold complete (config + cascade + region-hint + `[locale]/i18n-example` route + `LocaleSwitcher`); **"a surface renders localized" is runtime-gated** — needs a dev server. Terminal state = source-complete, runtime-deferred (matches the repo's keyboard-shortcuts precedent). NOTE: the Phase 5 agent stalled mid-stream at the reporting step; files were fully written before the stall (2026-07-06)

## Later (out of scope for v1 — do not start before Phases 2+4 land)

- [ ] ML personalization: swap the rules decision module for a model once rules + experiments + behavioral micro-segments exist. Track as a separate lane when reached.

## Cross-cutting success metrics (from the strategy)

- [ ] Simulation: any named segment renders in < 1 min, zero manual cookie edits (Phase 1).
- [ ] Targeting: a config value changes server-side with no deploy; gradual rollout observable at 10/50/100% (Phase 2).
- [ ] Real-time tuning: per-user change visible next request, no stale-cache window (Phase 3).
- [ ] Experimentation: ≥1 ship/kill decision on a significance-tested metric (Phase 4).
- [ ] Hygiene: zero release flags > 90 days old without a removal ticket (Phase 2 check).
