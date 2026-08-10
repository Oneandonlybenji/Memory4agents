---
status: active
source-report: .agents/reports/frontend-and-design/SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md
source-basename: SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SEARCH_LOCAL_FILTER_INVENTORY_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SEARCH_LOCAL_FILTER_INVENTORY_2026_07_16 — execution checklist

Source report: `SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md` (`.agents/reports/frontend-and-design/SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Search local-filter inventory — 2026-07-16 — sections: Contract boundaries; Summary; Phase 9 batch delta; Inventory; Explicit exclusions; Detector limits.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Contract boundaries

- [ ] Assess & close: Local filtering narrows an already-loaded, permission-scoped collection. The shared primitive uses Unicode NFKD normalization, lowercasing, diacritic removal, whitespace collapse, substring matching, no stemming, no minimum query length, and the caller's explicit searchable fields. An empty query returns the loaded collection.
- [ ] Assess & close: Command discovery finds routes and actions; it is not evidence that domain records are searchable.
- [ ] Assess & close: Remote entity retrieval queries a permission-scoped backend and may use PostgreSQL FTS/ranking, provider timeouts, partial-result handling, and canonical record locators.
- [ ] Assess & close: Shareable list views store local-filter text in `?q=`. Typing replaces browser history, clearing removes only `q`, other parameters survive, and browser back/forward rehydrates the controlled filter from the URL.
- [ ] Assess & close: Desktop stays on paged SQLite `LIKE`/`EXISTS` retrieval for now. The repository has no production row-count or p95-latency artifact that justifies FTS or input debounce; re-evaluate at 50,000 assets or when measured local-search p95 exceeds 100 ms. The tag placeholder/SQL mismatch is fixed and protected by an integration test.

### Phase 3 — Explicit exclusions

- [ ] Assess & close: **Game:** Gameplay controls and small presentation collections; no meaningful searchable record owner.
- [ ] Assess & close: **Marketing Front End:** Public navigation/content discovery, not authenticated entity-list filtering.
- [ ] Assess & close: **Astro:** Static marketing content; no owned mutable record collection.
- [ ] Assess & close: **Mobile:** No independent searchable-record contract; re-audit when its manifest/data ownership changes.

### Phase 4 — Detector limits

- [ ] Assess & close: Static detector finds TypeScript/TSX substring-style collection filters; runtime-composed and backend-only filters require manual review.
- [ ] Assess & close: Data-volume labels are source heuristics unless a measured row count is recorded separately.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/SEARCH_LOCAL_FILTER_INVENTORY_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
