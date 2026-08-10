---
status: active
source-report: .agents/reports/frontend-and-design/component-index/by-area/tool-xx-4-creative-manager-plugin-figma.md
source-basename: tool-xx-4-creative-manager-plugin-figma.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA — execution checklist

Source report: `tool-xx-4-creative-manager-plugin-figma.md` (`.agents/reports/frontend-and-design/component-index/by-area/tool-xx-4-creative-manager-plugin-figma.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component index — `tool/XX.&4. Creative Manager Plugin - Figma`.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/mcp/figma/backlog/figma/checklists/creative-competitive-ads-to-figma-tool-2026-07-16.md` — 8/8 done (100%), name-overlap score 3
  - `.agents/mcp/figma/backlog/figma/legacy/figma-creative-assets-checklist.md` — 51/93 done (55%), name-overlap score 2
  - `.agents/mcp/figma/backlog/figma/checklists/figma-creative-assets-checklist.md` — 48/76 done (63%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/component-index/by-area/tool-xx-4-creative-manager-plugin-figma.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/component-index/by-area/tool-xx-4-creative-manager-plugin-figma.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
