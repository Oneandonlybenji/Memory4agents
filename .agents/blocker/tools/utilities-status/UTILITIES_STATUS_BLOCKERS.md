# Utilities Status — Human Blockers (tool)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `tools/utilities-status`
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
| Needs a human / credential / provider | 2 |
| Needs a deployed or public host | 1 |
| **Total candidate blockers** | **3** |
| Checklists scanned | 2 |

## Needs a human, credential, or provider (2)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/utilities-status.final.md:43`</sub>
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/utilities-status.final.md:44`</sub>

## Needs a deployed or public host (1)

Cannot be proven from local code — needs a real deployment.

- [ ] If demo: rename route/README so it doesn't read as a production tool.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/utilities-status/market-checklist.md:7`</sub>

## Checklists scanned (2)

- `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/utilities-status.final.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/utilities-status/market-checklist.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
