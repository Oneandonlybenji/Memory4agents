---
status: active
source-report: .agents/reports/strategy-and-assessments/DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md
source-basename: DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/DB_GUARDS_AND_TYPECHECK_VALIDATION_2026_06_26_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# DB_GUARDS_AND_TYPECHECK_VALIDATION_2026_06_26 — execution checklist

Source report: `DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md` (`.agents/reports/strategy-and-assessments/DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** DB Guards & Typecheck Validation — All Apps — sections: Method & environment caveats; Part A — DB guards; Part B — Typecheck validation; Top findings — prioritized action list; Appendix — evidence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Part A — DB guards

- [ ] Assess & close: ✅ **Duplicate versions:** clean. `OK: no duplicate Flyway versions across 2 migration root(s).`
- [ ] Assess & close: ⚠️ **Version gaps (source):** doctor reports **4 gaps, 2 unallowed** — `missing source after V188: V189` and `missing source after V201: V202`.
- [ ] Assess & close: ✅ **Duplicate bodies:** 2, both **allowed** (creative `V98/V108`, platform throttle-buckets `V106/V109`).
- [ ] Assess & close: Migration roots scanned: `services/chat/chat-gateway/.../db/migration` and `services/App-Shell/app-shell/.../db/app-shell/migration`. 228 source migrations; latest `V232__add_crm_ui_backed_fields.sql`; suggested next `V233`.
- [ ] Assess & close: 🟡 **`V232` resolved-but-not-applied / "1 pending"** — **expected/benign.** This is the single latest migration head (the CRM UI-backed fields added on this branch — see memory `crm-ui-backed-fields`). Local Docker is simply one migration behind; not a gap. Frame as "local DB one behind," not a failure.
- [ ] Assess & close: 🔴 **`V202` applied-with-no-source** — **genuine drift.** Doctor: `applied migration V202 has no source file: add customer success escalations`. Flyway confirms `Detected applied migration not resolved locally: 202`.
- [ ] Assess & close: 🔴 **`V179` applied-not-resolved** — flagged by flyway (`Detected applied migration not resolved locally: 179`). Likely the same class as V202 (applied locally, source since moved/removed).
- [ ] Assess & close: These three (V179, V202, and the V189/V202 source gaps) point at migrations that were **applied to the local DB but whose source files no longer resolve** — consistent with file moves during the structure cleanup. **Action:** decide whether to restore the source files or `flyway repair`/baseline the local volume. In clean CI these applied-history reds should not appear; the **source gaps (V189, V202) will**.

### Phase 3 — Part B — Typecheck validation

- [ ] Assess & close: Root `check-types` = `scripts/dev/run-turbo-task.mjs check-types --continue=always` → turbo `check-types` task across the workspace (75 tasks).
- [ ] Assess & close: 🟢 **CI runs full `bun run check-types`** on PR + main (`ci.yml` lines 142, 327), plus targeted `design_system/base` and `libraries/platform/ui` typechecks (lines 119–120, 310–311).
- [ ] Assess & close: ⚠️ Guardrails note an existing 🟡 caveat: typecheck matrix breadth (`mobile-app`, `game` added; no `sandbox` package). Both `mobile-app` and `webApp` tasks ran and passed here.
- [ ] Assess & close: **App surfaces:** `crm-app`, `project-management-app`
- [ ] Assess & close: **App-shell platform pkgs:** `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/static-server`
- [ ] Assess & close: **Libraries:** `@wa-aas/forms-react`, `@wa-aas/ui`, `@wa-aas/ui-kit`, `@wa-aas/airtable`
- [ ] Assess & close: **Contracts:** `@wa-aas/contracts`, `@wa-aas/chat-contracts`, `@wa-aas/creative-contracts`, `@wa-aas/finance-contracts`, `@wa-aas/sandbox-contracts`
- [ ] Assess & close: **Creative plugins:** `…creative-manager-plugin-figma`, `…creative-management-plugin-video`

### Phase 4 — Top findings — prioritized action list

- [ ] Assess & close: 🔴 **Fix the CI DB guards (broken).** Repoint `services/App-Shell/scripts/root-command-aliases.json` (and the 9 `data-ownership.json` contracts) from the deleted `services/sandbox/scripts/db/` to `apps/app-shell-app/platform-ops/scripts/db/`; and either add the missing `db:migrations:applied-edit-check` script or remove/replace the two `ci.yml` references. Then update the 🟢/🔴 flags in `guardrails/CODE-QUALITY-AND-CI.md` + `RELEASE-AND-RUNTIME-OPS.md`.
- [ ] Assess & close: 🔴 **Resolve the migration source gaps & local applied drift:** restore/relocate the missing sources behind `V189` and `V202` (and reconcile applied `V179`/`V202`), or `flyway repair`/baseline the local volume. `V232` pending is benign (apply locally to clear).
- [ ] Assess & close: 🔴 **Fix `@sandbox/*` and `@wa-aas/workspace-ui/*`/`@wa-aas/contracts/*` resolution** — the top two typecheck causes (~330+ errors) and almost certainly cleanup fallout. Restore the path aliases / package `exports` maps; this clears most of the 714 TS2307s and most of the contract + app-shell-platform failures at once.
- [ ] Assess & close: 🟡 **Fix mirrored-components deps** (`gsap`, `@wa-aas/checkout-core/view-models`, `recharts` `Rectangle`, `verbatimModuleSyntax` imports) at the **mirrored source**, which clears `forms-react`/`static-server`/`ui-kit`/`workspace-ui` consumer reds.
- [ ] Assess & close: 🟡 **`crm-app`:** one-line `next.config.ts` extension fix.
- [ ] Assess & close: 🟡 **`project-management-app`:** restore its missing deps/tsconfig paths, then fix the 2 real `unknown`-type errors in `Layout.tsx`.
- [ ] Assess & close: ℹ️ **Note the misleading `app-shell-app` green** — its platform sub-packages fail; don't trust the top-level task alone.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
