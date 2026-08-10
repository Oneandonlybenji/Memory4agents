# Config & Feature-Flag Strategy — WA-AAS

**Date:** 2026-07-06
**Scope:** Feature flags, remote config, multi-tenant config, database-driven user config, localization/regional routing, and personalization — mapped onto what the repo has, what's missing, and how to use it to test different user types.
**Basis:** Read-only sweep of `services/App-Shell/platform/app-registry`, `apps/app-shell-app`, and the `env/` layer, plus current external practice (sources at end).

---

## The mental model: one resolution ladder

Feature flags, remote config, multi-tenant settings, localization, and personalization are **not five separate systems**. They're **one resolution ladder** that answers a single question: *for this user, right now, what should the software do?*

A value is resolved by walking from the **most general** layer down to the **most specific**, and **the most specific match wins**. Static app config sets the floor; a per-user database row overrides everything above it. "Real-time tuning" just means the lower, more-specific rungs are editable at runtime instead of baked into a build.

| Layer | Scope | Status | In the repo |
|---|---|---|---|
| **1 · Static app-wide config** | Everyone; baked in | 🟢 Live | flag `default:` values in `feature-flags.yml`, `SHELL_APPS` manifest, tsconfig/boundaries. Changing it = deploy. |
| **2 · Environment / remote config** | Per-environment | 🟡 Partial | `env/` layer (`registry.mjs` single source, `env:run` target injection). True *remote* config (fetch-at-runtime payloads) is the gap. |
| **3 · Tenant / company config** | Per-organization | 🟢 Live | `companySettings.featureFlags` in a JSON column (`V102` migration) + plan-tier entitlements. |
| **4 · Cohort / role / segment** | Group-level | 🟢 Live | `RELEASE_CONTROL_PROFILES` (labs/prod × alpha/beta), role bundles, plan tiers. **Main "user type" dial today.** |
| **5 · Per-user / db-driven config** | One user; live | 🟡 Partial | Session cookie overrides (`wa_aas_feature_flag_overrides`) exist; durable per-user store + personalization engine are the gap. |

Resolution order: `user ?? tenant ?? tier ?? global`.

---

## What's already wired — the levers

You are **not starting from zero**. There's a real, homegrown, config-driven flag + registry system. These are the concrete inputs you can vary **today** to make one session behave like a different user type — no vendor SDK required.

| Lever | Where it lives | What it flips | Scope |
|---|---|---|---|
| `wa_aas_feature_flag_overrides` cookie | `featureFlagOverrides.ts` | Any `*.enabled` app flag, JSON bool map | 🟢 Session |
| `wa_aas_operating_mode` + `wa_aas_user_cohort` | `operating-mode/shared.ts` | 1 of 4 release profiles (labs/prod × alpha/beta) | 🟢 Session |
| `companySettings.featureFlags` | `V102` migration + admin API | Persisted per-company flag overrides | 🟢 Tenant |
| Session `role` / `organizationRole` / `workspaceRole` | `authorization-policy.json` | Surface visibility per role bundle (owner…viewer) | 🟢 User |
| `planTier` + `accessStatus` | `entitlements.ts` | Entitlement-gated apps (Projects, Creative) | 🟢 Tenant |
| Registry resolution | `workspaceRegistry.ts` | `effectiveEnabled = app.enabled && flagEnabled`, then filtered by `accessGranted` | 🟢 All |

**Supporting details from the sweep:**
- Flag catalog (source of truth): `services/App-Shell/platform/app-registry/feature-flags.yml`, with sibling `apps.yml`, `permissions.yml`, `navigation.yml`, `authorization-policy.json`.
- Loader/resolver: `apps/app-shell-app/platform/app-shell-sdk/src/index.ts` (`parseFeatureFlags`, `resolveAppRegistry`, `canAccessRegistryApp`, `getVisibleRegistryApps`).
- Runtime wiring: `apps/app-shell-app/src/lib/workspaceRegistry.ts`.
- Per-user override: `apps/app-shell-app/src/lib/featureFlagOverrides.ts`.
- Admin API: `apps/app-shell-app/src/app/api/admin/feature-flags/route.ts`.
- Company flags persistence: `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V102__add_company_settings_feature_flags_json.sql`.
- Release-cohort profiles: `apps/app-shell-app/platform/app-shell/src/operating-mode/shared.ts` — `OperatingMode = labs|production`, `UserCohort = alpha|beta`, 4 `RELEASE_CONTROL_PROFILES`.
- Roles: `authorization-policy.json` `defaultRoleBundles` (org/workspace/agency: owner/admin/manager/member/editor/viewer), mirrored in Kotlin `AccessModels.kt`.
- Plan tiers: `apps/app-shell-app/src/lib/entitlements.ts` — `PAID_WORKSPACE_PLAN_TIERS = {starter, professional, enterprise}`.
- RLS tenant isolation: `V121__add_rls_policy_baseline.sql` + forward migrations across ~751 tenant-scoped tables.

### The one big limitation
Every flag is **binary on/off** per company or per cookie. There is **no percentage rollout, no targeting-rule engine, and no experiment assignment**. PostHog is wired for **analytics capture only** (`posthog.ts` init with privacy-safe defaults) — `getFeatureFlag` / experiments are **not** used. That's the seam between "we can toggle features" and "we can scientifically test which experience is best."

---

## The six capabilities you named — have vs. gap

### 01 · Feature flags & remote config — 🟡 Partial
**Flags** are boolean kill-switches; **remote config** is the same delivery mechanism carrying a *value* (JSON payload, number, string) instead of just true/false — a timeout, a copy string, a limit you tune from the server without a deploy.
- **Have:** full YAML-backed flag catalog + resolver + company/cookie overrides + admin API.
- **Gap:** flags carry no *payload*, no percentage/gradual rollout, no targeting rules ("enterprise users in the EU"), no auto-expiry on stale flags.
- **Recommendation:** extend the flag record from `bool` to `{ enabled, payload?, rollout?, rules? }`. Add **deterministic hashing on a stable user id** for percentage rollouts (random assignment breaks any later experiment). Give every release flag a removal ticket; flags older than 90 days without one get reviewed.

### 02 · Static app-wide config — 🟢 Live
The floor of the ladder: values identical for everyone, versioned with the code. Cheap, fast, no runtime lookup.
- **Have:** flag `default:` values, `SHELL_APPS` manifest, boundaries/tsconfig, `env/registry.mjs` key registry.
- **Gap:** mostly discipline — keep truly-static things here and resist pushing them into dynamic layers.
- **Recommendation:** use this as the default. Only promote a value down the ladder when it must genuinely vary. Every rung down adds latency and a place for state to drift.

### 03 · Multi-tenant configuration — 🟢 Live
The industry-standard hierarchy is exactly the ladder: **global → tier → tenant → user**, resolved most-specific-first.
- **Have:** per-company flags, plan-tier entitlements, RLS tenant isolation across ~751 tables as the security backstop.
- **Gap:** tier-level config is implicit (hardcoded plan sets in `entitlements.ts`) rather than a declared "tier → config" table editable without a deploy.
- **Recommendation:** make resolution order explicit and single-sourced (`user ?? tenant ?? tier ?? global`). Store global settings in one place so a change touches one row. This is the AWS AppConfig / Azure App Configuration multi-tenant pattern.

### 04 · Database-driven user config & real-time tuning — 🟡 Partial
The bottom rung: a per-user (or per-workspace) row read at request time, editable live so changes take effect without a deploy or reload.
- **Have:** the pattern already exists for companies (JSON column + admin write path) and session-scoped cookie overrides for individuals.
- **Gap:** no durable *per-user* config store, and no push/invalidation path — changes rely on the next request re-reading, cache-staleness unaddressed.
- **Recommendation:** add a `user_settings` JSON row mirroring the company pattern, slot it as Layer 5 in the resolver, and pair writes with an **event-driven cache bust** (tagged-storage pattern) so tuning is genuinely real-time and zero-downtime.

### 05 · Localization & regional routing — 🔴 Gap
Two linked jobs: **localization** (language/format shown) and **regional routing** (which locale/region a request resolves to, often at the edge). No i18n or geo-routing infrastructure surfaced in the repo.
- **Gap:** no locale detection, translation catalogs, or region-aware routing. Note Next.js 16 renamed `middleware.ts` → `proxy.ts`.
- **Recommendation:** adopt `next-intl` with the standard locale cascade — **URL prefix → `NEXT_LOCALE` cookie → `Accept-Language` → default** — resolved in middleware/proxy. For region routing, read the edge geo header (or MaxMind/GeoIP) to *suggest*, never hard-force, a locale. Locale is just another Layer-4 segment on the same ladder.

> Caveat: this "gap" is based on nothing surfacing in the sweep. If i18n lives somewhere non-obvious, this should be corrected.

### 06 · Personalization engines — 🔴 Gap
Where the ladder becomes a decision system. Two tiers: **rules-based** ("if plan = enterprise and read ≥ 3 case studies → variant B") and **ML-driven** ("this user is 73% likely to convert on B"). The rules tier is the pragmatic start.
- **Gap:** no rules engine, no behavioral segmentation, no ML. Segmentation today is static attributes (role, plan, cohort) only.
- **Recommendation:** build the rules tier first, on top of the flag targeting from #01 — it reuses the same resolver and needs no ML. Structure it as the standard three modules: **eligibility** (who qualifies) → **decision** (rules now, model later) → **override/test** (force a variant, measure it). Add real-time behavioral micro-segments (e.g. "viewed pricing 3×") before reaching for ML.

---

## The actual goal: testing user types

Two distinct activities hide under "test different user types." Keeping them separate is the single most important decision here.

**Simulation — do this now.** Make *your* session behave like any user type to eyeball their experience. Drive the levers table: set cohort cookies, flip flag overrides, switch role, change plan tier. Wrap these into a **"view-as" / impersonation harness** — one control that stamps the right cookies + session shape — so QA can walk every segment (viewer-on-starter, owner-on-enterprise, beta/alpha, EU-locale) without hand-editing state. Small build on primitives you already have.

**Experimentation — the missing half.** Proving one experience is *measurably* better. This is **not** a feature flag with eyeballed metrics — that ships random noise as if it were signal. It needs deterministic random assignment, a pre-declared goal metric, and statistical significance. PostHog is already in the codebase for capture; its experiments are built on flags with variants. Turning that on is the highest-leverage gap to close (96% of high-growth companies in 2025 invested in exactly this).

**Clean division of labor:** feature flags control *who sees what* · remote config tunes *the values inside it* · the resolver decides *per user* · experimentation tells you *which one actually won*. You have the first three in embryo and none of the fourth.

---

## Suggested build order

| # | Step | What | Effort / Value |
|---|---|---|---|
| 1 | **"View-as" harness** | One control that drives existing cookies + session shape to impersonate any segment. Pure reuse. | low / high |
| 2 | **Flag payloads + targeting rules** | Grow flag record to carry values + rules + deterministic % rollout. Unlocks remote config *and* rules-based personalization. | med / high |
| 3 | **Per-user config store** | Mirror company-settings pattern at user level + event-driven cache bust. Completes real-time tuning. | med / med |
| 4 | **Turn on PostHog experiments** | Variant flags + goal metric + significance. "We toggled it" → "we proved it." Reuses existing analytics wiring. | med / high |
| 5 | **Localization layer** | `next-intl` + locale cascade in middleware/proxy. Independent; slot locale as a Layer-4 segment. | med / scoped |

**Repo hygiene:** this is multi-step, cross-cutting work — track it against a checklist under `.agents/Scrolls/checklists/` (none exists for a flag/segment test harness yet). Related in-flight checklists to adopt rather than duplicate: `rbac-rls-resource-ownership-checklist.md` and `posthog-all-apps-implementation-checklist-2026-06-06.md`.

---

## Sources — current practice

- [PostHog — Feature flags vs remote config vs A/B](https://posthog.com/blog/what-is-a-feature-flag)
- [Flagsmith — Flags vs remote configuration](https://www.flagsmith.com/blog/feature-flags-vs-remote-configuration)
- [Octopus — 12 commandments of feature flags (2025)](https://octopus.com/devops/feature-flags/feature-flag-best-practices/)
- [AWS — AppConfig for multi-tenant SaaS config](https://aws.amazon.com/blogs/mt/using-aws-appconfig-to-manage-multi-tenant-saas-configurations/)
- [AWS — Multi-tenant config, tagged storage patterns](https://aws.amazon.com/blogs/architecture/build-a-multi-tenant-configuration-system-with-tagged-storage-patterns/)
- [Azure — App Configuration for multitenancy](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/service/app-configuration)
- [Antler — 5 strategies for tenant configuration in SaaS](https://antler.digital/blog/5-strategies-for-tenant-configuration-in-saas)
- [next-intl — Proxy / middleware locale cascade](https://next-intl.dev/docs/routing/middleware)
- [Next.js — Internationalization routing](https://nextjs.org/docs/pages/guides/internationalization)
- [Propelius — Feature flags for SaaS applications](https://propelius.tech/blogs/implementing-feature-flags-saas-applications/)
- [Croct — Feature flags, pros/cons/alternatives](https://blog.croct.com/post/feature-flags)
- [Autobound — Personalization engines ranked (2026)](https://www.autobound.ai/blog/top-12-personalization-engines-for-marketing-2026)

**Companion artifact:** https://claude.ai/code/artifact/5b5ae57b-381a-4315-bdd1-f1caa0f51afc
