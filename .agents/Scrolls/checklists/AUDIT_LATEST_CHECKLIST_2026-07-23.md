---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/base/checklists/shader-tokenization/audit-latest.md
source-basename: audit-latest.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/AUDIT_LATEST_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# AUDIT_LATEST — execution checklist

Source report: `audit-latest.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/base/checklists/shader-tokenization/audit-latest.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Shader Tokenization Audit — sections: Policy.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/base/checklists/shader-tokenization/audit-latest.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Policy

- [ ] Assess & close: Production/shared shaders must expose token/config markers and cannot keep known raw brand-color symbols.
- [ ] Assess & close: Production/shared shader uniforms must be classified as visual token, runtime data, or documented exception.
- [ ] Assess & close: Shader token fallback values must remain inside their descriptor ranges.
- [ ] Assess & close: Production color uniforms must declare whether values are `srgb-normalized` or `linear`.
- [ ] Assess & close: Raw `vec3(...)` and `vec4(...)` counts are audit signals, not automatic failures; algorithmic constants and documented preset matrices are handled through the exception table.
- [ ] Assess & close: Sandbox/community shaders are warning-only until their token config patterns stabilize.
- [ ] Assess & close: Machine-readable output: [audit-latest.json](<audit-latest.json>)

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/base/checklists/shader-tokenization/audit-latest.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
