---
status: active
source-report: .agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_REPORT.md
source-basename: DEPENDENCY_IMPACT_REPORT.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/DEPENDENCY_IMPACT_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DEPENDENCY_IMPACT_REPORT — execution checklist

Source report: `DEPENDENCY_IMPACT_REPORT.md` (`.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Dependency Impact Report — sections: Method & scope; 1. Internal workspace packages (@wa-aas/) — highest blast radius; 2. External (third-party) dependencies by reach; 3. ⚠️ Phantom dependencies — imported but never declared in any package.json; 4. Path aliases / virtual modules (not npm deps); 5. Node/Bun builtins; 6. Declared but never imported (candidate dead deps).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Method & scope

- [ ] Assess & close: Scanned **11,522** git-tracked source files (`.ts/.tsx/.js/.jsx/.mjs/.cjs`), excluding `node_modules`, `dist`, `.next`, `build`.
- [ ] Assess & close: Parsed **36,137** `import`/`require`/dynamic-import specifiers and mapped each to its package (scoped names kept as `@scope/pkg`, subpaths collapsed).
- [ ] Assess & close: Cross-referenced against **220** git-tracked `package.json` files (declared deps/devDeps/peer/optional).
- [ ] Assess & close: **"Files"** = number of distinct source files that import the package *directly* (first-order reach). Transitive reach (a file that uses react via a component) is **not** counted, so these are lower bounds on true blast radius.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
