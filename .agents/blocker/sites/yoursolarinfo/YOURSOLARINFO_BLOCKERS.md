# Yoursolarinfo — Human Blockers (site)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `sites/yoursolarinfo`
Reference doc: [app-shell human blockers](../../apps/app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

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
| Needs a human / credential / provider | 0 |
| Needs a deployed or public host | 0 |
| **Total candidate blockers** | **0** |
| Checklists scanned | 4 |

## No candidate blockers found

Scanned **4** checklists for this surface and found no open row matching the human/provider/deploy taxonomy.

That means one of three things, and they are worth telling apart before trusting it:

1. The surface genuinely has no human-gated work left.
2. Its remaining work is all agent-closable code.
3. Its checklists do not *describe* blockers in those terms — the likeliest case for a young or lightly-documented surface.

Files scanned are listed below.

## Checklists scanned (4)

- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/YOURSOLARINFO.final.md`
- `.agents/Scrolls/checklists/SITES_YOURSOLARINFO_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/yoursolarinfo-six-upgrades-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/YOURSOLARINFO_DESIGN_AUDIT_INDEX_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
