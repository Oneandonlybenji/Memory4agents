---
status: active
source-report: .agents/mcp/davinci/backlog/from-reports/davinci-resolve-scripting-api-report.md
source-basename: davinci-resolve-scripting-api-report.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/DAVINCI_RESOLVE_SCRIPTING_API_REPORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# DAVINCI_RESOLVE_SCRIPTING_API_REPORT — execution checklist

Source report: `davinci-resolve-scripting-api-report.md` (`.agents/mcp/davinci/backlog/from-reports/davinci-resolve-scripting-api-report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** DaVinci Resolve Scripting API — Media Pool, Clip Rename & Timeline Swap — sections: TL;DR; 1. Platform facts; 2. Reading the Media Pool ✅; 3. Renaming clips ✅; 4. Swapping timeline items ⚠️ (no native swap — delete + re-append); 5. How this maps back to the Asset Manager tool; 6. What was built (2026-06-21); 7. Round-trip + robustness pass (2026-06-21, shipped).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-scripting-api-report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Platform facts

- [ ] Assess & close: **Languages:** Python 2.7, Python 3.6+, and Lua 5.1.
- [ ] Assess & close: **Edition:** Most scripting works in the free DaVinci Resolve; some API surface is **Studio-only**. Confirm against your target edition.
- [ ] Assess & close: **Run modes:**
- [ ] Assess & close: **Internal** — drop a script in the Fusion `Scripts/` folder and run it from the **Workspace → Scripts** menu (auto-enumerated).
- [ ] Assess & close: **External** — run a standalone Python process that connects to a *running* Resolve instance (Resolve must be open). This is the mode a web tool would shell out to.
- [ ] Assess & close: **Script install paths (internal mode):**
- [ ] Assess & close: Windows: `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Fusion\Scripts\`
- [ ] Assess & close: macOS: `/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Scripts/`

### Phase 3 — 4. Swapping timeline items ⚠️ (no native swap — delete + re-append)

- [ ] Assess & close: **Grades/effects are lost on swapped items.** Delete-and-append produces a *fresh* timeline item — any clip-level color grade, Fusion comp, retime, transform, or attached transition on the original is **not** carried over. Track-level and adjustment-clip effects survive; per-clip ones don't.
- [ ] Assess & close: **Transitions at the cut** may be dropped when the item is deleted.
- [ ] Assess & close: **Ripple vs. overwrite:** pass `False` as the second `DeleteClips` arg and supply an explicit `recordFrame` so neighbors don't shift. Test on a duplicated timeline first.
- [ ] Assess & close: **Frame rates / resolution:** if the replacement differs from the original, the appended item keeps the timeline's frame rate but may letterbox/scale differently.
- [ ] Assess & close: **Edition gaps:** a few timeline methods are Studio-only across versions — verify on the target build.
- [ ] Assess & close: **Safer alternative for grade preservation:** instead of swapping in-place, script the creation of a **duplicate timeline per variant** (`MediaPool.DuplicateTimeline` / `CreateEmptyTimeline` + append) so the original stays intact — closer to the manual workflow the tool's Help tab already describes.

### Phase 4 — 6. What was built (2026-06-21)

- [ ] Assess & close: **`src/app/lib/resolveScript.ts`** — pure generator. `generateResolveSwapScript(project, { strategy })` emits the script; `summarizeProjectSwaps(project)` returns the per-config resolved/unresolved breakdown the UI renders. Strategy is `'duplicate'` (default, grade-safe) or `'inPlace'` (destructive), threaded into the script as `DUPLICATE_TIMELINE`.
- [ ] Assess & close: **`src/app/components/ResolveIntegration.tsx`** — a new **"Resolve"** tab: intro/bridge explainer, timeline-strategy selector (with a hard destructive warning on in-place), per-config swap breakdown with skipped-swap badges, collapsed-by-default script preview, copy-to-clipboard + download, and run-in-Resolve instructions.
- [ ] Assess & close: **`src/app/components/DataManagement.tsx`** — kept a quick per-project "Resolve Script" export button as a shortcut.
- [ ] Assess & close: **Verification done:** `check-types` green; both strategy branches runtime-generated and pass `python3 -m py_compile`. **Not done:** `next build` (deps not installed in this env + repo `frozenLockfile`) and the **live-Resolve smoke test** — still pending and required before calling this production-ready.

### Phase 5 — 7. Round-trip + robustness pass (2026-06-21, shipped)

- [ ] Assess & close: **Import from Resolve (round-trip)** — `generateResolveDumpScript()` emits a Python script that writes the Media Pool + current timeline to `~/resolve_media_dump.json` (name, `GetMediaId()`, file path, type). `parseResolveDump()` validates it and `mergeResolveDump()` links it into the project's assets (match by MediaId → current name → create). UI: "Import from Resolve" card with export-script + upload, showing a `linked/total` count.
- [ ] Assess & close: **Match by MediaId, not name** — `Asset` gained optional `mediaId` / `resolveName`. The swap script indexes the pool by both name and MediaId and matches timeline items by MediaId first, name as fallback. Per-config "by MediaId" / "by name" badges; an amber nudge when any pair is name-only.
- [ ] Assess & close: **Naming-convention rename pass** — `generateResolveRenameScript()` emits a `SetName()` pass for assets whose `resolveName` (current) differs from `fileName` (target), matched by MediaId or current name. UI: "Apply naming convention" card.
- [ ] Assess & close: **Dry-run / report mode** — `{ dryRun }` adds a `DRY_RUN` constant; the script prints `would swap …` and mutates nothing. UI checkbox, plus a `_dryrun` filename suffix.
- [ ] Assess & close: **Per-variant export + dup-name validation + tests** — `{ configId }` emits a single-config script (per-config Download buttons); `findDuplicateFileNames()` drives a UI warning; **16 generator unit tests** via `bun:test` (`bun run test`).

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-scripting-api-report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
