---
status: active
source-report: .agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md
source-basename: PAGE_ASSET_INDEX_2026-07-11.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/PAGE_ASSET_INDEX_2026_07_11_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PAGE_ASSET_INDEX_2026_07_11 — execution checklist

Source report: `PAGE_ASSET_INDEX_2026-07-11.md` (`.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Page Asset Index — sites / apps / tool — sections: How this was built & how to read it; Summary; sites/ — standalone marketing sites; apps/ — in-app product surfaces; tool/ — containerized microtools.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — How this was built & how to read it

- [ ] Assess & close: **Scanned file types (assets):** `png jpg jpeg svg webp avif gif mp4 webm woff woff2 ttf otf ico lottie`.
- [ ] Assess & close: **Scanned for references (pages):** `.astro .tsx .jsx .html .vue .svelte .mdx .md .ts .mjs .js` **and stylesheets** `.css .scss .sass .less` (fonts, `background-image`, `mask` SVGs are referenced only from CSS).
- [ ] Assess & close: Excluded from the walk: `node_modules`, `.next`, `dist`, `.turbo`, `build`, `out`, `.astro` (generated/vendored build output); `browser-proof/` and `scrolls/` (QA screenshots & checklist artifacts, not page assets); and template scaffolds (`_starter-template`, `micro-app-template`) whose assets are boilerplate copies, not real pages.
- [ ] Assess & close: **"No literal reference"** ≠ definitively unused. The matcher only catches literal string references by **basename**. Assets pulled in via template strings, `import.meta.glob`, Astro `<Image>` imports, or config-driven paths won't match, and duplicate basenames within one surface are treated as one. Treat this column as *a lead to investigate*, **not** a delete-list.
- [ ] Assess & close: **Vendored / imported-prototype assets** — hash-named files (`a1b2…f9.png`) and everything inside imported Figma-community prototype folders (`… (Community)/…`) — are collapsed to a per-source count instead of listed individually. These are bundler-imported, not first-party page art.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
