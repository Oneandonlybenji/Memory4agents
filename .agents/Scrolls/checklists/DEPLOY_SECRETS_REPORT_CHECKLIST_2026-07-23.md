---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/DEPLOY_SECRETS.report.md
source-basename: DEPLOY_SECRETS.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/DEPLOY_SECRETS_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DEPLOY_SECRETS_REPORT — execution checklist

Source report: `DEPLOY_SECRETS.report.md` (`.agents/reports/index-reports/Scrolls/indexes/DEPLOY_SECRETS.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** GitHub Actions Deploy Secrets — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; How to use it; Coverage & known gaps.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### 2026-07-24 — Repo-wide Linode production credential audit

- [x] Inventory repo-owned env files, environment-variable consumers, and integration credential catalogs without reading or recording secret values.
  - Evidence: names-only scan covered 17,164 tracked paths, 29 visible env-like files, 960 static runtime names, the 684-name registry, the 185-name production template, all workflow secret references, and the 129-row credential matrix.
- [x] Reconcile `env/registry.mjs`, generated deployment manifests, production templates, Compose/systemd wiring, and GitHub production-environment secrets.
  - Evidence: `.agents/reports/index-reports/Scrolls/indexes/DEPLOY_SECRETS.report.md` records target counts, registry/runtime drift, workflow-only names, and the actual `/etc/wa-aas/*.env` ownership path.
- [x] Separate Linode deploy-access credentials from application runtime/provider credentials and identify the authoritative production store for each.
  - Evidence: `.agents/Scrolls/indexes/DEPLOY_SECRETS.md` now separates repository/organization secrets, the protected `production` Environment, Linode systemd env files, encrypted owner-scoped credentials, and provider dashboards.
- [x] Produce a redacted production handoff with required names, conditional integration groups, blockers, and exact validation commands.
  - Evidence: source report sections “What must be provisioned”, “Promoted provider groups”, “Delivery-path blockers”, and “Safe production sequence”.
- [x] Run focused env/deploy/secret checks and leave runtime or external-secret proof open unless directly verified.
  - Evidence: manifest generation, local backend doctor, and high-confidence secret scan passed; registry coverage and SSH probe failed. Remote env-name/runtime proof remains explicitly open.

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/index-reports/Scrolls/indexes/DEPLOY_SECRETS.report.md` and confirm which findings are still true in the current repo
  - Result: the former “generated deploy target has no names” and “every successful main CI deploys directly” claims were stale. The current generated target has 18 required names plus 7 optional secrets; successful CI stages only the standby node.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - Decision: **partially execute**. The names-only audit and handoff are complete. Actual secret writes and Linode runtime proof remain blocked on delivery-contract drift and failed SSH reachability.

### Phase 2 — Source of truth & refresh command

- [x] Assess & close: **Refresh:** `bun run index:check:write`
  - Result: no generated rewrite is appropriate. `.agents/Scrolls/indexes/DEPLOY_SECRETS.md` is a hand-curated operator index and was updated directly; the registry-backed manifest refresh command is `bun run repo:run env:generate`.
- [ ] Assess & close: **Check:** `bun run index:check`
- [x] Assess & close: **Kind:** hand-curated
  - Result: retained as the short operator index, with the generated manifest and this report linked as distinct evidence lanes.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [x] Update `.agents/reports/index-reports/Scrolls/indexes/DEPLOY_SECRETS.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 42: Produce a redacted production handoff with required names, conditional integration groups, blockers, and exact validation commands. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 59: Assess & close: **Kind:** hand-curated (no static path or code token evidence)
<!-- checklist-refresh:verification-follow-up:end -->
