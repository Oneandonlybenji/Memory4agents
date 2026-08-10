# Sprint Update — 2026-W28

> Week of **2026-07-06 → 2026-07-12**. Generated 2026-07-11 13:10:28Z by `bun run sprint:update`.
> Retrospective (what we worked on / completed) + forward roadmap, synthesized from the RYG index, Master Chief report, index coverage, and Master Strategist.

## Input freshness

| Source | As of | Refresh |
| --- | --- | --- |
| [Checklist RYG index](../../Scrolls/indexes/CHECKLIST_RYG_INDEX.md) | 2026-07-11 (0d ago) | `bun run checklists:refresh` |
| [Master Chief report](../index-reports/MASTER_CHIEF_REPORT.md) | 2026-07-11 (0d ago) | `bun run report:master-chief` |
| [Index coverage](../data-exports/index-refresh-coverage.json) | unknown | `bun run index:refresh:coverage` |
| [Master Strategist](../../Scrolls/indexes/MASTER_STRATEGIST.md) | control doc (hand-authored) | — |

## Executive snapshot

**Checklists (execution state)**
- 🟢 Green (done): 28
- 🟡 Yellow (in flight): 168
- 🔴 Red (untouched): 41

**Reports posture** (Master Chief)
- 632 reports · 🟢 17 / 🟡 78 / 🔴 12 / ⚪ 525 untracked · linked completion 13% (8562/66340 rows)

**Index health** (coverage catalog + companion reports)
- 301 index artifacts catalogued · 0 uncovered ✅ · 98 companion `.report.md` files

## Week-over-week movement

_Baseline week — no earlier sprint snapshot to compare against. Next week's update will show movement from here._

## ✅ Completed since last snapshot

_First snapshot — completions will be tracked from next week. Current green checklists are listed under In flight / links below._

## 🔨 What we worked on this week

**Commits (last 7 days): 26**

- `b07d1f91e` 2026-07-11 — fix(sites-motion): don't animate leadcarvan LCP headline; drop dead [data-motion] from bare sites
- `e5c24f49f` 2026-07-11 — feat(design-system): drift gate for vendored /sites motion tokens
- `81fb46a86` 2026-07-11 — feat(yourhvacinfo): add reveal-on-scroll motion layer (site had none)
- `63fc85891` 2026-07-11 — feat(yoursolarinfo): add reveal-on-scroll motion layer (site had none)
- `e8d4110a5` 2026-07-11 — feat(leadcarvan): reveal-on-scroll for static hero + CTA band; tokenize header motion
- `de78969d7` 2026-07-11 — feat(checklists): Everything In Progress dashboard (apps+tools+sites) atop RYG index
- `c82a4dcac` 2026-07-11 — feat(design-system): ship [data-motion] keyframes in package; retire --wa-motion- scale
- `d4c0ebbaf` 2026-07-11 — feat(design-system): canonical [data-motion] keyframes source (reconciled on --motion-*)
- `17498cb4f` 2026-07-11 — checkpoint: safety snapshot of in-progress work before carving into per-stream branches
- `f31c2af11` 2026-07-11 — docs(scrolls): builders/workflows execution log + PM contract-adoption design
- `fa7de14a3` 2026-07-11 — feat(creative): add per-channel animation delivery policy (Lottie/vector decision)
- `aae127974` 2026-07-10 — fix(creative): restore concurrent AI-copy work in EmailBuilder clobbered by animation land
- `782106f13` 2026-07-10 — feat(creative): offline animation-asset consume layer (landing element + email GIF + export seam)
- `6d395f2d3` 2026-07-10 — checkpoint: WIP before builder-checklist swarms
- `e5a31cfa2` 2026-07-10 — feat(creative): AI copy generation for SEO/ads/landing/email/product
- `92915823f` 2026-07-10 — feat(leadcarvan): enforce header/footer chrome via PageKind resolver + zero-JS mobile nav
- `b8cfa5432` 2026-07-10 — feat(creative): add Advertising Anonymous swipe-file import generator
- `48718e132` 2026-07-10 — docs(leadcarvan): mark product-gallery checklist complete (19/19)
- `8d391d288` 2026-07-10 — feat(leadcarvan): improve product gallery — icons, distinct service copy, discoverability, filter UX
- `7f1ef4824` 2026-07-10 — feat(leadcarvan): config flags to toggle checkout, express, and per-processor
- `497fd9719` 2026-07-10 — feat(leadcarvan): unify card entry to a single field for all providers
- `c7deb1182` 2026-07-10 — feat(leadcarvan): improve checkout UX across all payment flows
- `088383a1c` 2026-07-07 — feat(leadcarvan): add Authorize.Net + NMI checkout providers, tagged into Finance
- `cf373a332` 2026-07-07 — feat(app-shell): enrich shared workspace surfaces toward CRM depth
- `7ecfd4c86` 2026-07-07 — feat(app-shell): mark CRM maturity live in the product slice
- `461644532` 2026-07-07 — fix(hotkeys): stable useSyncExternalStore snapshot + land shared hotkey registry

<details><summary>Checklists touched in the last 7 days by file mtime (23) — corroboration only; mtime resets on branch switch / tooling passes</summary>

- 🟡 `.agents/Scrolls/checklists/sites-animation-improvements-2026-07-11.md` (25%)
- 🟡 `.agents/Scrolls/checklists/leadcarvan-live-content-editor-checklist-2026-07-10.md` (50%)
- 🔴 `.agents/Scrolls/checklists/CHAT_CLAUDE_COMMANDS_FAITHFUL_RUNNER_CHECKLIST_2026-07-10.md` (0%)
- 🟡 `.agents/Scrolls/checklists/root-build-green-2026-07-04.md` (41.2%)
- 🟡 `.agents/Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md` (45.8%)
- 🟡 `.agents/Scrolls/checklists/SQUARE_SDK_COMPLETION_CHECKLIST_2026-07-07.md` (40.9%)
- 🟡 `.agents/Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md` (47.4%)
- 🟡 `.agents/Scrolls/checklists/finance-payment-provider-rotation-ui-2026-07-10.md` (46.7%)
- 🟡 `.agents/Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md` (44.4%)
- 🟡 `.agents/Scrolls/checklists/FINANCE_PAYFAC_FEATURE_GAP_CHECKLIST_2026-07-05.md` (48.9%)
- 🟡 `.agents/Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md` (47.1%)
- 🟡 `.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md` (3.4%)
- 🟡 `.agents/Scrolls/checklists/tool-folder-launchpad-integration-checklist-2026-07-04.md` (61.1%)
- 🟡 `.agents/Scrolls/checklists/sites-builder-gaps-closure-checklist-2026-07-10.md` (62.5%)
- 🟡 `.agents/Scrolls/checklists/LOADING_EXPERIENCES_BASELINE_CHECKLIST_2026-06-26.md` (55.6%)
- 🟡 `.agents/Scrolls/checklists/leadcarvan-builder-import-all-pages-checklist-2026-07-10.md` (50%)
- 🟡 `.agents/Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md` (51.9%)
- 🟡 `.agents/Scrolls/checklists/five-apps-backend-link-sidebar-2026-07-04.md` (63.6%)
- 🟡 `.agents/Scrolls/checklists/finance-launchpad-csp-load-fix-2026-07-03.md` (58.8%)
- 🟡 `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md` (50.7%)
- 🟡 `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` (75%)
- 🔴 `.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md` (0%)
- 🔴 `.agents/Scrolls/checklists/sidebar-structural-standardization-checklist-2026-07-07.md` (0%)

</details>

## 🗺️ Up next — roadmap

Sequenced work lives in the [Master Strategist](../../Scrolls/indexes/MASTER_STRATEGIST.md) and re-derives from `bun run checklists:refresh`. Its roadmap section as of this run:

## Roadmap — what gets worked next

The roadmap lives in [`CHECKLIST_RYG_INDEX.md`](./CHECKLIST_RYG_INDEX.md) and is derived from
checklist state, so it re-sequences on each `bun run checklists:refresh`. Structure below is
stable; the counts are the 2026-07-11 snapshot.

### Red — untouched, sequenced into milestones (easiest → hardest)

41 red checklists, grouped into five roadmap milestones plus a verify/filter holding lane.

| Milestone | Checklists | Open tasks | Rough scale | Avg ease |
| --- | ---: | ---: | --- | :--: |
| **1** (quick wins) | 8 | 41 | ~9 days | 4.0/5 |
| **2** | 8 | 72 | ~4 weeks | 3.8/5 |
| **3** | 8 | 195 | ~6 months | 2.4/5 |
| **4** | 7 | 341 | ~11 months | 2.0/5 |
| **5** (hardest) | 7 | 551 | ~36 months | 1.0/5 |
| Verifying & filtering | 3 | 54 | ~4 weeks | 3.0/5 |

> **Start here each cycle:** Roadmap Milestone 1 (8 checklists / 41 tasks, ease 4/5) is the
> cheapest untouched work. Drive it with `/red`. Full per-checklist breakdown is under
> `CHECKLIST_RYG_INDEX.md → Red`.

### Yellow — in flight now

168 yellow checklists. **Yellow 1 – active** (20 checklists edited in the last 7 days, 548/1184
≈ 46%) is what's genuinely being worked right now — including
`sites-animation-improvements`, the leadcaravan checkout/header/footer set, the finance payfac
& provider-rotation work, and `DS-checklists/app-components/app-shell-components` (the single
largest open sheet). **Yellow 2 – stalled** (148 checklists) is prior work with no edit in 7
days — the re-activation backlog. Both are split across the same five categories in
`CHECKLIST_RYG_INDEX.md → Yellow`.

### Green — done & archived

28 archived-complete checklists (`CHECKLIST_RYG_INDEX.md → Green`). To archive a fully-complete
active checklist: `bun run checklists:refresh -- --archive-complete`.

---

## Sources

- [Checklist RYG index](../../Scrolls/indexes/CHECKLIST_RYG_INDEX.md) — `bun run checklists:refresh`
- [Master Chief report](../index-reports/MASTER_CHIEF_REPORT.md) — `bun run report:master-chief`
- [Master Strategist](../../Scrolls/indexes/MASTER_STRATEGIST.md) — hand-authored control doc
- [Index coverage catalog](../data-exports/index-refresh-coverage.json) — `bun run index:refresh:coverage`
