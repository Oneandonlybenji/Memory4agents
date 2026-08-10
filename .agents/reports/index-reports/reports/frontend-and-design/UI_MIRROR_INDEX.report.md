# UI Mirror Index — `@wa-aas/ui-kit` vs live app sources — Report

> Companion report for [`UI_MIRROR_INDEX.md`](../../../frontend-and-design/UI_MIRROR_INDEX.md).

## Purpose / what it catalogs
Documents `design_system/base/mirrored-components/` (`@wa-aas/ui-kit`) — a vendored, generated
snapshot of first-party UI pulled from the app shell + a few apps — and answers what's mirrored,
what isn't, and which copies have drifted from their live origin (byte-diff based). Reports 343
exact matches, 1 drifted file (`motion.tsx`), 0 orphans, 7 hook-layer gaps, and 7 whole apps with
zero mirror coverage. Closes with a 9-step "hardening roadmap to adopted" table (5 done, 1 blocker
— `tsc` reports 652 errors from the shim strategy — 3 todo) and 3 numbered takeaways.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` — but note the file also documents its OWN specific
  regenerate mechanism inline: re-run `node tooling/generate-kit.mjs` under
  `design_system/base/mirrored-components/` to refresh mirror copies/wiring, plus a literal `find`/`diff`
  shell recipe to recompute the EXACT/VARIANT/ORPHAN counts.
- **Check:** `bun run index:check` — the file also names its own drift guard, `bun run check:drift`
  (via `tooling/check-drift.mjs`), currently green (317/317 per the header) though the body later
  cites 343/344 — a minor internal count discrepancy between the header note and the body table.
- **Kind:** generated-mirror status report — the underlying mirror is machine-generated
  (`generate-kit.mjs`) and diff-verified (`check-drift.mjs`); this markdown index itself is
  hand-written commentary layered on top of those generator/checker outputs.

## Coverage & known gaps
The file is itself largely *about* gaps (that's its purpose) — 7 unmirrored apps, 7 unvendored
shell hooks, one drifted file — and is transparent about a separate, bigger duplication issue
(primitives existing in three live locations) that it explicitly flags as out of scope for this
pass. One internal inconsistency worth noting: the header says drift guard is "green (317/317
exact)" while the body's headline table says "Exact match: 343" — these numbers disagree (likely
because the header predates a mirror regeneration that added files); not fixed here per this
report's read-only scope, but worth flagging to whoever next runs `check:drift`.

## How to use it
Reach for this before consuming `@wa-aas/ui-kit` (check the "Coverage by source root" and
"hardening roadmap" first — it's still `status: experimental` with a real type-checkability
blocker) or before editing a mirrored component (edit the live origin, never the mirror, then
regenerate). Grep for a specific app name in "Apps with UI but no mirror coverage" before assuming
a component is available via the kit.
