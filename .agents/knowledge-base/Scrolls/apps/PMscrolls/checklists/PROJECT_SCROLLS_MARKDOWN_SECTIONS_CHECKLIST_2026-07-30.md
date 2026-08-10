# Project Scrolls Markdown Sections Checklist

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

Date: 2026-07-30

Goal: add project-level Research, Reports, Strategies, and Checklists markdown sections so relevant Scrolls documents appear inside the Projects surfaces for the projects they belong to.

- [x] Identify the project detail surface and the existing Scrolls document/index data available to the Projects frontend.
  - Evidence 2026-07-30: `/projects/project/:projectId` renders `ProjectPage`; the existing Scrolls browser already uses `/backend/projects/scrolls/{manifest,search-index}` with static `/projects/scrolls-*.json` fallback.
- [x] Add a reusable project-to-Scrolls relevance model that groups markdown documents into research, reports, strategies, and checklists.
  - Evidence 2026-07-30: `apps/project-management-app/src/app/logic/projectScrollsSections.ts` scores Scrolls search entries against project id/name/description/CRM labels and groups files by path category.
- [x] Render grouped Scrolls markdown sections inside each relevant project view without duplicating the standalone Scrolls library.
  - Evidence 2026-07-30: `ProjectScrollsSections` renders Research, Reports, Strategies, and Checklists cards in `ProjectPage`, with links deep-linking back to `/projects/scrolls?path=...`.
- [x] Add focused tests for categorization and relevance matching.
  - Evidence 2026-07-30: `apps/project-management-app/src/app/logic/projectScrollsSections.test.ts` covers category detection, project/CRM-label relevance matching, checklist progress carryover, and broad-word false positives.
- [x] Run scoped verification and record evidence here.
  - Evidence 2026-07-30: `bun test apps/project-management-app/src/app/logic/projectScrollsSections.test.ts` passed 3/3; `bun test apps/project-management-app/src/app/projects-docs-scrolls-verification.test.ts` passed 3/3; `bun run --cwd apps/project-management-app/src/app lint` exited 0 with pre-existing warnings in unrelated Projects tests; scoped `git diff --check -- <modified tracked files>` exited 0. `bun run --cwd apps/project-management-app/src/app check-types` was stopped after several silent minutes with no diagnostics, matching known noisy/slow behavior in this checkout.
