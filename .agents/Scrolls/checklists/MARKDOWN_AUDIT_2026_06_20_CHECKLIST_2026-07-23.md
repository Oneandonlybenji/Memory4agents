---
status: active
source-report: .agents/reports/strategy-and-assessments/markdown-audit-2026-06-20.md
source-basename: markdown-audit-2026-06-20.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/MARKDOWN_AUDIT_2026_06_20_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# MARKDOWN_AUDIT_2026_06_20 — execution checklist

Source report: `markdown-audit-2026-06-20.md` (`.agents/reports/strategy-and-assessments/markdown-audit-2026-06-20.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Markdown Audit — files outside `.agents/` — sections: Inventory; 1. Broken relative links — 234 across 318 docs; 2. Root README.md is stale and non-portable; 3. Systemic stale boilerplate header — packages/docs/README_INDEX.md; 4. Untracked docs — 388 files; 5. Marketing-site content is duplicated 2–3× (divergent); 6. Generated artifacts on disk (informational — correctly gitignored); Recommended actions (priority order).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/markdown-audit-2026-06-20.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. Root README.md is stale and non-portable

- [ ] Assess & close: `apps/creative-app/db/postgres-schema/README.md`
- [ ] Assess & close: `libraries/artifacts/schema-packs/creative/postgres/README.md`

### Phase 3 — 4. Untracked docs — 388 files

- [ ] Assess & close: **356** are under `apps/customer-success-app/sites/**` — see §5 (duplicate site copies).
- [ ] Assess & close: **22** are operational artifacts that arguably *should* be tracked or deliberately ignored, currently neither:
- [ ] Assess & close: `apps/chat-app/PROVIDER_FALLBACK_RUNBOOK.md`
- [ ] Assess & close: `apps/crm-app/OPERATIONAL_READINESS.md`, `OPERATIONAL_RUNBOOK.md`
- [ ] Assess & close: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`
- [ ] Assess & close: `apps/crm-app/scrolls/checklists/*` (4 dated checklists)
- [ ] Assess & close: `design_system/checklists/app-components/*` (13 component checklists) + `design_system/base/checklists/shader-tokenization/audit-latest.md`
- [ ] Assess & close: ~10 misc (`apps/app-shell-app/platform-ops/ANALYTICS-AND-DOMAINS-GO-LIVE.md`, site reports, etc.)

### Phase 4 — 6. Generated artifacts on disk (informational — correctly gitignored)

- [ ] Assess & close: `apps/project-management-app/public/scrolls-docs/` — 719 generated docs, **gitignored** (correct).
- [ ] Assess & close: `apps/app-shell-app/model-inventory/out/` — generated, gitignored (correct).
- [ ] Assess & close: `*/sandbox-apps/*` (133) — vendored Figma/community exports; their READMEs/ATTRIBUTIONS account for many of the §1 broken links but are not ours to fix.

### Phase 5 — Recommended actions (priority order)

- [ ] Assess & close: **Root `README.md`** — strip the 5 absolute `/mnt/wsl/...61c89deb.../` links + `./apps/sandbox`; make them repo-relative. (Also the 2 other docs in §2.) *Highest value, user-facing, ~1 file.*
- [ ] Assess & close: **Fix the README-header generator** so the `packages/docs/README_INDEX.md` / `../AGENTS.md` links resolve (61 files) — fix the template + regenerate, don't hand-edit.
- [ ] Assess & close: **De-duplicate the marketing sites** (§5) — choose canonical `sites/<name>`, drop the `cs-app/Active` and untracked `cs-app/sites` copies. Largest cleanup win.
- [ ] Assess & close: **Resolve the 22 untracked operational docs** (§4) — track or ignore them explicitly.
- [ ] Assess & close: **Sweep remaining broken links** in first-party docs (`services/chat/.../security/README.md`, `launch/README.md`, etc.) after #2 removes the systemic ones.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/markdown-audit-2026-06-20.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
