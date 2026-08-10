---
status: active
source-report: .agents/mcp/figma/backlog/image-editing/from-reports/UNSPLASH_IMAGE_INDEX.md
source-basename: UNSPLASH_IMAGE_INDEX.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/UNSPLASH_IMAGE_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# UNSPLASH_IMAGE_INDEX — execution checklist

Source report: `UNSPLASH_IMAGE_INDEX.md` (`.agents/mcp/figma/backlog/image-editing/from-reports/UNSPLASH_IMAGE_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Unsplash Image Index — Templates & App Surfaces — sections: Summary; Images by file.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/mcp/figma/backlog/image-editing/from-reports/UNSPLASH_IMAGE_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: **Total references:** 647
- [ ] Assess & close: **Unique image URLs:** 332
- [ ] Assess & close: **Unique Unsplash photos (by photo ID):** 296
- [ ] Assess & close: **Files referencing Unsplash:** 94
- [ ] Assess & close: **URL** — the full Unsplash image URL as it appears in source. The path segment `photo-<id>` is the stable Unsplash photo identifier.
- [ ] Assess & close: **Description** — best-available caption. Source priority: the human search phrase embedded in the URL's `ixid` parameter → the element's `alt` text → a nearby `title`/`name`/`label` field → the assigning field name. The _source_ of each description is shown in the per-file tables.
- [ ] Assess & close: **Size** — the **requested render dimensions** from the URL's `w`/`h` query params (what the page asks Unsplash to deliver), *not* the asset's byte size or the photo's native resolution. `auto h` means only a width was pinned; `native` means no sizing param was set.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/mcp/figma/backlog/image-editing/from-reports/UNSPLASH_IMAGE_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
