# Tech — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/tech-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 3 |
| Needs a deployed or public host | 0 |
| **Total candidate blockers** | **3** |
| Checklists scanned | 11 |

## Needs a human, credential, or provider (3)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Replace static market cards with a stable snapshot source or manual import path.
      <sub>`.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/currency-commodities-desk/market-checklist.md:4`</sub>
- [ ] API/manual fallback path is known.
      <sub>`.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/_template/market-checklist.md:21`</sub>
- [ ] Pricing or packaging assumption is written.
      <sub>`.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/_template/market-checklist.md:27`</sub>

## Checklists scanned (11)

- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/currency-commodities-desk/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/responsive-qa-lab/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/tokeneyesyou-com/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/micro-apps/_template/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/tech-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/tech-components.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/TECH.final.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/tech.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/TECH_APP_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists/TECH_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/Scrolls/checklists/APPS_TECH_APP_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
