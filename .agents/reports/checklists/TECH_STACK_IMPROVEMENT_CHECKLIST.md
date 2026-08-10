# Tech Stack Improvement Checklist

> Derived from a stack assessment on 2026-06-08 (Bun+Turbo monorepo: Next 16 / React 19 / TS 6
> frontend, Micronaut 4.9 / Kotlin 2.2 / ExoQuery backend, Postgres 16 / Redis 7 / Redpanda,
> self-hosted Linode + Cloudflare Tunnel).
>
> Ordered by risk-reduction per hour. Check items off as you go; each has the *why* and the
> *trade-off* so the decision stays legible later. This file lives under `.agents/reports/`
> (gitignored); `git add -f` if you want it tracked.

Legend: **P0** = critical/do-now · **P1** = high · **P2** = medium · **P3** = opportunistic

---

## P0 — Stop the bleeding (highest risk, lowest effort)

### Off-host database backups + restore drill
Current state: backups are local `.dump` snapshots on the same VM as the DB. Disk loss = data **and**
backups gone. No WAL/PITR.

- [ ] Push `scheduled-main-postgres-backup` artifacts off-host to S3 / R2 / B2 (encrypted at rest)
- [ ] Verify the cron (`launch/cron/main-postgres-backup.cron`) actually runs in prod and alerts on failure
- [ ] Add retention/lifecycle policy on the bucket (e.g. 7 daily / 4 weekly / 3 monthly)
- [ ] Run a **real restore drill** into a throwaway DB and record the RTO (time-to-restore)
- [ ] Document the restore runbook in the deploy README
- [ ] (Stretch) Add WAL archiving for PITR via `wal-g` / `pgBackRest`
- **Why:** converts "total data loss" — the single worst outcome — into a recoverable event.
- **Trade-off:** managed Postgres (Linode DBaaS) would do this for you at higher cost + less tuning control;
  off-host backup is the cheap floor regardless of that decision.

### Production observability (currently absent)
Current state: health = `systemctl status` + a curl smoke test. You learn about outages from users.

- [ ] Wire Micronaut **Micrometer + OpenTelemetry** (`/metrics`, traces) — first-class in Micronaut 4
- [ ] Add error tracking (Sentry SaaS or self-hosted GlitchTip) for backend **and** Next frontend
- [ ] Stand up a metrics backend — prefer **managed** (Grafana Cloud free tier / Axiom) over self-hosting on the constrained VM
- [ ] Add 3–5 baseline alerts: process down, 5xx rate, DB connection saturation, disk %, event-bus lag
- [ ] Dashboard the golden signals (latency, traffic, errors, saturation)
- **Why:** ends production blindness; on a single VM this is how you catch failures before users do.
- **Trade-off:** self-hosted LGTM stack adds ops surface on the same VM → managed is the better trade here.

---

## P1 — Structural risk

### One database, one schema authority
Current state: backend uses ExoQuery + **Flyway** (125 migrations); the Next layer ships **Drizzle +
drizzle-kit**. Two migration systems against one Postgres = drift risk.

- [ ] Decide ownership: **Flyway authoritative**, Drizzle introspect-only (never `drizzle-kit push`/`migrate` in prod)
      — OR carve Drizzle a separate, clearly-owned schema
- [ ] Remove/guard any `drizzle-kit migrate` path that can touch the Flyway-owned schema
- [ ] Extend `db:schema:contracts` (or add a CI gate) to fail on schema drift between the two
- [ ] Write an ADR recording the decision and the boundary
- **Why:** two sources of truth for one DB silently diverge until something breaks in prod.
- **Trade-off:** consolidating to one query layer is cleanest but expensive; clear ownership + a drift gate is the pragmatic 80/20.

### Single-VM SPOF (beyond backups)
- [ ] Decide target: accept single-VM (document the risk + RTO) **or** add a Postgres read replica / managed DB for failover
- [ ] Confirm Turbo **remote cache** is actually populated in CI (`TURBO_TOKEN`/`TURBO_TEAM` present in workflows but not local) — biggest build-speed lever
- **Trade-off:** managed/HA costs more and cedes some control; for now, *documented* risk + fast restore may be acceptable.

---

## P2 — Consolidation & cost-of-ownership

### Cash in the bets you already made
- [ ] Build a **GraalVM native image** for the Micronaut backend if not already — sub-100ms starts, ~¼ RAM. This is the payoff that justified choosing Micronaut + ExoQuery over Spring/Hibernate and directly de-risks the single VM.

### One UI system, not two
Current state: Radix / `@wa-aas/ui` (Tailwind-utility) **and** MUI 7 + Emotion (CSS-in-JS) coexist.

- [ ] Declare `@wa-aas/ui` the target system
- [ ] Add a `quality:` lint that fails on **new** `@mui/*` imports (freeze the bleed)
- [ ] Inventory remaining MUI usage; burn down opportunistically
- [ ] Remove Emotion from the critical render path as MUI leaves
- **Trade-off:** ripping MUI out now is churn for little user-visible gain — stop the bleed first, migrate later.

### Pin the bleeding edge deliberately
Current state: Next 16, React 19, TS 6, Tailwind 4 are all newest-major simultaneously.

- [ ] Adopt a written policy: stay one major behind the frontier *on release day*; let others find the bugs
- [ ] Audit laggard deps against the new majors (MUI 7, react-slick, older Radix pins, drizzle-kit)
- [ ] Keep a short compatibility note when bumping any of the four core majors
- **Trade-off:** newest-major gives best DX + longest runway; the cost is beta-testing the ecosystem — fine if adoption is deliberate.

---

## P3 — Quality & developer experience

### Rebalance the test pyramid (currently inverted)
Current state: many Playwright e2e configs, thin/ambiguous unit layer.

- [ ] Standardize one unit/component runner (`bun test` or vitest) and document it
- [ ] Add fast unit coverage on logic-heavy code: contracts, `domains/**`, Node pipelines
- [ ] Keep Playwright for true user journeys, not as the primary safety net
- **Trade-off:** e2e gives the most confidence per test (why it grew) but is slow/flaky and doesn't scale as the main net.

### Finish local containerization
- [ ] Fix the compose `backend` service (Bun image can't build the JVM service — flagged "NEEDS REVIEW"): add a Gradle+JDK build stage, or explicitly document that backend runs outside compose

### Tame bespoke build orchestration
- [ ] Periodically audit `run-root-build.mjs` / scope-profile logic against stock `turbo.json` filters — keep only what Turbo genuinely can't do
- **Why:** custom orchestration is powerful but is infra only your team understands; every new hire pays the learning tax.

---

## Suggested sequence

1. Off-host encrypted backups + restore drill (afternoon — kills the worst risk)
2. Observability: OTel/Micrometer + Sentry + managed metrics (days — ends prod blindness)
3. Declare schema ownership (Flyway authoritative) + drift gate
4. GraalVM native image (cashes in the Micronaut bet)
5. Freeze MUI + enforce via lint; burn down
6. Rebalance test pyramid toward fast unit/contract tests
