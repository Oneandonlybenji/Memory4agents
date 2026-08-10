---
status: active
source-report: .agents/reports/strategy-and-assessments/GUARDRAIL_FLAG_REPORT.md
source-basename: GUARDRAIL_FLAG_REPORT.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/GUARDRAIL_FLAG_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# GUARDRAIL_FLAG_REPORT — execution checklist

Source report: `GUARDRAIL_FLAG_REPORT.md` (`.agents/reports/strategy-and-assessments/GUARDRAIL_FLAG_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Repo-Wide Guardrail Flag Report — sections: How "flagging" works here; Repo-wide totals; 🔴 GAPs (5) — does not exist, build recommended; 🟡 MANUAL (18) — exists but not auto-enforced; drift not caught; 🟢 LIVE (45) — enforced automatically; App-Shell companion gates (granular breakout — not added to totals); Reading the report.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/GUARDRAIL_FLAG_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 🟡 MANUAL (18) — exists but not auto-enforced; drift not caught

- [ ] Assess & close: 🟡 Lint-level layering rules — Biome `noRestrictedImports` warnings only, non-blocking.
- [ ] Assess & close: 🟡 App Shell structure / UI-kit gate set — see companion breakout below.
- [ ] Assess & close: 🟡 Declarative metadata validators — `architecture-map.yml`, `dependency-graph.yml`, `ownership.yml` declared but **no script validates** them against real imports.
- [ ] Assess & close: 🟡 `scripts/generate-import-graph.ts` — visualization generator, **not a guard** (no `exit(1)`).
- [ ] Assess & close: 🟡 Full Playwright E2E (20 suites) — only offline smoke is wired.
- [ ] Assess & close: 🟡 `qa` / `qa:fast` / `qa:app` wrappers — local only; ⚠️ **smoke steps silently SKIP=pass when origins unreachable** (green ≠ tested).
- [ ] Assess & close: 🟡 WCAG / accessibility audit — full audit manual.
- [ ] Assess & close: 🟡 Formatter check — changed-file guard wired, but full run fails on unrelated drift.

### Phase 3 — Reading the report

- [ ] Assess & close: **The 5 🔴 are all release/runtime** — the deploy train is built and 🟢 on the mechanics
- [ ] Assess & close: **The biggest "green ≠ safe" trap** is the 🟡 `qa`/smoke wrappers that **SKIP-as-pass when
- [ ] Assess & close: **Security is the best-covered domain** (14/16 LIVE) — only SOPS operationalization and the
- [ ] Assess & close: These flags are **doc-asserted, not re-verified here.** For a drift-checked pass (flag says

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/GUARDRAIL_FLAG_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
