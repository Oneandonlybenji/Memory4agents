# Animation Offline Build — Handoff (2026-07-10)

Built by a worktree-isolated agent for the offline (no-credentials) portion of
[../../checklists/creative-animation-generation-checklist-2026-07-10.md](../../checklists/creative-animation-generation-checklist-2026-07-10.md).

## What was built (16 files, +277/-2 tracked + 4 new)

**Consume layer — REAL, compiler-verified:**
- Landing-page builder `animation` element: new element kind (`types.ts`, `BuilderContext.tsx`, `ComponentPanel.tsx`, `DragPreviewLayer.tsx`, `PropertiesPanel.tsx`), rendered in `ElementRenderer.tsx` (`case 'animation'`) as poster-`<img>`-underneath + `<video>`-on-top, `autoPlay` OFF by default, `preload="none"` (LCP-conscious), `onError` reveals poster. Pure `resolveAnimationElementSources()` extracted for testability, mirrors the existing `image` element's `resolveBuilderAssetUrl`. `EnhancedExportModal.tsx` got HTML/React export cases so the element isn't dropped from exported pages.
- Email builder `gif` block (shared `@wa-aas/content-email-templates`): `types.ts` (`GifBlock`, required `fallbackSrc`), `defaults.ts` (`createBlock('gif')`), `serialize.tsx` renders **img-only** (`<Img>`, optional `<Link>` wrap — no `<script>`/`<video>`), plus `Inspector.tsx`/`EmailBuilder.tsx` UI.

**Export engine — HONEST STUB (not fabricated):**
- `apps/creative-app/src/app/features/animation-export/export-seam.ts` — minimal typed `exportAnimationAsset()` passthrough with `// TODO: encoder wiring blocked on provider decision + encoding deps`. No fake transcoder, no speculative weight-cap validator.

## Verification (run 2026-07-10, main-tree node_modules bridged into the worktree)

- `bun run check-types` (`tsc --noEmit`) — **creative-app src/app: EXIT 0 clean**; **email-templates package: EXIT 0 clean**. All 16 files compiler-verified.
- `export-seam.test.ts` — **3/3 pass**.
- `animation-element.test.ts` + `gif-block.test.ts` — authored with real assertions, but blocked by `bun test` module-alias resolution (`@wa-aas/ui-kit/...` path) in this environment. Known repo pattern (sibling/alias imports fail under `bun test`; `check-types` is authoritative). The code they cover is tsc-verified. They need the proper test harness / resolution to run green.
- Biome lint — clean on all changed files (agent ran it against the main checkout's biome binary).
- Boundary: no `services/**` imports, no cross-subapp imports. Only shared package touched is `@wa-aas/content-email-templates` (already a creative-app dep).

## Why it is NOT landed in the main working tree

A concurrent agent (Codex, per repo memory) is actively editing overlapping creative-app files in the main tree during this session — `EmailBuilder.tsx`, `Inspector.tsx`, `ComponentPanel.tsx`, `PropertiesPanel.tsx`, `GrowthPanel.tsx`, and a keyboard-shortcuts refactor cluster. `git apply --check animation-offline-build.patch` against the current main tree **fails** on `EmailBuilder.tsx` and `ComponentPanel.tsx` (hunks overlap the concurrent edits). Writing into that tree risks mutual clobber + the memory-flagged `git reset --hard HEAD` data loss.

## How to land it (once the concurrent work settles)

The work is preserved two ways:
1. **Patch:** `animation-offline-build.patch` in this folder (git-format, includes new files, binary-safe).
2. **Worktree branch:** `worktree-agent-ab2da0172597d1ea9` (git worktree at `.claude/worktrees/agent-ab2da0172597d1ea9`).

To land:
- Wait for the concurrent agent to finish and commit/settle the overlapping files.
- Then either 3-way apply the patch: `git apply --3way .agents/.../animation-offline-build.patch` and resolve `EmailBuilder.tsx` / `ComponentPanel.tsx` conflicts by hand, **or** cherry-pick/rebase the worktree branch.
- Re-run `check-types` (both packages) + `export-seam` test after resolving.
- Then wire the two component tests into a working harness, or convert their assertions to a `check-types`-friendly form.

Do NOT force-apply while the other agent is live.
