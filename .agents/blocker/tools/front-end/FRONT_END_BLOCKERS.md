# Front End — Human Blockers (tool)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `tools/front-end`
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

> **Scope note.** There is also an **app** named `front-end` (`../../apps/front-end/`). Separate registrations, separate sources — this one reads the `Toolsscrolls` tool capsule, the app reads the global `APPS_FRONT_END_*` checklist.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 2 |
| Needs a deployed or public host | 0 |
| **Total candidate blockers** | **2** |
| Checklists scanned | 1 |

## Needs a human, credential, or provider (2)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/front-end.final.md:43`</sub>
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/front-end.final.md:44`</sub>

## Checklists scanned (1)

- `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/front-end.final.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
