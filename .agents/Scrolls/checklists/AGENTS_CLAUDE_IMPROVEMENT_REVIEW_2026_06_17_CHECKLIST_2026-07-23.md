---
status: active
source-report: .agents/reports/agents-and-models/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md
source-basename: AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md
category: agents-and-models
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026_06_17_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026_06_17 — execution checklist

Source report: `AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md` (`.agents/reports/agents-and-models/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Agents And Claude Improvement Review - 2026-06-17 — sections: Scope; Changes Applied; Verification; Remaining Improvements.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/agents-and-models/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Changes Applied

- [ ] Assess & close: Updated report placement guidance to use `.agents/reports/<category>/` and the report manifest instead of the old flat `.agents/reports/` root.
- [ ] Assess & close: Replaced stale checklist paths with `.agents/Scrolls/checklists/` and `.agents/apps/*scrolls/checklists/`.
- [ ] Assess & close: Replaced stale boundary references with `launch/boundaries.yml`.
- [ ] Assess & close: Replaced stale `packages/...`, `apps/front-end`, `apps/crm-tool`, `apps/app-shell-next`, and `services/creative-app/...` examples with live `libraries/...`, current app paths, and `services/creative/design-pipeline/...`.
- [ ] Assess & close: Rebuilt `.agents/agents/AGENT_CONTEXT.md` as a compact current jump table with correct relative links.
- [ ] Assess & close: Fixed hidden agent parent links and active pod README navigation.
- [ ] Assess & close: Updated multi-agent topology docs and `system-manifest.json` from the removed `services/sandbox/agents` layout to `.agents/agents`.
- [ ] Assess & close: Repointed agent schema `$ref` values and swarm manifest schema paths to `services/App-Shell/memory/common-agent-output.schema.json`.

### Phase 3 — Verification

- [ ] Assess & close: Markdown link check: 27 reviewed docs, 128 local links, 0 broken links.
- [ ] Assess & close: JSON validation: 24 `.agents/agents` schema/manifest JSON files parsed successfully.
- [ ] Assess & close: Schema target validation: all `$ref` and swarm `shared_context.schema` targets exist.
- [ ] Assess & close: Stale-path scan now only reports intentional warnings/category names:
- [ ] Assess & close: `platform-and-devops/` report category text.
- [ ] Assess & close: "not `packages/`" guidance in placement docs.
- [ ] Assess & close: the legacy note explaining the old `services/sandbox/agents/...` path.

### Phase 4 — Remaining Improvements

- [ ] Assess & close: Decide whether `repo.manifest.json` should replace the legacy `packages` layer with the live `libraries` layer. This affects architecture-source semantics, so it should be handled as an ownership decision, not a doc cleanup.
- [ ] Assess & close: Reconcile `module-catalog.yml` entries that point at `apps/customer-success-app`; that path is missing in this checkout, while other app roots exist under `apps/`.
- [ ] Assess & close: Add a small reusable `.agents` doc checker that validates local markdown links, JSON parseability, and agent schema `$ref` targets. The ad hoc Node checks used here should become a script if agents keep editing these files.
- [ ] Assess & close: Run `bun run memory:refresh` after the owner approves the manifest/catalog decisions so `.agents/MEMORY.md` reflects the current layout.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/agents-and-models/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
