---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md
source-basename: AGENT_TOOLS_RYG_INDEX.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/AGENT_TOOLS_RYG_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# AGENT_TOOLS_RYG_INDEX — execution checklist

Source report: `AGENT_TOOLS_RYG_INDEX.md` (`.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Agent Tools RYG Index — sections: Scope; RYG Rules; Rollup; Yellow Tool Groups; Red Sandbox Stub Tools; Green Gates; Evidence From This Pass.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope

- [ ] Assess & close: `.agents/apps/Sandboxscrolls/tools`
- [ ] Assess & close: `.agents/apps/Financescrolls/tools`
- [ ] Assess & close: `.agents/apps/Shellscrolls/analysis/tools`
- [ ] Assess & close: `.agents/apps/Shellscrolls/checklists/tools`

### Phase 3 — RYG Rules

- [ ] Assess & close: Green: complete enough to call done from current repo evidence, with current command/runtime proof for the claimed behavior.
- [ ] Assess & close: Yellow: substantive implementation or docs exist, but current verification, stale references, or acceptance gates remain open.
- [ ] Assess & close: Red: stub-only, missing canonical docs, broken target links, or no current proof of implementation.

### Phase 4 — Red Sandbox Stub Tools

- [ ] Assess & close: The source file is a five-line compatibility stub.
- [ ] Assess & close: The canonical documentation link resolves to a missing `.agents/apps/tool/<slug>/README.md` target.
- [ ] Assess & close: There is no current command, browser, backend, or data proof in the agent tool doc itself.

### Phase 5 — Green Gates

- [ ] Assess & close: Create or repair its canonical README target.
- [ ] Assess & close: Name the owning app or service boundary.
- [ ] Assess & close: Link the production route or explicitly mark it as lab-only.
- [ ] Assess & close: Add expected commands for typecheck, tests, and runtime smoke.
- [ ] Assess & close: Run the current commands listed in the tool doc and record exact command exits.
- [ ] Assess & close: Prove the user-facing route in browser where the tool has UI.
- [ ] Assess & close: Prove live backend/data behavior where the tool claims persistence, ingestion, publishing, or automation execution.
- [ ] Assess & close: Close stale or missing cross-reference paths.

### Phase 6 — Evidence From This Pass

- [ ] Assess & close: `.agents` writeability check returned `agents-not-writable`.
- [ ] Assess & close: Source file count: `find .agents/apps/Sandboxscrolls/tools .agents/apps/Financescrolls/tools .agents/apps/Shellscrolls/analysis/tools .agents/apps/Shellscrolls/checklists/tools -type f | sort | wc -l` returned `24`.
- [ ] Assess & close: Sandbox stub count: `find .agents/apps/Sandboxscrolls/tools -type f -name '*.md' -print0 | xargs -0 wc -l` returned `105 total`, which is 21 files at 5 lines each.
- [ ] Assess & close: Sandbox link check found 21 missing canonical targets at `.agents/apps/tool/<slug>/README.md`.
- [ ] Assess & close: Finance path check found current scripts and `scripts/finance/raw-export.sample.json`; it also found the current default sample at `services/chat/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`.
- [ ] Assess & close: Finance smoke: `bun scripts/finance/adapt-raw-export.ts --file scripts/finance/raw-export.sample.json --out /tmp/finance.snapshot.json` exited 0.
- [ ] Assess & close: Shell workflow checklist path check found missing `apps/creative-app/scrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md`.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
