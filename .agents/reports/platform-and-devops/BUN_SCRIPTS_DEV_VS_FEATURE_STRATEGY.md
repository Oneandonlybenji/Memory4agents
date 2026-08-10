# Bun Scripts — Development vs Feature: Strategy & Checklist

**Generated:** 2026-06-10 · **Source:** root `package.json` (`scripts`, 329 total) · **Author:** Claude Code

## Purpose & assumed reading

You asked to "separate what is needed for development and what is used as a feature."
This doc reads that as: **classify every root `bun run` script by whether it (a) builds/tests/operates the
system — _development/operational tooling_ — or (b) delivers user-facing product value — _feature runtime_** —
and then give an actionable checklist. If you actually wanted this for a different end (pruning dead scripts,
moving feature CLIs out of root, etc.), say so and I'll re-cut it — the classification below stands either way.

**Discriminator used (purpose, not path):** _Does the script deliver product value to a WA-AAS end user
(feature), or does it build / test / operate the system (development)?_ Several scripts shell into
`services/<domain>/…` product code but are still tooling (e.g. `email:send-test`, the `*:page-view`
generators) — path was deliberately **not** used as the test.

**Exhaustiveness:** every one of the **329** scripts is in exactly one bucket. **21 feature + 308 dev/ops = 329.**

---

## Bucket A — Feature runtime (21)

These are product capabilities exposed as a CLI/pipeline. Each shells into a domain service under
`services/` and represents behavior a customer/operator of that product surface relies on.

| Script(s) | Service | What it does |
| --- | --- | --- |
| `design:pipeline`, `design:class-agent`, `design:sandbox-micro-agent`, `design:breakpoint-verify` | `services/creative/design-pipeline` | Creative design generation/verification pipeline |
| `media:management` | `services/creative/media-management` | Creative media asset management |
| `sales:pipeline` | `services/crm/sales-pipeline` | CRM sales pipeline processing |
| `code:pipeline`, `code:pipeline:spend`, `code:pipeline:usage` | `services/project-management/code-pipeline` | Autonomous code pipeline + spend/usage reporting |
| `report:cycler` | `services/project-management/report-cycler` | Project reporting cycler |
| `spreadsheet_2_Logic` | `services/finance/spreadsheet_2_Logic` | Finance spreadsheet-to-logic engine |
| `bill-boy`, `bill-boy:preview`, `bill-boy:bill` | `services/finance/bill-boy` | Customer billing (preview + execute) |
| `token:manager`, `token:manager:approve`, `token:manager:bill` | `services/finance/token-manager` | Token usage approval + billing |
| `front:man`, `front:man:report`, `front:man:optimize` | `services/finance/front-man` | Finance front-office reporting/optimization |
| `finance:ingest:scheduled` | `services/finance/personal-db` | Scheduled finance data ingestion |

> **Gray-zone call (made visibly):** `finance:ingest:scheduled` is classed as **feature** — ingesting
> customer financial data is product behavior — even though it is scheduled like an ops job. Contrast with
> `backup:scheduled` (Bucket B), which operates the system rather than producing product value.

---

## Bucket B — Development / operational tooling (308)

The user asked for two buckets, so deploy/backup/db/infra/automation all fold in here. They are sub-grouped,
and the genuinely ambiguous clusters are flagged **(gray)** with a rationale rather than filed silently.

| # | Group | What it is | Representative members |
| --- | --- | --- | --- |
| 2 | Install | dependency bootstrap | `preinstall`, `install:app-shell` |
| 44 | Build | `run-root-build.mjs` env/scope/profile matrix + CI + shell/mobile builds | `build`, `build:local*`, `build:linode*`, `build:<surface>`, `build:ci`, `shell:build`, `build:mobile`, `server` |
| 55 | Dev runtime | local dev orchestration, per-surface dev, mobile, ports, doctor, logs | `dev`, `dev:fast`, `dev:<surface>`, `dev:focus`, `dev:ports:clear`, `dev:doctor`, `shell:dev`, `shell:logs`, `mobile:*` |
| 23 | Start/serve | run built workspace (incl. CI) | `start`, `start:<surface>`, `start:backend`, `shell:start`, `start:ci` |
| 15 | Lint/types | turbo lint + per-surface type checks | `lint`, `check-types`, `check-types:<surface>` |
| 34 | Test / e2e | Playwright configs, changed-file tests, contract tests, offline serve | `test:e2e:*`, `test:changed`, `changed`, `test:backend:contract`, `crm:e2e:stack` |
| 56 | QA / quality | `run-qa*` + the whole `quality:*` guard suite + `agent:hardening` | `qa`, `qa:fast`, `quality:shell*`, `quality:scripts:*`, `quality:packages`, … |
| 8 | Security / audit | secret/RLS/permission/SBOM checks, design-token + large-file audits | `security:secrets`, `security:rls`, `security:sbom`, `audit:design-tokens*`, `check:large-files` |
| 6 | Env | env-contract generation/validation/probing | `env:check`, `env:doctor`, `env:generate*`, `env:probe`, `env:run` |
| 17 | DB / migration / import | schema packs, Flyway, migration doctor, import packs | `db:schema:*`, `db:flyway*`, `db:migrations:*`, `migration:*`, `import:packs` |
| 9 | Infra services | bring up/down docker/redis/kafka(redpanda)/cold-postgres | `cold:up/down`, `hot:up/down`, `events:up/down`, `docker:down`, `docker:projects` |
| 7 | Deploy / release | Linode + Cloudflare deploy/preflight/tunnel scripts | `deploy:linode`, `deploy:cloudflare`, `preflight:linode`, `tunnel:cloudflare`, `pins:linode` |
| 6 | Backup / scheduled ops | postgres backup + verify + P0 restart smoke | `cold:backup`, `backup:verify`, `backup:scheduled*`, `smoke:restart-p0*` |
| 10 | **Data backfill / page-view (gray)** | CRM read-model generation + docker data backfill | `*:page-view` (×8), `docker:crm:backfill`, `docker:crm:backfill:solar-installers` |
| 10 | **Repo automation (gray)** | repo-markdown-ingestor work planning/forecasting + memory refresh | `markdown:*` (×8), `memory:refresh`, `memory:refresh:dry-run` |
| 2 | **Email utilities (gray)** | send a test / warmup email | `email:send-test`, `email:send-warmup` |
| 3 | Misc checks | repo-structure, launch-readiness, local-runtime doctor | `check:repo-structure`, `check:projects-launch-readiness`, `run:app:doctor`, `dev:verify` |

### Gray-zone rationale (the calls that could reasonably go either way)

- **`*:page-view` (campaign/company/contact/language/location/offer/property/source) → dev/ops.**
  They invoke `services/crm/data-pipeline` but _generate denormalized read-model data_ — that is plumbing
  the system uses, not a capability the user invokes. (Path would have mis-filed these as "feature.")
- **`docker:crm:backfill*` → dev/ops.** One-shot data seeding/backfill for local docker; operational, not
  a shipped capability.
- **`markdown:*` + `memory:refresh*` → dev/ops.** `repo-markdown-ingestor` plans/forecasts _engineering_
  work and refreshes `.agents/MEMORY.md`. It's internal team automation, not a WA-AAS customer feature.
- **`email:send-test`, `email:send-warmup` → dev/ops.** "send-test"/"warmup" are developer/deliverability
  utilities, not the product's email-sending feature.

> If you disagree with any gray-zone call, the only ones I'd expect debate on are `markdown:*` (could be
> seen as an internal "feature" of the App-Shell) and `*:page-view` (could be seen as the CRM's data layer).
> They're flagged precisely so the decision is yours, not buried.

---

## Strategy

**1. Make the split first-class in metadata, not just this doc.** The repo already has
`scripts/script-metadata.json` (tags: `safe`/`dry-run`/`destructive`/`networked`) consumed by
`scripts/quality/check-scripts.mjs` and `script-inventory.mjs`. Add a parallel `purpose` axis
(`feature` | `dev`) there so the classification is enforced/queryable instead of drifting in prose.

**2. Treat the two buckets differently in CI & docs.**
   - _Dev/ops_ scripts are what gates (`qa`, `quality:*`, `lint`, `check-types`, `test:*`) run — keep them
     fast, idempotent, and CI-wired.
   - _Feature_ CLIs are runtime entrypoints to services. They should not be load-bearing in `qa`, should be
     documented in their owning service README, and arguably should be invoked via the service package
     rather than living as 21 root aliases (root is already at 329 scripts).

**3. Reduce root-script sprawl.** 329 root scripts is a discoverability tax. Feature CLIs (Bucket A) and the
gray automation clusters are the best candidates to push down into their owning `services/*` package.json,
leaving root focused on cross-cutting dev/build/test/quality.

**4. Resolve the gray zone deliberately.** The 22 flagged scripts (page-view, backfill, markdown, email)
are where "dev vs feature" is genuinely a product decision. Lock each down once, record it in metadata.

**5. Guard the boundary.** Once `purpose` exists in metadata, extend `check-scripts.mjs` to fail when a new
root script is added without a `purpose`, so the split stays exhaustive as scripts/329 grows.

---

## Checklist

### Classification & sign-off
- [ ] Review **Bucket A (21 feature scripts)** — confirm each is genuinely a product capability.
- [ ] Resolve gray-zone calls: `*:page-view` (×8), `docker:crm:backfill*` (×2), `markdown:*` (×8), `memory:refresh*` (×2), `email:send-*` (×2) — feature or dev? Record the decision.
- [ ] Confirm `finance:ingest:scheduled` belongs in **feature** (vs `backup:scheduled` in dev).

### Encode the split
- [ ] Add a `purpose` field (`feature`|`dev`) to `scripts/script-metadata.json` for all 329.
- [ ] Surface `purpose` in `scripts/quality/script-inventory.mjs` output and `SCRIPT_INVENTORY.md`.
- [ ] Extend `scripts/quality/check-scripts.mjs` to **fail on any root script missing `purpose`**.
- [ ] Run `bun run quality:scripts:inventory:write` and `bun run quality:scripts:check` to regenerate/validate.

### Reduce sprawl (optional, after sign-off)
- [ ] Move feature CLIs (Bucket A) into their owning `services/<domain>` package.json; keep root aliases only where a documented workflow needs them.
- [ ] Relocate gray automation (`markdown:*`, `*:page-view`, backfills) to their owning service once classified.
- [ ] Ensure each feature CLI is documented in its service README (per CLAUDE.md "Document" rule).

### Hygiene
- [ ] Verify no feature CLI is load-bearing inside `qa` / `quality:*` / `test:*` gates.
- [ ] Confirm dev/ops scripts used in CI are idempotent and have `safe`/`dry-run` tags where applicable.
- [ ] After any script add/move, run `bun run memory:refresh` so `.agents/MEMORY.md` stays current.

---

### Appendix — counts
Feature 21 · Install 2 · Build 44 · Dev runtime 55 · Start/serve 23 · Lint/types 15 · Test/e2e 34 ·
QA/quality 56 · Security/audit 8 · Env 6 · DB/migration/import 17 · Infra services 9 · Deploy/release 7 ·
Backup/scheduled ops 6 · Data backfill/page-view 10 · Repo automation 10 · Email utilities 2 · Misc checks 3.
**Total = 329.**
