# WA-AAS Tech Stack — Assessment

> Assessment date: 2026-06-08. Based on direct inspection of `package.json`, `repo.manifest.json`,
> Gradle/Micronaut build files, Flyway/Drizzle migrations, compose + deploy scripts, and CI workflows.
> Companion action list: [`TECH_STACK_IMPROVEMENT_CHECKLIST.md`](../checklists/TECH_STACK_IMPROVEMENT_CHECKLIST.md).

## Stack at a glance

| Layer | Choice | Version | Read |
|---|---|---|---|
| Monorepo | Bun + Turborepo | bun 1.3.14, turbo 2.8 | Modern, fast, well-orchestrated |
| Frontend | Next.js (App Router) + React | Next 16.2, React 19.2 | Bleeding edge |
| Language (web) | TypeScript | 6.0 | Bleeding edge |
| Styling | Tailwind + design tokens + Radix (`@wa-aas/ui`) | Tailwind 4.1 | Strong, but MUI 7 also present |
| Data (web) | TanStack Query 5, Drizzle 0.44, `postgres` 3.4 | — | Server-state-first, good |
| Backend | Kotlin + **Micronaut** | Kotlin 2.2, Micronaut 4.9, Java 21 | Lean JVM, GraalVM-ready |
| Backend data | **ExoQuery** (type-safe JDBC) + Flyway | exoquery 2.0, 125 migrations | Compile-time-safe SQL |
| Node services | Plain CommonJS CLIs/pipelines | — | Zero-dep, thin |
| Data infra | Postgres 16, Redis 7, Redpanda 24.3, MinIO | — | Solid, Kafka-compatible |
| Workflow/RT | Temporal 1.28, Ably 2.x | — | Real building blocks |
| Mobile | Expo 56 / RN 0.85 | — | Separate tree |
| Lint/format | Biome 2.4 (no ESLint/Prettier) | — | Fast, unified |
| Test | Playwright 1.51 e2e + `bun test` | — | E2e-heavy |
| CI/CD | 14 GitHub Actions workflows | — | Strong gates, SLSA attestation |
| Deploy | Linode VM + systemd + Caddy; Cloudflare Tunnel | — | Self-hosted, single instance |

---

## What you're doing well — and how to push further

### 1. The monorepo discipline is genuinely above-average
Boundaries are *declared* (`boundaries.yml`, `module-catalog.yml`) and *enforced* in CI
(`check:repo-structure`, `quality:*-boundaries`). 58+ quality scripts, env contracts, generated SBOM,
SLSA provenance. Most teams talk about this; you've automated it.

- **Go further:** turn on **Turbo remote cache** in CI if not already (the workflows reference
  `TURBO_TOKEN`, but the local `package.json` has none — confirm CI actually populates it). That's the
  single biggest build-speed lever you haven't fully pulled. The repo memory note
  (`build-cache-apps-readonly`: 2m27s→10s) shows caching is where the wins are.
- **Trade-off:** the heavy custom orchestration (`run-root-build.mjs`, scope profiles, build memory
  tiers) is powerful but is *bespoke infrastructure only your team understands*. Every new engineer pays
  a tax to learn it, and it's code you maintain instead of Turbo doing it. Worth periodically asking
  "could a stock `turbo.json` filter do this?"

### 2. Micronaut + ExoQuery for the backend is a sharp, deliberate choice
Micronaut over Spring Boot = compile-time DI, fast cold starts, GraalVM-native path, low memory — ideal
for a cost-sensitive self-hosted VM. ExoQuery (compile-time-checked SQL) over Hibernate avoids the
N+1/lazy-loading footguns and keeps it native-image-friendly.

- **Go further:** if you're not already compiling a **GraalVM native image**, that's the payoff this
  stack was chosen for — sub-100ms starts and ~¼ the RAM, which directly de-risks the single-VM constraint.
- **Trade-off:** both Micronaut and ExoQuery are *smaller-ecosystem* bets. Fewer Stack Overflow answers,
  fewer hireable experts; ExoQuery (`2.0.4.PL`) especially is niche — if it stalls, you own the migration.
  Spring would've been more boring and more replaceable. You traded hireability/ecosystem for performance
  and elegance. Reasonable for a small team, riskier as you scale headcount.

### 3. Server-state-first frontend (TanStack Query, no Redux/Zustand)
Resisting a global state store is the right modern instinct — most "state" is server cache, and Query
handles it. Forms via react-hook-form + zod validation is the standard-bearer combo.

- **Trade-off:** none major. Watch that "no store" doesn't push complex cross-subapp UI state into
  URL/context hacks (`urlBackedState`) that get hard to reason about.

### 4. CI security posture is strong
Gitleaks + custom scanner, Trivy on every image, dependency review, bun audit failing on HIGH, SLSA
attestation + host-key pinning on deploy. Better than most startups.

---

## What to improve — prioritized, with trade-offs

### P0 — Observability is absent
No OpenTelemetry, no metrics, no error tracking, no tracing. Production health = `systemctl status` + a
curl smoke test. On a single VM this means you find out about outages from users.

- **Fix:** Micronaut has first-class **Micrometer + OpenTelemetry**; wiring `/metrics` + traces is low
  effort. Add **Sentry** (or self-hosted GlitchTip) for frontend + backend errors. A single
  Grafana/Loki/Prometheus stack — or a managed tier like Grafana Cloud free — closes most of the gap.
- **Trade-off:** self-hosting the LGTM stack adds ops surface on the same constrained VM. Managed
  (Grafana Cloud, Sentry SaaS, Axiom) costs money but keeps the VM lean — given the single-instance
  setup, **managed is the better trade here.**

### P0 — Single Linode VM is the critical SPOF
No replica, no failover. Backups are **local `.dump` snapshots on the same host** with no off-host copy,
no WAL/PITR. If that disk dies between cron runs, you lose data *and* the backups.

- **Fix (cheapest first):** push backups off-host to S3/R2/B2 *today* (you already run MinIO/R2 tooling).
  Then consider Linode Managed DB or a Postgres read replica for failover. WAL archiving
  (`pgBackRest`/`wal-g`) gives PITR.
- **Trade-off:** managed Postgres costs more and takes some control away (extensions, tuning), but
  converts your worst risk — total data loss — into a non-event. The off-host backup step is
  non-negotiable and ~an afternoon.

### P1 — Two ORMs and (likely) two migration systems against one Postgres
Backend uses ExoQuery + **Flyway** (125 migrations); the Next layer ships **Drizzle + drizzle-kit**. If
both write schema or both own migrations, you have two sources of truth for one database — a classic
drift generator.

- **Fix:** designate **Flyway as the single schema authority** and make Drizzle *introspect-only* (read
  the existing schema, never `drizzle-kit push`/`migrate`). Or keep Drizzle strictly for a separate
  BFF-owned schema. Document which owns what.
- **Trade-off:** consolidating on one query layer would be cleanest but expensive; the pragmatic move is
  clear ownership boundaries + a CI check (you already have `db:schema:contracts`) that fails on drift.

### P2 — You're on the bleeding edge of *everything* at once
Next 16, React 19, TypeScript 6, Tailwind 4 are all newest-major. Each is fine; *all together* means
when you hit an ecosystem bug you can't tell which layer caused it, and some libraries (MUI 7 + emotion,
react-slick, older Radix pins) may lag these majors.

- **Trade-off:** you get the best DX and longest runway before forced upgrades — real benefits. The cost
  is being a beta-tester for the ecosystem and occasional "no fix exists yet" walls. Acceptable, but
  **pin deliberately and avoid jumping to the *next* major the day it lands.** Let others find the bugs.

### P2 — Two UI systems: Radix/`@wa-aas/ui` *and* MUI 7 + Emotion
Two styling paradigms (Tailwind-utility vs CSS-in-JS), two bundles, two component vocabularies. Likely a
migration leftover.

- **Fix:** declare `@wa-aas/ui` the target, freeze new MUI usage (a `quality:` lint can enforce it), burn
  down the rest opportunistically.
- **Trade-off:** ripping MUI out now is churn for little user-visible gain; the cheap win is *stopping the
  bleed* and removing Emotion from the critical render path over time.

### P3 — Test pyramid is inverted
Lots of Playwright e2e configs, thin/ambiguous unit layer (`bun test`, no vitest/jest standard). E2e is
slow, flaky, and expensive to maintain as the surface grows; little fast feedback below it.

- **Fix:** standardize on **`bun test` or vitest** for unit/component coverage on the logic-heavy bits
  (contracts, domain, pipelines) and keep Playwright for true user journeys.
- **Trade-off:** e2e gives the most confidence per test today (why it grew) but doesn't scale as the
  primary net.

### P3 — Docker Compose backend service is incomplete
The Bun image can't build the JVM service (flagged "NEEDS REVIEW"). Worth finishing so local dev can run
the full stack, or explicitly documenting that backend runs outside compose.

---

## Decisions to consciously re-affirm or revisit

- **Self-hosted Linode over managed cloud (Vercel/Fly/RDS):** trades money for control and lower bills.
  Defensible — but it's *why* observability, backups, and HA fall on you. Fix those three and the choice
  is sound; leave them and managed would've been safer.
- **Micronaut + ExoQuery:** keep, but make sure you're cashing in the GraalVM-native dividend that
  justified the niche-ecosystem risk.
- **Mixed runtimes (JVM backend + Bun/Node services + plain-JS pipelines):** fine as long as the Node
  services stay thin glue. The zero-dependency CommonJS pipelines are a feature (nothing to patch). Watch
  that they don't quietly grow into real services that should've been Micronaut.
- **Bleeding-edge web stack:** keep, but adopt a "one major behind the frontier on release day" rule for
  the riskiest deps.

---

## Recommended sequence

1. **Off-host encrypted Postgres backups** (S3/R2) + restore drill — an afternoon, kills the worst risk.
2. **Observability**: Micrometer/OTel + Sentry + a managed metrics backend — a few days, ends production blindness.
3. **Declare schema ownership** (Flyway authoritative, Drizzle introspect-only) + CI drift gate.
4. **GraalVM native image** for the backend if not already — cashes in the Micronaut bet.
5. **Freeze MUI + new global-state**, lint-enforce, burn down.
6. **Rebalance the test pyramid** toward fast unit/contract tests.
