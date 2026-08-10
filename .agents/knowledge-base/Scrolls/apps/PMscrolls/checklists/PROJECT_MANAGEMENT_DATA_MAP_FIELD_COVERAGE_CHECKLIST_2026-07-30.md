# Project Management Data Map Field Coverage Checklist - 2026-07-30

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **5/5 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Scope: improve `/projects/manager/data-map` so every Project Management source table row exposes useful field coverage, not just raw field/view counts.

- [x] Confirm the active Project Management Data Map component, route policy, and drift-test ownership.
  - Evidence 2026-07-30: `apps/project-management-app/README.md` lists `/projects/manager/data-map` as the hand-maintained Data Map surface with `src/app/data-map-drift.test.ts` as its route-link gate; active source is `apps/project-management-app/src/app/project_mangement_components/ProjectManagerWorkspacePages/ProjectManagerDataMapWorkspacePage.tsx`.
- [x] Add structured field metadata to every Airtable source-map table entry.
  - Evidence 2026-07-30: `ProjectManagerDataMapWorkspacePage.tsx` now has matching `table:` and `fieldGroups:` counts for all 28 source-map table entries.
- [x] Render the improved field coverage in the Data Map UI without changing app boundaries.
  - Evidence 2026-07-30: each Airtable source-map card now renders its `fieldGroups` as visible "Field coverage" chips inside the existing `/projects/manager/data-map` component.
- [x] Extend the drift gate so every source-map table keeps useful field coverage and no reference/target rows regress.
  - Evidence 2026-07-30: `data-map-drift.test.ts` asserts every source-map table has at least four non-empty field coverage groups while retaining the promoted reference/target row guard.
- [x] Run focused verification and record residual blockers separately from unrelated PM worktree debt.
  - Evidence 2026-07-30: `bun test app/data-map-drift.test.ts` passed 5 tests, including the new source-table field coverage guard; `bun run --cwd apps/project-management-app/src/app lint` exited 0 with 16 existing warnings outside the edited Data Map files.
  - Residual blocker 2026-07-30: `bun run --cwd apps/project-management-app/src/app check-types` still exits 2 on existing PM app type errors and missing dependency declarations outside this Data Map change.
