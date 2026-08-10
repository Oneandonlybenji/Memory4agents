---
status: active
source-report: .agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md
source-basename: APP_SHELL_APP_STRUCTURE_PLAN.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_APP_STRUCTURE_PLAN_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# APP_SHELL_APP_STRUCTURE_PLAN — execution checklist

Source report: `APP_SHELL_APP_STRUCTURE_PLAN.md` (`.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** app-shell-app — Folder-Structure + Design-System Consolidation Plan — sections: Decisions locked with the user; P2 completion evidence; P3 completion evidence; P4 completion evidence; P5 completion evidence; P6 completion evidence; Current state — the tangle (verified); Target end-state.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Decisions locked with the user

- [ ] Assess & close: **Source stays authored in-app, app consumes the kit.** Keep components authored in `apps/app-shell-app/shell_components/` (the generator pipeline depends on this); finish wiring the app to import **only** from `@wa-aas/ui-kit`; retire the legacy `@wa-aas/ui` symlink package and the `next.config` bypass alias. One design-system entry point.
- [ ] Assess & close: **Sandbox is in scope.** Audit `src/sandbox/sandbox_components/` (42 components, 0 imports from the main shell) — migrate primitive duplicates onto the kit, extract or delete the isolated tools SPA.

### Phase 3 — P2 completion evidence

- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md)
- [ ] Assess & close: Sandbox classification: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- [ ] Assess & close: App root ownership map: [apps/app-shell-app/STRUCTURE_OWNERSHIP.md](../../../apps/app-shell-app/STRUCTURE_OWNERSHIP.md)
- [ ] Assess & close: Boundary ADR: [APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md](./APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md)
- [ ] Assess & close: Verification: `bun run check:repo-structure`, `bun run --cwd apps/app-shell-app/src/app build`, Creative and Tech `check-types`, mirrored-components `check:drift`/`check-types`, and `design_system/scripts/check-app-component-boundaries.mjs` all exit 0. Known warnings remain the P1 App Shell build warnings for `motion.tsx` dynamic import and the sandbox `react-router-dom`/`react-router` version mismatch.

### Phase 4 — P3 completion evidence

- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md)
- [ ] Assess & close: Deleted App Shell sandbox files: `DeviceInfoModal.tsx`, `EnhancedModal.tsx`, `KeyboardShortcuts.tsx`, `MiscModal.tsx`, `PartnerAgentChat.tsx`, `PixelTrackingExample.tsx`, and `chat/ChatPreferenceControls.tsx`.
- [ ] Assess & close: Classification update: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- [ ] Assess & close: Verification: deleted-path search has no matches, `bun run --cwd apps/app-shell-app/src/app build` exits 0, `node design_system/scripts/check-app-component-boundaries.mjs` exits 0, and `bun run check:repo-structure` exits 0 after generated `.turbo` cleanup. The P3-era `check-types` blocker is closed in P4; it was a stale `typeRoots`/resolver issue, not a deleted-file regression.

### Phase 5 — P4 completion evidence

- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md)
- [ ] Assess & close: Type resolution fix: removed the stale App Shell `typeRoots` override, mirrored required app build resolver paths into `apps/app-shell-app/src/app/tsconfig.json`, and added three CRM compatibility shims for workspace-ui components that legacy sandbox tabs import by relative path.
- [ ] Assess & close: Strict TypeScript fixups: normalized optional IDs/counts, callback types, nullable refs, optional browser APIs, map inference, and readonly viewport labels in the sandbox/workspace-ui surfaces that became visible once resolution advanced.
- [ ] Assess & close: Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits 0; `bun run --cwd apps/app-shell-app/src/app build` exits 0 with 54/54 static routes and the known App Shell warnings still present; `bun run check:repo-structure` exits 0 after removing the generated root `.turbo` cache, with only the known 2384 baseline violations reported.

### Phase 6 — P5 completion evidence

- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md)
- [ ] Assess & close: Ownership map: [apps/app-shell-app/STRUCTURE_OWNERSHIP.md](../../../apps/app-shell-app/STRUCTURE_OWNERSHIP.md)
- [ ] Assess & close: App README: [apps/app-shell-app/README.md](../../../apps/app-shell-app/README.md)
- [ ] Assess & close: Catalog-backed anchors recorded: `app-shell-app`, `mobile-app`, merged sandbox note, `app-shell-platform-ops`, `database-platform`, and `ui-kit`. `services/App-Shell/platform-ops` resolves to `apps/app-shell-app/platform-ops`, so the app-local directory remains the backing source for the cataloged ops service path in this checkout.
- [ ] Assess & close: Move decision: no physical moves were executed. Directories without clear catalog extraction ownership remain documented as co-located or transitional until a later move updates aliases, scripts, compose mounts, docs, and gates together.
- [ ] Assess & close: Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits 0; `bun run check:repo-structure` exits 0 with only the known 2384 baseline violations; scoped `git diff --check` exits 0.

### Phase 7 — P6 completion evidence

- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md)
- [ ] Assess & close: Guardrail note: [.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md](../../knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md)
- [ ] Assess & close: Linked references: [.agents/knowledge-base/guardrails/ARCHITECTURE-AND-BOUNDARIES.md](../../knowledge-base/guardrails/ARCHITECTURE-AND-BOUNDARIES.md), [.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md](../../knowledge-base/guardrails/CODE-QUALITY-AND-CI.md), and [apps/app-shell-app/README.md](../../../apps/app-shell-app/README.md)
- [ ] Assess & close: Status recorded: `bun run check:repo-structure` is CI-live; App Shell component-boundary, ui-kit drift/typecheck, App Shell typecheck, and App Shell build remain manual gates for structure/design-system slices.
- [ ] Assess & close: Verification: `node design_system/scripts/check-app-component-boundaries.mjs`, `bun run --cwd design_system/base/mirrored-components check:drift`, `bun run --cwd design_system/base/mirrored-components check-types`, `bun run --cwd apps/app-shell-app/src/app check-types`, `bun run check:repo-structure`, and scoped `git diff --check` all exit 0.
- [ ] Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md)
- [ ] Assess & close: Classification update: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- [ ] Assess & close: Deleted App Shell sandbox files: `MobileChatDemo.tsx`, `MobileChatInput.tsx`, `SystemStatusBar.tsx`, and `TokenUsageCard.tsx`.

### Phase 8 — Current state — the tangle (verified)

- [ ] Assess & close: **The inversion is deliberate.** The repo's pipeline is *author in-app → generate `@wa-aas/ui-kit` over it*. The `mirrored-components/README.md` states the goal verbatim: "App code should consume reusable UI from `@wa-aas/ui-kit` instead of importing from app-local duplicate component folders." → Relocating the source *out* of the app would fight the generator. **Do not move the authored files.**
- [ ] Assess & close: **The mirror is a physical COPY, not a symlink** (`shell_components/card.tsx` and the mirror's copy have different inodes). So the authored source is **duplicated** into `design_system/base/mirrored-components/apps/**`, kept in sync only by `check:drift` (ORPHAN/GAP guard). What populates that copy is **not yet pinned down** — `generate-kit.mjs` only writes wiring (`index.ts`, `features.ts`, `package.json`…), not the source files. → **Phase 0 discovery item.**
- [ ] Assess & close: **app-shell-app never uses the kit's copy.** Its bypass alias resolves `@wa-aas/ui-kit` to its *own* `shell_components`, while other apps (chat, creative, crm, tech) resolve it to the `design_system` copy. Two apps, two resolutions of the same import — the core incoherence to remove.
- [ ] Assess & close: **The 108 `src/app/components` are real app pages, not DS duplicates** (only 1 of 108 is a thin re-export). They are **out of dedup scope** — they're app-owned page/feature code.

### Phase 9 — Phased plan

- [ ] Assess & close: **Pin the mirror sync mechanism.** Find what populates `design_system/base/mirrored-components/apps/**` (search for a sync/copy script; check `package.json` `generate`/`sync` scripts, turbo tasks). Determine: copy-on-generate, separate sync step, or a one-time manual copy. *This decides whether Phase 1 is safe.*
- [ ] Assess & close: **Snapshot drift now:** `bun run --cwd design_system/base/mirrored-components check:drift` → record ORPHAN/GAP baseline.
- [ ] Assess & close: **Inventory the real import graph:** which `@wa-aas/*` UI specifiers app-shell-app uses, and which resolve via the bypass alias vs the package. Save as the migration worklist.
- [ ] Assess & close: Ensure the app declares `@wa-aas/ui-kit: workspace:*` and that the package resolves to the **generated** `design_system/base/mirrored-components` (not the app's own `shell_components`).
- [ ] Assess & close: **Remove the `next.config.ts` bypass alias** (`@wa-aas/ui-kit → shell_components`); let it resolve to the real package. Keep `@wa-aas/ui-kit/tokens.css` mapping if the app's token CSS differs.
- [ ] Assess & close: **Retire `@wa-aas/ui`** (`libraries/platform/ui`): repoint any importer to `@wa-aas/ui-kit`; leave a thin deprecation re-export only if external consumers still need it, else delete the symlink package.
- [ ] Assess & close: Build app-shell-app standalone; fix resolution fallout (feature-tier aliases the kit expects from the host).
- [ ] Assess & close: Diff `shell_components/*` exports against anything re-implemented elsewhere in the app; where the kit already provides it, replace local imports with the kit export.

### Phase 10 — Overall effort & risks

- [ ] Assess & close: **Tier:** Heavy / Long overall (cross-cutting: 1 app + 4 mirrored apps + 2 libraries + generator). Phases 0–2 are the safe, high-value core (Moderate/Short). Phases 3–4 carry the real risk and should be gated on a clean build from 1–2.
- [ ] Assess & close: **Top risk:** the generator (`generate-kit.mjs`) hard-codes app paths and the mirror is a *copy* — any source move or wiring change must be reconciled with it or the next `generate` run clobbers the work. Phase 0 must pin the sync mechanism first.
- [ ] Assess & close: **Sequencing:** 0 → 1 → 2 (unify + dedup, low risk) → 3 (sandbox) → 4 (structure moves) → 5 (guardrails). Commit after each phase; the whole `apps/server-launcher/` + prior untracked work still needs tracking for `git clean` durability.

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
