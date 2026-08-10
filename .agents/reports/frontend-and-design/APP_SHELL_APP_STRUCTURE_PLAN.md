# app-shell-app — Folder-Structure + Design-System Consolidation Plan

**Date:** 2026-06-12 · **Branch:** `cleanup/app-shell-structure`
**Goal (user):** optimize the `apps/app-shell-app` folder structure and have all of its UI components sourced from a single design system.

**Execution checklists:** [P0 - Discovery And Safety Net](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md) |
[P1 - UI Kit Unification And Local Dedup](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md) |
[P2 - Sandbox, Structure, And Guardrails](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md) |
[P3 - Sandbox Dead Components](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md) |
[P4 - App Shell Check-Types Recovery](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md) |
[P5 - Folder Ownership Map](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md) |
[P6 - Guardrails Docs](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md) |
[P7 - Sandbox Tail Cleanup](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md)

**Current execution state:** P7 / sandbox tail cleanup is complete. `@wa-aas/ui-kit` resolves through the generated package, App Shell bypass aliases are removed, sandbox ownership is documented, the old full-SPA `Layout.tsx` filename was renamed to `SandboxSpaLayout.tsx`, dead `@sandbox-legacy` aliases are removed, eleven unused sandbox components are deleted across P3/P7, the remaining sandbox component tail candidates are closed, the App Shell build exits 0, App Shell `check-types` exits 0, and the structure/docs/type-check guardrails are recorded in the P2/P3/P4/P5/P6/P7 checklists. No broad physical folder moves have been executed.

## Decisions locked with the user

1. **Source stays authored in-app, app consumes the kit.** Keep components authored in `apps/app-shell-app/shell_components/` (the generator pipeline depends on this); finish wiring the app to import **only** from `@wa-aas/ui-kit`; retire the legacy `@wa-aas/ui` symlink package and the `next.config` bypass alias. One design-system entry point.
2. **Sandbox is in scope.** Audit `src/sandbox/sandbox_components/` (42 components, 0 imports from the main shell) — migrate primitive duplicates onto the kit, extract or delete the isolated tools SPA.

## P2 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md)
- Sandbox classification: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- App root ownership map: [apps/app-shell-app/STRUCTURE_OWNERSHIP.md](../../../apps/app-shell-app/STRUCTURE_OWNERSHIP.md)
- Boundary ADR: [APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md](./APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md)
- Verification: `bun run check:repo-structure`, `bun run --cwd apps/app-shell-app/src/app build`, Creative and Tech `check-types`, mirrored-components `check:drift`/`check-types`, and `design_system/scripts/check-app-component-boundaries.mjs` all exit 0. Known warnings remain the P1 App Shell build warnings for `motion.tsx` dynamic import and the sandbox `react-router-dom`/`react-router` version mismatch.

## P3 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md)
- Deleted App Shell sandbox files: `DeviceInfoModal.tsx`, `EnhancedModal.tsx`, `KeyboardShortcuts.tsx`, `MiscModal.tsx`, `PartnerAgentChat.tsx`, `PixelTrackingExample.tsx`, and `chat/ChatPreferenceControls.tsx`.
- Classification update: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- Verification: deleted-path search has no matches, `bun run --cwd apps/app-shell-app/src/app build` exits 0, `node design_system/scripts/check-app-component-boundaries.mjs` exits 0, and `bun run check:repo-structure` exits 0 after generated `.turbo` cleanup. The P3-era `check-types` blocker is closed in P4; it was a stale `typeRoots`/resolver issue, not a deleted-file regression.

## P4 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md)
- Type resolution fix: removed the stale App Shell `typeRoots` override, mirrored required app build resolver paths into `apps/app-shell-app/src/app/tsconfig.json`, and added three CRM compatibility shims for workspace-ui components that legacy sandbox tabs import by relative path.
- Strict TypeScript fixups: normalized optional IDs/counts, callback types, nullable refs, optional browser APIs, map inference, and readonly viewport labels in the sandbox/workspace-ui surfaces that became visible once resolution advanced.
- Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits 0; `bun run --cwd apps/app-shell-app/src/app build` exits 0 with 54/54 static routes and the known App Shell warnings still present; `bun run check:repo-structure` exits 0 after removing the generated root `.turbo` cache, with only the known 2384 baseline violations reported.

## P5 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md)
- Ownership map: [apps/app-shell-app/STRUCTURE_OWNERSHIP.md](../../../apps/app-shell-app/STRUCTURE_OWNERSHIP.md)
- App README: [apps/app-shell-app/README.md](../../../apps/app-shell-app/README.md)
- Catalog-backed anchors recorded: `app-shell-app`, `mobile-app`, merged sandbox note, `app-shell-platform-ops`, `database-platform`, and `ui-kit`. `services/App-Shell/platform-ops` resolves to `apps/app-shell-app/platform-ops`, so the app-local directory remains the backing source for the cataloged ops service path in this checkout.
- Move decision: no physical moves were executed. Directories without clear catalog extraction ownership remain documented as co-located or transitional until a later move updates aliases, scripts, compose mounts, docs, and gates together.
- Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits 0; `bun run check:repo-structure` exits 0 with only the known 2384 baseline violations; scoped `git diff --check` exits 0.

## P6 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md)
- Guardrail note: [.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md](../../knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md)
- Linked references: [.agents/knowledge-base/guardrails/ARCHITECTURE-AND-BOUNDARIES.md](../../knowledge-base/guardrails/ARCHITECTURE-AND-BOUNDARIES.md), [.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md](../../knowledge-base/guardrails/CODE-QUALITY-AND-CI.md), and [apps/app-shell-app/README.md](../../../apps/app-shell-app/README.md)
- Status recorded: `bun run check:repo-structure` is CI-live; App Shell component-boundary, ui-kit drift/typecheck, App Shell typecheck, and App Shell build remain manual gates for structure/design-system slices.
- Verification: `node design_system/scripts/check-app-component-boundaries.mjs`, `bun run --cwd design_system/base/mirrored-components check:drift`, `bun run --cwd design_system/base/mirrored-components check-types`, `bun run --cwd apps/app-shell-app/src/app check-types`, `bun run check:repo-structure`, and scoped `git diff --check` all exit 0.

m## P7 completion evidence

- Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md](../checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md)
- Classification update: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
- Deleted App Shell sandbox files: `MobileChatDemo.tsx`, `MobileChatInput.tsx`, `SystemStatusBar.tsx`, and `TokenUsageCard.tsx`.
- Baseline cleanup: removed stale `MobileChatDemo.tsx` entries from `apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json` and `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`.
- Verification: deleted-path search has no matches for the App Shell sandbox paths, both edited baseline JSON files parse, `bun run --cwd apps/app-shell-app/src/app check-types` exits 0, `bun run --cwd apps/app-shell-app/src/app build` exits 0 with 54/54 static routes and the known App Shell warnings, `node design_system/scripts/check-app-component-boundaries.mjs` exits 0, `bun run check:repo-structure` exits 0 with only the known 2384 baseline violations after post-build root `.turbo` cleanup, and scoped `git diff --check` exits 0. The broader app-service/cross-app guards were attempted but still fail on existing repo-wide unapproved violations unrelated to the deleted sandbox files.

---

## Current state — the tangle (verified)

The "design system" is **four overlapping names**, and the canonical React source physically lives **inside the app**:

| Layer | Path | Package | Role (verified) |
|---|---|---|---|
| Authored source | `apps/app-shell-app/shell_components/` | — | **77 real `.tsx`** (73 real + 4 re-export shims). README: "the only place to edit." |
| Legacy lib | `libraries/platform/ui/` | `@wa-aas/ui` | `src` is a **symlink → app's shell_components**. README: "legacy compatibility shim." |
| Intended DS | `design_system/base/mirrored-components/` | `@wa-aas/ui-kit` | `index.ts`/`features.ts` **auto-generated** by `tooling/generate-kit.mjs`, walking `mirrored-components/apps/**`. README: the migration target. |
| App bypass | `apps/app-shell-app/src/app/next.config.ts` | — | aliases `@wa-aas/ui-kit` **directly to `shell_components`**, bypassing the generated package. |

**Key facts that shape the plan:**

- **The inversion is deliberate.** The repo's pipeline is *author in-app → generate `@wa-aas/ui-kit` over it*. The `mirrored-components/README.md` states the goal verbatim: "App code should consume reusable UI from `@wa-aas/ui-kit` instead of importing from app-local duplicate component folders." → Relocating the source *out* of the app would fight the generator. **Do not move the authored files.**
- **The mirror is a physical COPY, not a symlink** (`shell_components/card.tsx` and the mirror's copy have different inodes). So the authored source is **duplicated** into `design_system/base/mirrored-components/apps/**`, kept in sync only by `check:drift` (ORPHAN/GAP guard). What populates that copy is **not yet pinned down** — `generate-kit.mjs` only writes wiring (`index.ts`, `features.ts`, `package.json`…), not the source files. → **Phase 0 discovery item.**
- **app-shell-app never uses the kit's copy.** Its bypass alias resolves `@wa-aas/ui-kit` to its *own* `shell_components`, while other apps (chat, creative, crm, tech) resolve it to the `design_system` copy. Two apps, two resolutions of the same import — the core incoherence to remove.
- **The 108 `src/app/components` are real app pages, not DS duplicates** (only 1 of 108 is a thin re-export). They are **out of dedup scope** — they're app-owned page/feature code.

**App top-level sprawl (file counts):**

```
sandbox-apps   5472   demos / vendored SPAs (not the main shell)
src            1066   the actual Next.js app (app/, app-shell/, sandbox/, pages/, lib/…)
platform        603   in-app copy of app-shell/* platform code (generator reads this)
platform-ops    309   ops scripts (config, db, deploy, dev, e2e, quality…)
content         291   per-domain content modules
shell_pages      94
shell_components 81    authored DS source
model-inventory  31
mobile-app       27
schema_shell      8
desktop           7
db                1
```

The app root mixes a Next.js surface with ops scripts, schemas, demos, a mobile shell, and the DS source — that breadth is the folder-structure target.

---

## Target end-state

```
ONE design-system entry:  @wa-aas/ui-kit   (generated over in-app shell_components)
  ├─ @wa-aas/ui-kit            reusable primitives (flat) + app-shell chrome (namespaced)
  ├─ @wa-aas/ui-kit/primitives same primitives
  └─ @wa-aas/ui-kit/features   host-coupled features

apps/app-shell-app imports ONLY @wa-aas/ui-kit
  ├─ next.config bypass alias  ......... REMOVED
  ├─ @wa-aas/ui (libraries/platform/ui)  RETIRED (or thin deprecation re-export)
  ├─ src/app/components/*  ............. app pages (unchanged; not DS)
  └─ src/sandbox/sandbox_components/*  . primitive dupes → kit; isolated SPA extracted/deleted

apps/app-shell-app root  ............... narrowed to the app surface + clearly-labelled
                                         co-located concerns (ops/schema/demos moved or flagged)
```

---

## Phased plan

Each phase ends green-buildable on its own. Tiers per repo `CLAUDE.md`.

### Phase 0 — Discovery + safety net  *(Light–Moderate · Quick)*
Resolve the one unknown and freeze a baseline before touching wiring.
1. **Pin the mirror sync mechanism.** Find what populates `design_system/base/mirrored-components/apps/**` (search for a sync/copy script; check `package.json` `generate`/`sync` scripts, turbo tasks). Determine: copy-on-generate, separate sync step, or a one-time manual copy. *This decides whether Phase 1 is safe.*
2. **Snapshot drift now:** `bun run --cwd design_system/base/mirrored-components check:drift` → record ORPHAN/GAP baseline.
3. **Inventory the real import graph:** which `@wa-aas/*` UI specifiers app-shell-app uses, and which resolve via the bypass alias vs the package. Save as the migration worklist.
**Verify:** discovery notes written; drift baseline captured.

### Phase 1 — Unify the design-system entry point  *(Moderate · Short)*
Make `@wa-aas/ui-kit` the single source of UI for the app.
1. Ensure the app declares `@wa-aas/ui-kit: workspace:*` and that the package resolves to the **generated** `design_system/base/mirrored-components` (not the app's own `shell_components`).
2. **Remove the `next.config.ts` bypass alias** (`@wa-aas/ui-kit → shell_components`); let it resolve to the real package. Keep `@wa-aas/ui-kit/tokens.css` mapping if the app's token CSS differs.
3. **Retire `@wa-aas/ui`** (`libraries/platform/ui`): repoint any importer to `@wa-aas/ui-kit`; leave a thin deprecation re-export only if external consumers still need it, else delete the symlink package.
4. Build app-shell-app standalone; fix resolution fallout (feature-tier aliases the kit expects from the host).
**Verify:** `bun run --cwd apps/app-shell-app/src/app build` exits 0 with `@wa-aas/ui-kit` resolving to the package; `rg "@wa-aas/ui\b"` shows no live importers.
**Risk:** the kit's `/features` tier needs host aliases (`@/…`, `@crm/…`); the app must supply them. Surface failures from the build, don't guess.

### Phase 2 — De-duplicate app-local UI against the kit  *(Moderate · Short)*
Only genuine primitive duplicates — **not** `src/app/components` pages.
1. Diff `shell_components/*` exports against anything re-implemented elsewhere in the app; where the kit already provides it, replace local imports with the kit export.
2. Run the existing boundary guard `design_system/scripts/check-app-component-boundaries.mjs` to catch app code importing deprecated local duplicates or `@wa-aas/ui`.
**Verify:** boundary check passes; build green.

### Phase 3 — Sandbox cleanup  *(Moderate–Heavy · Short–Long)*
`src/sandbox/sandbox_components/` (42 components, 0 main-shell imports).
1. **Classify** each: (a) duplicates a kit primitive → migrate onto `@wa-aas/ui-kit`; (b) sandbox-only tool UI → keep but isolate; (c) dead/unused → delete.
2. Decide the SPA's home: extract the tools SPA to its own clearly-named location or delete if obsolete. Update the `@sandbox/*` aliases in app-shell-app / creative / tech `next.config.ts` accordingly (note: `Layout.tsx` is the single source after the prior dedup — keep it consistent).
3. Remove now-dead `@sandbox/*` aliases.
**Verify:** `rg "@sandbox/"` references all resolve; affected app builds green.
**Risk:** highest blast radius (5472 files under `sandbox-apps` + the `src/sandbox` SPA); sequence last and isolate.

### Phase 4 — Folder-structure optimization  *(Moderate · Short, mostly moves)*
Narrow the app root to its surface; relocate non-app concerns to owning modules.
1. Map each top-level dir to its owner via `module-catalog.yml`; propose moves: `platform-ops/` → scripts/ownership module, `schema_shell/`/`model-inventory/`/`db/` → data/schema owner, `sandbox-apps/` demos → out of the app (or gitignored fixtures), `desktop/`/`mobile-app/` → confirm they belong here.
2. For anything that must stay co-located, document *why* in the app README.
3. Keep `shell_components/` in place (generator depends on the path) but document it as "DS authoring source — consume via `@wa-aas/ui-kit`."
**Verify:** `bun run check:repo-structure`; boundaries unaffected; build green.
**Risk:** moves break the generator's hard-coded roots (`PRIMITIVES_ROOT`, `APPSHELL_ROOT`, `WORKSPACE_ROOT` in `generate-kit.mjs`) — update them in lockstep with any move under those paths.

### Phase 5 — Guardrails + docs  *(Light · Quick)*
1. Turn `check:drift` and `check-app-component-boundaries.mjs` into CI gates (or document status in `.agents/knowledge-base/guardrails/`).
2. Update READMEs: app-shell-app (new structure + "UI comes from `@wa-aas/ui-kit`"), retire the `@wa-aas/ui` README, refresh `mirrored-components/README.md` source-scope.
3. ADR for the boundary decision (DS authored in-app, consumed via one kit package). `bun run memory:refresh`.

---

## Overall effort & risks

- **Tier:** Heavy / Long overall (cross-cutting: 1 app + 4 mirrored apps + 2 libraries + generator). Phases 0–2 are the safe, high-value core (Moderate/Short). Phases 3–4 carry the real risk and should be gated on a clean build from 1–2.
- **Top risk:** the generator (`generate-kit.mjs`) hard-codes app paths and the mirror is a *copy* — any source move or wiring change must be reconciled with it or the next `generate` run clobbers the work. Phase 0 must pin the sync mechanism first.
- **Sequencing:** 0 → 1 → 2 (unify + dedup, low risk) → 3 (sandbox) → 4 (structure moves) → 5 (guardrails). Commit after each phase; the whole `apps/server-launcher/` + prior untracked work still needs tracking for `git clean` durability.

## Open question for Phase 0
What populates `design_system/base/mirrored-components/apps/**` (the copied source)? Until that's identified, Phase 1's "resolve `@wa-aas/ui-kit` to the package" step risks pointing the app at a stale copy. This is the first thing to settle when execution starts.
