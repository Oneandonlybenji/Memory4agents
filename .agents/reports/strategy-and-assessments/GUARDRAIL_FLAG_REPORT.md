# Repo-Wide Guardrail Flag Report

> Consolidated from the 5 guardrail docs in `.agents/knowledge-base/guardrails/`.
> Source flags verified-in-docs as of **2026-06-11** (security RLS row refreshed 2026-06-17).
> Generated 2026-06-18 on branch `cleanup/app-shell-structure`.
> This report **trusts the guardrail docs as-is** (no filesystem re-verification this pass).

## How "flagging" works here

Every guardrail in this repo carries one status flag, defined in
`ARCHITECTURE-AND-BOUNDARIES.md#status-legend`:

| Flag | Meaning |
| --- | --- |
| 🟢 **LIVE** | Enforced automatically — blocking/required CI check or active in prod. A violation is actually caught. |
| 🟡 **MANUAL** | Script/config exists and runs, but **nothing runs it automatically** (no CI job/hook), or it runs **advisory/non-blocking**. Drift is not caught unless a human runs it. |
| 🔴 **GAP** | Does not exist. Listed as a recommendation to build. |

The flags are **co-located with wiring changes** — the rule is "update the flag in the
same change that wires a guardrail in." The `update-guardrail-flag` skill enforces this.

## Repo-wide totals

| Domain | 🟢 LIVE | 🟡 MANUAL | 🔴 GAP | Total |
| --- | ---: | ---: | ---: | ---: |
| Architecture & Boundaries | 8 | 4 | 0 | 12 |
| Code Quality & CI | 13 | 5 | 1 | 19 |
| Security & Secrets | 14 | 2 | 0 | 16 |
| Release & Runtime Ops | 10 | 7 | 4 | 21 |
| **Total** | **45** | **18** | **5** | **68** |

**66% LIVE · 26% MANUAL · 7% GAP.** App-Shell companion gates (below) are a granular
breakout of two 🟡 entries already counted above — not added to the totals.

---

## 🔴 GAPs (5) — does not exist, build recommended

All 5 live in **Release & Runtime Ops** (the least-wired domain):

| Gap | Where | Note |
| --- | --- | --- |
| 🔴 SLO/error-budget release-freeze gates | `release-train.yml`, `release-policy.yml` (`ERROR_BUDGET_ENABLED`) | Off until Cloudflare analytics is wired. |
| 🔴 Release sign-off enforcement | branch-protection + CODEOWNERS on `launch/env/releases/**` | "PR merge = sign-off" is **not actually enforced** — depends on GitHub-UI settings cited as in-file TODOs. |
| 🔴 Cloudflare edge security live-apply | `cloudflare-security.tf` (WAF/rate-limit/DNSSEC) | IaC declared but live-apply gated on operator account-identity + an unresolved tunnel-vs-LB ADR. May not be live in prod. |
| 🔴 Dev approval gate | `deploy-development.yml` | Dev auto-deploys with no approval gate (intentional today). |
| 🔴 Frontend strictness | `tsconfig.frontend.base.json` | `strict: false` / `noImplicitAny: false`; plan exists, `strict: true` not enabled. (Code Quality domain.) |

---

## 🟡 MANUAL (18) — exists but not auto-enforced; drift not caught

**Architecture & Boundaries (4)**
- 🟡 Lint-level layering rules — Biome `noRestrictedImports` warnings only, non-blocking.
- 🟡 App Shell structure / UI-kit gate set — see companion breakout below.
- 🟡 Declarative metadata validators — `architecture-map.yml`, `dependency-graph.yml`, `ownership.yml` declared but **no script validates** them against real imports.
- 🟡 `scripts/generate-import-graph.ts` — visualization generator, **not a guard** (no `exit(1)`).

**Code Quality & CI (5)**
- 🟡 Full Playwright E2E (20 suites) — only offline smoke is wired.
- 🟡 `qa` / `qa:fast` / `qa:app` wrappers — local only; ⚠️ **smoke steps silently SKIP=pass when origins unreachable** (green ≠ tested).
- 🟡 WCAG / accessibility audit — full audit manual.
- 🟡 Formatter check — changed-file guard wired, but full run fails on unrelated drift.
- 🟡 App Shell structure/UI-kit manual gate set (cross-ref).

**Security & Secrets (2)**
- 🟡 SOPS operationalization — required check live, but no real `*.enc.env`, placeholder age recipients, decrypt path unproven.
- 🟡 SBOM diff PR comment — informational; **never fails** (no `--fail-on-added`).

**Release & Runtime Ops (7)**
- 🟡 Cloudflare edge security IaC — declared, live-apply gated (see 🔴 above).
- 🟡 DR drill — scheduled weekly + prod-gated, but **not proven against the real prod DB** (defaults to compose `postgres` + local artifacts).
- 🟡 Auto-Promote Staging — opt-in (`AUTO_PROMOTE_STAGING_ENABLED`), needs staging infra.
- 🟡 Preview Environments — opt-in (`PREVIEW_ENVS_ENABLED`), compute target is a stub.
- 🟡 Error-budget / SLO freeze gates — off by default (`ERROR_BUDGET_ENABLED`).
- 🟡 Finance snapshot ingestion — dispatch-only on purpose (cron commented out).
- 🟡 Observability catalogs — typed catalogs/contracts only; **no metrics backend, no alert routing/paging, no SLO enforcement**.

---

## 🟢 LIVE (45) — enforced automatically

**Architecture & Boundaries (8):** `quality:boundaries` · `quality:app-service-boundaries`
(baseline 405) · `quality:backend-boundaries` · `quality:shell` · `check:repo-structure`
(baseline 2384) · anti-bloat guards (`check:large-files`, `check:no-foreign-artifacts`) ·
pre-commit hook · repo metadata CLI.

**Code Quality & CI (13):** root Biome config · full lint+typecheck on PRs · changed
build+tests · Turbo `test` task · E2E smoke subset · coverage helper · DB migration
edit guard · actionlint/required-checks · TS6 mobile fix · cache-key drift fixes ·
Qodana · hand-rolled `<button>` ratchet (baseline 3308/11 apps) · per-app data
contract pipeline (nightly).

**Security & Secrets (14):** secret regex scan · gitleaks (full history) · permission
catalog · role-bundle permissions · dependency review · bun audit · Trivy image scan ·
CodeQL SAST (js-ts + java-kotlin) · SBOM generation · gradle dep submission ·
dependabot · RLS policy coverage (765 tenant tables/266 SQL files) · identity surface
guard · encrypted-secrets guard.

**Release & Runtime Ops (10):** release train · release policy · build images
(Trivy+cosign+attestation) · reconcile (drift detect+apply) · release rollback ·
deploy production (break-glass) · deploy development · compose health/ordering ·
Flyway applied-migration edit guard · Cloudflare HA tunnels.

---

## App-Shell companion gates (granular breakout — not added to totals)

From `APP-SHELL-STRUCTURE-AND-UI-KIT.md`. These expand the two 🟡 "App Shell structure/UI-kit
gate set" rows already counted in Architecture & Code-Quality:

| Gate | Status |
| --- | --- |
| Repo structure (`check:repo-structure`) | 🟢 Live in CI |
| App component boundary (`check-app-component-boundaries.mjs`) | 🟡 Manual |
| UI-kit drift (`check:drift`) | 🟡 Manual |
| UI-kit package typecheck | 🟡 Manual |
| App Shell typecheck | 🟡 Manual |
| App Shell build | 🟡 Manual |

---

## Reading the report

- **The 5 🔴 are all release/runtime** — the deploy train is built and 🟢 on the mechanics
  (staging, attestation, rollback flip), but the **enforcement boundary** (sign-off gate,
  SLO freeze, edge WAF apply, dev approval) is the soft edge.
- **The biggest "green ≠ safe" trap** is the 🟡 `qa`/smoke wrappers that **SKIP-as-pass when
  origins are unreachable** — a passing local QA run can mean "nothing was reachable to test."
- **Security is the best-covered domain** (14/16 LIVE) — only SOPS operationalization and the
  advisory SBOM diff remain soft.
- These flags are **doc-asserted, not re-verified here.** For a drift-checked pass (flag says
  LIVE but the CI wiring moved), re-run with the "Audit + verify" option.
