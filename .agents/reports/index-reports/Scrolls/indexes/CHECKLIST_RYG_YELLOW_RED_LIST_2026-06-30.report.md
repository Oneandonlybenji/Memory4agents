# Checklist RYG Yellow And Red List (2026-06-30) — Report

> Companion report for [`.agents/Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.md`](../../../../Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.md).

## Purpose / what it catalogs
A flat, plain-text listing of two buckets — Yellow (126 files) and Red (77 files) — of checklist paths under `.agents/Scrolls/checklists/**`, sourced from `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json` as generated `2026-06-27T10:32:15.968Z`. Unlike its sibling `CHECKLIST_RYG_INDEX.md`, this file carries no per-checklist metadata (no done/open counts, no effort estimates) — it's a raw path dump, useful for scripting/grepping against.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated snapshot, dated in both its filename (2026-06-30) and its stamped source-generation timestamp (2026-06-27) — these two dates don't match each other, which itself signals this file is a point-in-time export rather than a live view.

## Coverage & known gaps
This is a superseded snapshot: its source JSON generation timestamp (2026-06-27) predates the current `CHECKLIST_RYG_INDEX.md` (generated 2026-07-11, showing 168 Yellow / 41 Red) by about two weeks, and the counts have materially changed (126→168 yellow, 77→41 red). That's a real, dated drift — this file is stale relative to the live RYG index and should not be treated as current status. It appears to exist as an immutable dated export rather than something meant to be kept in sync going forward.

## How to use it
Use only when you specifically need the historical 2026-06-30 snapshot (e.g., diffing checklist churn over time) — for current Yellow/Red status, go to `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` instead, which is actively regenerated and carries richer per-checklist data. If a flat path list of the *current* Yellow/Red set is needed, regenerate a fresh dated file rather than editing this one, consistent with its apparent "dated snapshot" pattern.
