# Shell Final Burn-down — Triage Group 2 (P1: Shell Components, Design, Builders, App Scope)

Agent: triage 2 of 5 · Date: 2026-07-27 · READ-ONLY wave (no checkbox flipped, no product code touched)
Lane S = `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists`

## Wave-level findings (read this first — they change many bucket calls)

1. **Path drift, repo-wide.** `apps/app-shell-next`, `apps/sandbox`, `apps/tech` **do not exist**. Real roots are
   `apps/app-shell-app`, `apps/app-shell-app/src/sandbox`, `apps/tech-app`. Four of my ten files still address the
   retired paths (`app-shell-components.md`, `app-shell-next.md`, `sandbox-components.md`, `sandbox.md`) plus most of
   `canvas-stack-implementation-checklist.md`.
2. **The tokenization debt is essentially already paid.** Fresh generated audit
   `design_system/checklists/app-tokenization/apps/app-shell-app.md:9-16` reports **161 CSS files, 0 raw colors,
   1 raw unit, 0 raw effects, 0 raw typography** for all of `apps/app-shell-app` (which now *contains* the sandbox
   CSS). Verified against the formerly-dirty files individually — `AuthPage.module.css` (was 201 raw units),
   `DriverLicenseRenewalTool.module.css` (155), `AuthLayout.module.css` (95), `PublicStartupLoading.module.css` (79),
   `FrontendHeader.module.css` (64), `LaunchpadPage.module.css`, `LegalPageTheme.module.css`, `ToolsPage.module.css`
   all now appear as `[x] … 0 | 0 | 0 | 0` (audit lines 253, 281, 284, 327, 328, 335, 344, 345, 363). This is a real
   reduction, **not** a glob/scope artifact. The single remaining raw unit is
   `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (audit line 338).
3. **Legacy `@wa-aas/ui` is already retired at the import layer.** `rg "from ['\"]@wa-aas/ui['\"]|from ['\"]@wa-aas/ui/"`
   over `apps libraries services design_system` (excl. node_modules/.next/dist) = **0 hits repo-wide** including
   subpaths. Remaining textual hits are the package's own `name` field
   (`apps/app-shell-app/platform/ui/package.json:2`), a lockfile, a launcher-manifest placeholder string, and a webpack
   alias inside the built `platform/app-shell/src/next/createSubAppNextConfig`.
4. **The workflow-builder canvas stack IS adopted** (contradicting the checklist's own 2026-06-05 "remaining gaps"
   note). `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (2222 lines) imports
   `@xyflow/react` + `Background/Controls/MiniMap/ReactFlow` (:25-32), `@xyflow/react/dist/style.css` (:33), `elkjs`
   type (:5) and dynamic `elkjs/lib/elk.bundled.js` (:1015), `zod` (:22), `@wa-aas/ui-kit/primitives` (:32-40),
   `useHotkey` (:1466/1473/1480), palette drag/drop (:1651-1654 + :1745 + :1087), `onConnect` (:1753),
   `fitView` (:1762), ELK auto-layout button (:1697 `data-testid="workflow-auto-layout"`), and persisted manual
   positions `layoutVersion:"manual-v1"` (:250, :348, :1044, :1081). Backend `editorGraph` persistence is live in
   `services/chat/chat-gateway/.../AirtableFrontendModels.kt`, `CrmAutomationJsonModels.kt`,
   `PostgresCrmAutomationRepository.kt`, `PostgresCrmFrontendRepository.kt`, `AirtableCrmFrontendController.kt`.
   Genuinely missing: `nodeTypes`/`edgeTypes` registration (0 hits), `zustand` (0 hits in `src`), `@wa-aas/realtime`
   (0 hits), shared catalog reuse (private `findCatalogNode` at :370).
5. **Hand-owned vs generated mirror** (this determines what may ever be hand-flipped):

| File | Owner | Generated twin / source of truth |
| --- | --- | --- |
| `S/app-shell-components.md` | **generated mirror (stale)** | `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md` (183 files, `apps/app-shell-app`) vs stale 167 / `apps/app-shell-next` |
| `S/sandbox-components.md` | **generated mirror (stale)** | `.agents/Scrolls/checklists/DS-checklists/app-components/sandbox-components.md` (48 files, `apps/app-shell-app/src`) vs stale 50 / `apps/sandbox` |
| `S/app-shell-next.md` | hand-owned derivative (stale) | evidence source `design_system/checklists/app-tokenization/apps/app-shell-app.md` (regen: `bun run index:app-tokenization`) |
| `S/sandbox.md` | hand-owned derivative (stale) | same generated audit; sandbox CSS rows at audit lines 397-406 |
| `S/front-end.md` | **hand-owned, already reconciled 2026-07-26** | `design_system/checklists/app-tokenization/apps/front-end.md` |
| `S/game.md` | **hand-owned, already reconciled 2026-07-26** | `design_system/checklists/app-tokenization/apps/game-app.md` |
| `S/APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md` | hand-owned | — |
| `S/COMPONENT_STATE_COVERAGE_CHECKLIST.md` | hand-owned | — |
| `S/app-shell-builders-workflows-checklist-2026-07-10.md` | hand-owned | — |
| `S/tools/workflow-builder/canvas-stack-implementation-checklist.md` | hand-owned | — |

`front-end.md` / `game.md` are the **precedent**: on 2026-07-26 they were repointed to the live source root, every row
re-cited against the generated artifact, and flipped. `app-shell-next.md` and `sandbox.md` are the same job, undone.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-components.md`

Stale generated inventory of a **retired** root (`apps/app-shell-next`). All 4 open rows are generator boilerplate
that the fresh DS twin already emits, also unchecked. Per shell.final.md Proof Rules line 165, do not hand-flip.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Confirm each checked source file still belongs in this app-owned component surface.` (L19) | D | none (doc) | Regenerate via the DS app-components generator; twin already on `apps/app-shell-app` with 183 files vs this file's 167. |
| `Mark components that should migrate to @wa-aas/ui or another shared package.` (L20) | D | none | Also stale premise: `@wa-aas/ui` has 0 source importers repo-wide; successor is `@wa-aas/ui-kit`. |
| `Add or link Storybook/API/a11y coverage for reusable components.` (L21) | D | none | Duplicates COMPONENT_STATE_COVERAGE Tier 2 gating row; track there, not here. |
| `Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.` (L22) | D | none | Duplicate of the same intent in `app-shell-next.md` acceptance rows. |

**A-row repo files touched:** none. Recommended disposition: reconcile-or-retire the Shellscrolls copy in favour of
`.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md`.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-next.md`

20 open line-start rows (the `| [ ] |` table-cell rows are NOT RYG-counted). Header claims 616 raw units / 26 effects /
25 typography — **stale by 615/26/25** against the live audit.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, sem` (L20) | F | — | Audit line 13: raw color count **0**. |
| `Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semanti` (L21) | F | — | Follows from 0 raw colors + 45 app token/theme files (audit line 11). |
| `Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container un` (L22) | **A** | `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` | The **only** remaining raw unit in the whole app (audit line 338). One-file edit. |
| `Radius: replace raw border radius values with base radius tokens or documented app-local radiu` (L23) | F | — | 0 raw units outside the one file above; no radius offenders. |
| `Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow token` (L24) | F | — | Audit line 15: raw effect count **0**. |
| `Typography: replace raw font family, font size, font weight, line height, and letter spacing v` (L25) | F | — | Audit line 16: raw typography count **0**. |
| `Motion: replace transition and animation durations, easing, and repeated keyframe timing value` (L26) | F | — | 0 raw effects; 36 app CSS files carry `prefers-reduced-motion`. |
| `Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens` (L27) | F | — | 0 raw effects / 0 raw units outside the one file. |
| `Accessibility states: token-map focus, hover, active, disabled, selected, error, success, redu` (L28) | F | — | 36 CSS files with `prefers-reduced-motion`, 13 with `forced-colors` under `apps/app-shell-app`. |
| `Reuse existing base tokens before adding app tokens.` (L32) | F | — | 11 965 app custom-property declarations layered over DS base (audit line 12). |
| `Keep broad primitive and semantic additions in design_system/base/tokens or themes` (L33) | F | — | Mirrors the reconciled wording already accepted in `front-end.md`/`game.md`. |
| `Keep app-only values in the nearest existing app tokens.css, theme.css, palette.css, or CSS en` (L34) | F | — | App token files live in `apps/app-shell-app/src/style/{tokens,theme,index}.css`. |
| `Do not use generated token names from design_system/base/tokens/generated directly in producti` (L35) | F | — | Negative constraint; assert with a targeted `rg` over app CSS. |
| `Record every remaining raw value exception below with file, selector/property, reason, and own` (L36) | **A** | `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` | Ordered **behind** L22: either fix the one raw unit or record it as the single documented exception. |
| `Import integrity: CSS entrypoints still import in the expected app style order and no duplicat` (L46) | F | `apps/app-shell-app/src/style/index.css` | Proof command: `bun run quality:app-style-contracts` + `bun run quality:shell-css` (both exist, package.json:164/168). |
| `Visual parity: representative desktop and mobile screens were reviewed before and after token ` (L47) | **C** | — | Human visual judgment; the "before" state no longer exists post-migration. Reword or accept as human-gated. |
| `Reduced motion: transitions and animations respect prefers-reduced-motion where motion exists.` (L48) | F | — | 36 app CSS files with `prefers-reduced-motion`. |
| `Forced colors: interactive and text-heavy surfaces remain legible under forced-colors: active.` (L49) | F | — | 13 app CSS files with `forced-colors`. |
| `Raw value audit: every remaining raw visual value is either removed or documented as an except` (L50) | **A** | `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` | Same single-file dependency as L22/L36. Proof: `bun run index:app-tokenization:check`. |
| `Build/type check: at least one affected frontend build or type check has passed after migratio` (L51) | F | — | Proof command: `bun run --cwd apps/app-shell-app/src/app check-types`. |

**A-row repo files touched:** `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (single file,
closes L22 + L36 + L50 together). Doc-side work (repoint header + roots from `apps/app-shell-next` →
`apps/app-shell-app`, re-cite per the `front-end.md` pattern) is checklist-lane editing, **not** a product-code
assignment — do not hand it to a code implementer alongside other agents' checklist edits.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md`

Scope line already says `apps/app-shell-app` (good). Baseline table is stale on two of three metrics.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Migrate hand-rolled <button> to DS <Button> (@wa-aas/ui-kit/primitives) — highest-traffic surf` (L19) | **A** | `apps/app-shell-app/**/*.tsx` (616 occurrences; start `src/app/components/**`, `shell_pages/**`) | The one genuinely large A-row in this bucket. Ratchet source: `apps/app-shell-app/platform-ops/scripts/quality/handrolled-button-baseline.json`. |
| `Re-baseline after each batch: node apps/app-shell-app/platform-ops/scripts/quality/check-handr` (L20) | **A** | `apps/app-shell-app/platform-ops/scripts/quality/handrolled-button-baseline.json` | Ordered strictly behind L19; script path in the row is correct and exists. |
| `Drop src/style/app-module-tokens.css import (src/style/index.css:17); migrate the 1247 vars ac` (L23) | **A** | `apps/app-shell-app/src/style/app-module-tokens.css`, `apps/app-shell-app/src/style/index.css`, `design_system/base/scripts/tokenize-app-css.mjs` | Root-cause row; the codegen layer must be fixed at the generator before the CSS modules can be remapped. Prior wave went plan-only. |
| `Repoint the remaining @wa-aas/ui imports to @wa-aas/ui-kit so ui-kit is the sole component pat` (L30) | **F** | — | **0** `from '@wa-aas/ui'` / `'@wa-aas/ui/...'` source imports repo-wide. Residual hits are the package's own name, a lockfile, a launcher placeholder string, and a build-artifact webpack alias. |
| `Tokenize the 616 raw units / 26 effects / 25 typography values in app CSS, or record documente` (L33) | **A** (near-F) | `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` | 616/26/25 is now **1/0/0**. Same single file as `app-shell-next.md` L22. Update the baseline table in the same pass. |
| `bun run check:handrolled-buttons — no increase.` (L36) | **F** | — | Baseline (616) == current count, so the gate passes today. Proof: `bun run check:handrolled-buttons`. **Drift:** baseline was re-cut *upward* 567→616, violating "can only shrink". |
| `bun run quality:design-tokens — app-shell bucket = 0 debt.` (L37) | **A** (verify) | `apps/app-shell-app/model-inventory` | Script exists (package.json:170) but the debt figure is unproven — this wave is read-only. Implementer runs it and closes or files the remaining debt. |
| `bun run quality:app-style-contracts && bun run quality:shell-css green.` (L38) | **A** (verify) | `services/App-Shell/app-style-contracts/check-app-style-contracts.mjs`, `services/App-Shell/app-shell-guards/check-css-ownership.mjs` | Both guards exist (package.json:164/168). Independent of L37; safe to run in parallel. |

**A-row repo files touched:** `apps/app-shell-app/**/*.tsx` (button migration — **wide, must be exclusively owned**),
`apps/app-shell-app/platform-ops/scripts/quality/handrolled-button-baseline.json`,
`apps/app-shell-app/src/style/{app-module-tokens.css,index.css}`, `design_system/base/scripts/tokenize-app-css.mjs`,
`apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (**shared with `app-shell-next.md` — assign
both rows to the SAME implementer**), `services/App-Shell/app-style-contracts/**`,
`services/App-Shell/app-shell-guards/**`.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/COMPONENT_STATE_COVERAGE_CHECKLIST.md`

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `**Gating step:** wire a Storybook (or equivalent) runner + storybook/chromatic script so stori` (L36) | **A** | `apps/app-shell-app/platform/ui/package.json`, new `apps/app-shell-app/platform/ui/.storybook/**` | The unblocking row for all of Tier 2. Everything below it is ordered behind it. |
| `Render each component in every applicable required case (default/variants/sizes/disabled/inval` (L37) | A (ordered) | `apps/app-shell-app/platform/ui/component-coverage.stories.tsx` | **Blocked on L36** — do not parallelize; authoring un-runnable render code is explicitly disallowed by this checklist. |
| `Add notApplicable: [...] per component in component-coverage.json for cases that genuinely don` (L38) | **A** | `apps/app-shell-app/platform/ui/component-coverage.json` | **Independent of L36** — pure data edit, already validated by `bun run check:component-coverage` (package.json:125). Cheapest real win in this file. |
| `Confirm the already-configured Chromatic modes (light/dark/forced-colors) snapshot real render` (L39) | **C** | — | Chromatic is a paid external SaaS — provider/billing gated, and downstream of L36/L37. |
| `Confirm a11y: { test: "error" } runs against the rendered states and passes.` (L40) | A (ordered) | `apps/app-shell-app/platform/ui/component-coverage.stories.tsx` | Blocked on L36. |
| `Define a small data-state convention (loading / empty / error / saving).` (L53) | **E** | — | Tier 4 explicitly "deferred by design" (line 10). Scoping, not a code artifact. |
| `Audit which modals/cards/tables handle all four (start with the 31 *Modal + DataTableWithPagin` (L54) | **E** | — | Same Tier 4 deferral. |
| `Scope a follow-up checklist from that audit.` (L55) | **E** | — | Same Tier 4 deferral; a checklist about a checklist. |
| `Chromatic/a11y story build green once Tier 2 lands.` (L61) | **C** | — | Explicitly conditional on Tier 2 + paid Chromatic. |

**A-row repo files touched:** `apps/app-shell-app/platform/ui/package.json`,
`apps/app-shell-app/platform/ui/.storybook/**`, `apps/app-shell-app/platform/ui/component-coverage.stories.tsx`,
`apps/app-shell-app/platform/ui/component-coverage.json`.
**Drift:** line 59 cites `check:component-coverage → 61/61` while lines 43-44 assert the registry stays **57 == 57** —
that `[x]` cites a stale run and should be re-verified when the file is next touched.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-builders-workflows-checklist-2026-07-10.md`

Header already says `app-shell-app`. All `src/sandbox/**` references resolve under `apps/app-shell-app/src/sandbox/**`
(verified present). Two rows are owned by `apps/tech-app`, i.e. **outside** the three assigned roots.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Decide per surface — promote / park / delete — for A15–A23 under src/sandbox/src/pages/automat` | **A** | `apps/app-shell-app/src/sandbox/src/pages/automation/**`, `.../pages/tools/**`, `.../pages/tech/NodeManager.tsx`, `.../pages/legal/ContractBuilderPage.tsx` | All four paths verified present. Largest surface-shrink row in the file. |
| `Grep consumers before any deletion; PRESERVE tech-app's features/automation contract test (app` | **A** | `apps/tech-app/src/app/app-data-model-contracts.test.ts` (read-only guard) | Paired precondition for the row above — same implementer, same batch. |
| `Unify the inconsistent store — A17 Automations Manager uses automationStorage (localStorage) w` | **A** | `apps/app-shell-app/src/sandbox/src/pages/automation/**` | Independent of the prune decision only if the surfaces survive it — sequence after the promote/park/delete call. |
| `Fold duplicate graph models — sandbox WorkflowNode (A16 Agentic), sandbox CreativeBuilder Node` | **A** | `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx`, `.../pages/tech/NodeManager.tsx`, `apps/app-shell-app/shell_pages/{WorkflowBuilderPage,NodeManager}.tsx` | Converge on `apps/app-shell-app/contracts/workflow/src/index.ts`. |
| `Use the wa-aas-sandbox-ownership-move skill for any promote/move` | **E** | — | Process instruction, not a code-verifiable artifact — no verifier can ever prove it. Retire or fold into the prune row. |
| `Point A13 (src/app/components/tools/WorkflowBuilderRuntimePage.tsx) WorkflowEditorGraph zod val` | **A** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`, `apps/app-shell-app/contracts/workflow/src/{index,catalog,validate}.ts` | The page already has local zod schemas (`z.object` ×5) — this is a repoint, not a rewrite. Contract-first: land the contract seam before the page edit. |
| `Drive adoption of @wa-aas/workflow-contract (A24, contracts/workflow/src/{index,catalog,valida` | **A** | `apps/app-shell-app/contracts/workflow/src/**` | Effectively the same work as the row above; consider merging so one bullet isn't blocked by its twin. |
| `Reconcile A13 (src/app/tools/workflow-builder/page.tsx) with CRM's own A1 — both edit /backend` | **A** | `apps/app-shell-app/src/app/tools/workflow-builder/page.tsx` + a new ADR | Deliverable is an ADR (docs lane) plus whichever editor is deprecated. Cross-app decision — flag to the conductor. |
| `Handle the backend-gated degrade path (banner: draft/publish/versions/runs disabled until /bac` | **F** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` | Backend-unavailable / backend-persisted states are already implemented and covered in `WorkflowBuilderRuntimePage.test.ts` (20 assertions). |
| `Wire Workflows Control-Plane (A25, platform/control-plane-services/src/workflows.ts + src/app/a` | **A** | `apps/app-shell-app/platform/control-plane-services/src/workflows.ts`, `apps/app-shell-app/src/app/api/admin/workflow_{runs,triggers,rerun}_route.ts` | All five files verified present. Two in-memory arrays today; "mark pre-alpha" is the cheap close. |
| `Wire a live route for src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx (r` | **A** | `apps/app-shell-app/src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx` | File verified present and unrouted. |
| `Resolve ownership split (UI here, route+API in tech-app) — see the tech-app checklist` | **A** (out-of-root) | `apps/tech-app/**` | Outside the assigned roots — hand to whichever wave owns tech-app, not to a shell implementer. |
| `Implement or clearly mark the run seam (Phase-2 501 stub in tech-app's run/route.next.ts)` | **A** (out-of-root) | `apps/tech-app/**` | Same — tech-app owned. |
| `Hardening note: tsc @/* → ./src/* diverges from the next.config webpack alias (shared sandbox);` | **A** | `apps/app-shell-app/src/sandbox/tsconfig.json`, `apps/app-shell-app/next.config.ts` | Small, isolated, high leverage: makes `check-types` reflect what actually ships. |

**A-row repo files touched:** `apps/app-shell-app/src/sandbox/src/pages/**`,
`apps/app-shell-app/src/sandbox/src/features/agent-workflows/**`, `apps/app-shell-app/src/sandbox/tsconfig.json`,
`apps/app-shell-app/shell_pages/{WorkflowBuilderPage,NodeManager}.tsx`, `apps/app-shell-app/contracts/workflow/src/**`,
`apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`,
`apps/app-shell-app/src/app/tools/workflow-builder/page.tsx`,
`apps/app-shell-app/platform/control-plane-services/src/workflows.ts`,
`apps/app-shell-app/src/app/api/admin/workflow_*_route.ts`, `apps/app-shell-app/next.config.ts`.
**Collision warning:** `WorkflowBuilderRuntimePage.tsx` and `contracts/workflow/src/**` are ALSO targets of the
canvas-stack checklist below — these two files must go to **one** implementer.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/front-end.md`

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Visual parity: representative desktop and mobile screens still need browser review after token` | **C** | — | Human visual judgment. `apps/front-end` is outside all three assigned roots and has no container in the up-list; the pre-migration "before" state no longer exists, so a before/after capture is unobtainable. Reword to "current-state capture attached" or accept as owner sign-off. |

**A-row repo files touched:** none. This file is otherwise fully closed (2026-07-26 reconciliation).

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/game.md`

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Visual parity: representative desktop and mobile screens still need browser review after token` | **C** | — | Identical to `front-end.md`. `apps/game-app` is outside the assigned roots, no container in the up-list. |

**A-row repo files touched:** none. Otherwise fully closed.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/sandbox-components.md`

Stale generated inventory of a **retired** root (`apps/sandbox`, 50 files). Fresh twin
`.agents/Scrolls/checklists/DS-checklists/app-components/sandbox-components.md` already points at
`apps/app-shell-app/src` with 48 files.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Confirm each checked source file still belongs in this app-owned component surface.` (L13) | D | none | Regenerate; the three source roots listed (`apps/sandbox/...`) do not exist. |
| `Mark components that should migrate to @wa-aas/ui or another shared package.` (L14) | D | none | Stale premise — `@wa-aas/ui` has 0 source importers repo-wide. |
| `Add or link Storybook/API/a11y coverage for reusable components.` (L15) | D | none | Duplicates COMPONENT_STATE_COVERAGE Tier 2. |
| `Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.` (L16) | D | none | Duplicate intent. |

**A-row repo files touched:** none. Recommended disposition: retire the Shellscrolls copy in favour of the DS twin.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/sandbox.md`

20 open line-start rows. Root `apps/sandbox` is retired; the live sandbox CSS is
`apps/app-shell-app/src/sandbox/src/style/{app,index,micro-app,sandbox}.css` and the fresh audit records **all four as
`[x] … 0 | 0 | 0 | 0`** (`design_system/checklists/app-tokenization/apps/app-shell-app.md:397-406`) — including
`sandbox.css`, whose 1 raw unit in this stale doc is already gone. This file is the same reconcile-and-close job as
`front-end.md`/`game.md`, with **zero product-code work** behind it.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, sem` (L20) | F | — | Audit lines 403-406: 0 raw colors across all four sandbox CSS files. |
| `Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semanti` (L21) | F | — | Same evidence. |
| `Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container un` (L22) | F | — | `sandbox.css` raw units now **0** (was 1 in this stale doc). |
| `Radius: replace raw border radius values with base radius tokens or documented app-local radiu` (L23) | F | — | 0 raw units. |
| `Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow token` (L24) | F | — | 0 raw effects. |
| `Typography: replace raw font family, font size, font weight, line height, and letter spacing v` (L25) | F | — | 0 raw typography. |
| `Motion: replace transition and animation durations, easing, and repeated keyframe timing value` (L26) | F | — | 0 raw effects. |
| `Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens` (L27) | F | — | 0 raw effects/units. |
| `Accessibility states: token-map focus, hover, active, disabled, selected, error, success, redu` (L28) | F | — | Sandbox CSS inherits `apps/app-shell-app/platform/app-shell/src/style/sandbox/**` token layer; app-wide reduced-motion/forced-colors coverage verified. |
| `Reuse existing base tokens before adding app tokens.` (L32) | F | — | `apps/app-shell-app/src/sandbox/src/style/index.css` imports the shared sandbox stylesheet. |
| `Keep broad primitive and semantic additions in design_system/base/tokens or themes` (L33) | F | — | Sandbox token/theme files live under `apps/app-shell-app/platform/app-shell/src/style/sandbox/`. |
| `Keep app-only values in the nearest existing app tokens.css, theme.css, palette.css, or CSS en` (L34) | F | — | Same. |
| `Do not use generated token names from design_system/base/tokens/generated directly in producti` (L35) | F | — | Negative constraint; assert with a targeted `rg`. |
| `Record every remaining raw value exception below with file, selector/property, reason, and own` (L36) | F | — | Exceptions table is legitimately empty: 0 raw values remain. |
| `Import integrity: CSS entrypoints still import in the expected app style order and no duplicat` (L46) | F | `apps/app-shell-app/src/sandbox/src/style/index.css` | Proof: `bun run quality:shell-css`. |
| `Visual parity: representative desktop and mobile screens were reviewed before and after token ` (L47) | **B** | — | Unlike front-end/game, the sandbox surface IS reachable — `sandbox-apps-tool` + `wa-aas-app-shell` containers are up. Playwright/browser capture at desktop + mobile viewports closes it without a human. |
| `Reduced motion: transitions and animations respect prefers-reduced-motion where motion exists.` (L48) | F | — | App-wide: 36 CSS files with `prefers-reduced-motion`. |
| `Forced colors: interactive and text-heavy surfaces remain legible under forced-colors: active.` (L49) | F | — | App-wide: 13 CSS files with `forced-colors`. |
| `Raw value audit: every remaining raw visual value is either removed or documented as an except` (L50) | F | — | Proof: `bun run index:app-tokenization:check`. |
| `Build/type check: at least one affected frontend build or type check has passed after migratio` (L51) | F | — | Proof: `bun run --cwd apps/app-shell-app/src/app check-types`. |

**A-row repo files touched:** none (19 F + 1 B). Highest close-rate-per-effort file in the whole bucket.

---

## `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/tools/workflow-builder/canvas-stack-implementation-checklist.md`

35 open rows. The file badly under-reports reality: its own "Verification Evidence, 2026-06-05" gap list was written
before React Flow/ELK landed, and every `apps/app-shell-next` path in it is retired.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Use @xyflow/react@^12.11.0 as the workflow canvas/editor foundation.` (L14) | **F** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx:25-33` | `ReactFlow/Background/Controls/MiniMap` imported and rendered; dep declared in `apps/app-shell-app/src/app/package.json`. |
| `Use elkjs@^0.11.1 for automatic directed graph layout and branch positioning.` (L15) | **F** | same file `:5`, `:1015-1038` | `elkjs/lib/elk.bundled.js` dynamic import, `elk.algorithm=layered`, `elk.direction=RIGHT`. |
| `Use zustand@^4.5.7 only for editor shell state that React Flow does not already own, such as s` (L16) | A (low) | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` | **0** zustand refs under `apps/app-shell-app/src`; component uses `useState`/`useRef`. Either adopt or reword the row to record the deliberate choice. |
| `Keep existing WA-AAS UI primitives: @wa-aas/ui, Radix, Tailwind 4, lucide-react, react-hook-fo` (L17) | **F** | same file `:9-40` | `@wa-aas/ui-kit/primitives` (Button/Input/Label/Select/Spinner/Textarea), `lucide-react`, `zod` all present. Note the row's `@wa-aas/ui` naming is superseded by `@wa-aas/ui-kit`. |
| `Reuse or migrate node catalog data from apps/tech/src/features/automation/data/workflow-node-c` (L27) | **A** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx:370` (`findCatalogNode`), `apps/tech-app/src/features/automation/data/**` | Path drift: `apps/tech` → `apps/tech-app`. Catalog is private today; converge via `apps/app-shell-app/contracts/workflow/src/catalog.ts`. |
| `Reuse automation domain shape from apps/tech/src/features/automation/models/automations.ts and` (L28) | **A** | `apps/app-shell-app/contracts/workflow/src/index.ts` | Same drift; contract-first — land the shared shape before editing the page. |
| `Extend backend models/routes in services/chat/chat-gateway/src/main/kotlin/chat/gateway/integr` (L29) | **F** | `services/chat/chat-gateway/.../{AirtableFrontendModels,CrmAutomationJsonModels,PostgresCrmAutomationRepository,PostgresCrmFrontendRepository,AirtableCrmFrontendController}.kt` | All five carry `editorGraph`. **Note:** this is `services/chat/**`, not `services/App-Shell/**` — outside the assigned roots. |
| `Install @xyflow/react and import its base stylesheet in the client editor bundle.` (L43) | **F** | same page `:33` | `import "@xyflow/react/dist/style.css"`. |
| `Create custom React Flow node components for trigger, action, condition, integration, and agen` (L44) | **A** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (+ new `nodes/` dir) | **0** `nodeTypes` registrations — the canvas still renders React Flow default nodes. Genuine gap. |
| `Create custom edge components for default, true branch, false branch, and error/fallback branc` (L45) | **A** | same file (+ new `edges/` dir) | **0** `edgeTypes` registrations. Genuine gap; independent of L44 but same file → same implementer. |
| `Add palette drag/drop from the existing workflow node catalog.` (L46) | **F** | same file `:1651-1654`, `:1745`, `:1087` | `dataTransfer` type `application/x-wa-aas-workflow-node`, `onDrop={handleCanvasDrop}`, `handleAddNode(nodeType, position)`. |
| `Add connect, disconnect, delete, duplicate, and rename commands.` (L47) | **A** (partial) | same file | connect (`onRFConnect` `:1753`), disconnect (`Unlink2`), delete (`Trash2`), duplicate (`Copy`, 3 refs) present; **rename** has 0 identifier hits. Only rename remains. |
| `Add fit-view, zoom controls, minimap, and keyboard shortcuts for delete, duplicate, undo, redo` (L48) | **A** (partial) | same file `:1466-1485`, `:1762` | `fitView`, `Controls`, `MiniMap` present; `useHotkey` covers `mod+s`/`mod+z`/`mod+shift+z` only. **delete + duplicate hotkeys missing.** |
| `Keep inspector forms in normal DOM using @wa-aas/ui controls, not inside canvas internals.` (L49) | **F** | same file `:34-40` | Inspector uses ui-kit `Input`/`Label`/`Select`/`Textarea` in ordinary DOM outside the canvas. |
| `Add ELK layout for initial load, auto-layout button, and branch reflow.` (L54) | **A** (partial) | same file `:450` (`autoLayoutWorkflowGraph`), `:1009-1052`, `:1697` | Auto-layout **button** is ELK-backed; **initial load** uses the non-ELK pure `autoLayoutWorkflowGraph`. Close the initial-load + branch-reflow half. |
| `Preserve manually moved node positions once a user edits layout.` (L55) | **F** | same file `:250`, `:348`, `:1044`, `:1081` | Positions persist as `layoutVersion:"manual-v1"` in the graph; node move writes `{x,y}`; ELK only runs on explicit user action. |
| `Validate each node type against the catalog schema and inspector field schema.` (L59) | **A** | same file + `apps/app-shell-app/contracts/workflow/src/{catalog,validate}.ts` | Graph-level zod exists; per-node catalog/field schema does not. Ordered behind L27/L28. |
| `[verify] Confirm restore rehydrates both compiled steps and canvas layout.` (L69) | **B** | — | `wa-aas-backend` healthy: exercise `/backend/crm/automations/{id}/versions/{versionId}/restore` and assert both `steps` and `editorGraph` return. |
| `Use existing @wa-aas/realtime and Ably for run updates, presence, and lightweight editor statu` (L74) | **A** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` | **0** `@wa-aas/realtime`/`ably` refs in the page. Genuine gap. |
| `Add presence cursors or active-user indicators only after single-user save/publish is stable.` (L75) | **E** | — | Explicit deferral row gated on another row — unprovable as written. |
| `Defer Yjs or CRDT editing until simultaneous multi-user graph editing is a confirmed requireme` (L76) | **E** | — | A decision to *not* build; no verifier can flip it. |
| `Avoid realtime writes that bypass the existing save/publish/version contract.` (L77) | **F** | — | Vacuously satisfied: no realtime layer exists (see L74), and all writes go through `/backend/crm/automations`. |
| `Add an optional graph persistence field to the backend automation model if layout preservation` (L81) | **F** | `services/chat/chat-gateway/.../AirtableFrontendModels.kt`, `CrmAutomationJsonModels.kt` | `editorGraph` is present as an optional field. |
| `Add Postgres storage for the editor graph in automation records and version snapshots.` (L82) | **F** | `services/chat/chat-gateway/.../PostgresCrmAutomationRepository.kt` (3 refs), `PostgresCrmFrontendRepository.kt` (2 refs) | Carried through definitions, reads, and version snapshots. |
| `Add backend validation for required trigger, valid step ids, valid branch targets, and support` (L84) | **A** | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/**` | Outside assigned roots (`services/chat`, not `services/App-Shell`) — flag for the backend wave. |
| `Add tests for create, update, publish, restore, and run-history behavior with graph-bearing au` (L85) | **A** | same Kotlin package | Gradle-gated; ordered behind L84. |
| `Update WorkflowBuilderRuntimePage.test.ts for path builders, readiness logic, and graph save be` (L92) | **F** | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` | 20 assertions covering path builders, readiness blockers, save/publish/version/run paths, backend-persisted + backend-unavailable states, steps↔graph round-trip. |
| `[verify] Run bun run --cwd apps/app-shell-next/src/app check-types.` (L93) | **A** | — | Path drift: the row names a retired directory. Correct command is `bun run --cwd apps/app-shell-app/src/app check-types`; fix the row, then run it. |
| `Run backend automation repository/controller tests after backend model changes.` (L95) | **A** | `services/chat/chat-gateway` (Gradle) | Ordered behind L84/L85; out of assigned roots. |
| `Use Playwright to verify the editor loads, nodes render, drag/drop works, save works, publish w` (L96) | **B** | `scripts/testing/playwright.app-shell.config.ts` | Config exists; `wa-aas-app-shell` + `workflow-builder-tool` + `wa-aas-backend` are up. This single run also supplies the evidence for L126-L130. |
| `/tools/workflow-builder opens with a real node canvas instead of requiring users to edit steps` (L126) | **B** | — | Source already proves the canvas; needs the browser hit. Covered by L96's run. |
| `Existing CRM automations can still load and publish.` (L127) | **B** | — | Covered by L96's run against `wa-aas-backend`. |
| `New workflows can be created from palette nodes and saved as drafts.` (L128) | **B** | — | Covered by L96's run. |
| `Published workflows create version snapshots and run-history entries as they do today.` (L129) | **B** | — | Covered by L96's run. |
| `Restored versions reopen with correct nodes, edges, and inspector data.` (L130) | **B** | — | Covered by L96's run; same assertion as L69. |

**A-row repo files touched:** `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`
(**dominant — L16/L44/L45/L47/L48/L54/L59/L74 all land here; must be exclusively owned by ONE implementer**),
`apps/app-shell-app/contracts/workflow/src/{index,catalog,validate}.ts`,
`services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/**` (out-of-root),
`apps/tech-app/src/features/automation/**` (out-of-root, read-only reference).

---

### Handoff

Top 8 highest-value A/B/F rows, ordered by (rows closed) ÷ (effort), with target files.

1. **`sandbox.md` — 19 F rows in one reconciliation pass.** Evidence:
   `design_system/checklists/app-tokenization/apps/app-shell-app.md:397-406` shows all four
   `apps/app-shell-app/src/sandbox/src/style/*.css` at 0/0/0/0. Zero product-code work; repoint the retired
   `apps/sandbox` root and re-cite each row exactly as `front-end.md`/`game.md` were on 2026-07-26.
   Target files: none (checklist lane only).
2. **`app-shell-next.md` — 16 F rows + 3 A rows behind ONE file.** Fix the single remaining raw unit in
   `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (audit line 338), then L22 + L36 + L50
   close together and the other 16 rows close on cited evidence. Proof: `bun run index:app-tokenization:check`.
3. **`APP_SHELL_DS_GAP_CLOSURE` L30 — F, zero work.** `rg "from ['\"]@wa-aas/ui['\"]|from ['\"]@wa-aas/ui/"` over
   `apps libraries services design_system` = 0 hits including subpaths. Target files: none.
   Same pass closes **L33** (616/26/25 → 1/0/0) and **L36** (baseline 616 == current, gate passes).
4. **Canvas-stack L14/L15/L17/L43/L46/L49/L55/L77/L81/L82/L92 — 11 F rows, zero work.** Cite
   `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx:5,25-33,34-40,250,348,370,1015-1052,1081,1651-1654,1745,1762`,
   its `.test.ts` (20 assertions), and the five `services/chat/chat-gateway/.../*.kt` files carrying `editorGraph`.
   The checklist's own "remaining gaps" paragraph is stale and should be struck in the same edit.
5. **Canvas-stack L96 → also closes L126, L127, L128, L129, L69, L130 — 6 B rows from ONE Playwright run.**
   Target: `scripts/testing/playwright.app-shell.config.ts` against the live `wa-aas-app-shell` +
   `workflow-builder-tool` + `wa-aas-backend` containers. Highest B-value item in the bucket.
6. **`COMPONENT_STATE_COVERAGE` L38 — A, single data file.** Add `notApplicable: [...]` entries to
   `apps/app-shell-app/platform/ui/component-coverage.json`. Independent of the Storybook gating row; validated by
   `bun run check:component-coverage`.
7. **Canvas-stack L44 + L45 + L47(rename) + L48(delete/duplicate hotkeys) — A, one file, four rows.**
   `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`: register `nodeTypes`/`edgeTypes` and
   add the two missing commands/hotkeys. **This file is also the target of builders-workflows L6 — assign both to the
   same implementer.**
8. **`builders-workflows` L14 — A, two files, unblocks honest type-checking.** Align
   `apps/app-shell-app/src/sandbox/tsconfig.json`'s `@/*` mapping with the `apps/app-shell-app/next.config.ts` webpack
   alias so `check-types` reflects what ships. Small, isolated, no collision with any other row in this bucket.

### Disjointness notes for the conductor

- **Exclusive-ownership files** (multiple rows across two checklists converge here — one implementer each):
  `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`;
  `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css`;
  `apps/app-shell-app/contracts/workflow/src/**`.
- **Wide/greedy assignment** — do not run concurrently with any other `apps/app-shell-app/**/*.tsx` work:
  DS_GAP L19 hand-rolled-button migration (616 occurrences).
- **Out-of-assigned-roots** (route to other waves, not shell implementers): `apps/tech-app/**`,
  `services/chat/chat-gateway/**`, `apps/front-end/**`, `apps/game-app/**`.
- **Never hand-flip** (bucket D): `S/app-shell-components.md`, `S/sandbox-components.md` — regenerate via the
  DS app-components generator; the fresh twins under `.agents/Scrolls/checklists/DS-checklists/app-components/`
  already carry the correct `apps/app-shell-app` paths.

### Bucket totals

| checklist | open | A | B | C | D | E | F |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| app-shell-components.md | 4 | 0 | 0 | 0 | 4 | 0 | 0 |
| app-shell-next.md | 20 | 3 | 0 | 1 | 0 | 0 | 16 |
| APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md | 8 | 5 | 0 | 0 | 0 | 0 | 3 |
| COMPONENT_STATE_COVERAGE_CHECKLIST.md | 9 | 4 | 0 | 2 | 0 | 3 | 0 |
| app-shell-builders-workflows-checklist-2026-07-10.md | 14 | 12 | 0 | 0 | 0 | 1 | 1 |
| front-end.md | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| game.md | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| sandbox-components.md | 4 | 0 | 0 | 0 | 4 | 0 | 0 |
| sandbox.md | 20 | 0 | 1 | 0 | 0 | 0 | 19 |
| canvas-stack-implementation-checklist.md | 35 | 12 | 6 | 0 | 0 | 2 | 15 |
| **total** | **116** | **36** | **7** | **5** | **8** | **6** | **54** |

### Drift log (for whoever next touches these files)

- `apps/app-shell-next`, `apps/sandbox`, `apps/tech` are all retired paths still referenced by 5 of 10 files.
- `handrolled-button-baseline.json` records `app-shell-app: 616` vs the DS gap checklist's stated **567** ratchet —
  the baseline was re-cut *upward*, violating its own "can only shrink" contract.
- `COMPONENT_STATE_COVERAGE_CHECKLIST.md:59` cites `check:component-coverage → 61/61` while lines 43-44 assert the
  registry is deliberately **57 == 57**; that `[x]` cites a superseded run.
- `canvas-stack-implementation-checklist.md`'s 2026-06-05 "Remaining implementation gaps" paragraph
  (React Flow/ELK/Zustand not adopted, no fit-view/minimap) is contradicted by the current source and should be struck.
- `app-shell-next.md` and `sandbox.md` use `| [ ] |` table-cell checkboxes in their CSS inventories — those are
  **invisible to the RYG generator** and cannot be counted or burned down; only the 20 line-start rows each count.
