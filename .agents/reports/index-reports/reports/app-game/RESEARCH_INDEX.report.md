# Game — Research Index — Report

> Companion report for [`RESEARCH_INDEX.md`](../../../app-game/RESEARCH_INDEX.md).

## Purpose / what it catalogs
A jump table for all game-engine/game-app *thinking* artifacts — strategy/roadmap docs, ADRs,
execution checklists, and reference docs/READMEs — explicitly distinct from the code jump table at
`libraries/game/INDEX.md`. It links 3 strategy docs, 1 ADR, 6 checklists (with live status flags),
and 7 reference docs, plus a DB-migration list and a closing "Open work" punch list with 🟢/🟡/🔴
flags. Serves anyone orienting on the game engine's direction or auditing what's actually shipped
vs. planned.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, actively maintained jump table (dated 2026-06-15/06-20, with a per-row
  "Last audited" column on the checklist table) — the most self-aware of the batch about staleness,
  since it tells the reader to search the Scrolls lanes before adding new plans rather than trusting
  itself as exhaustive. The batch's refresh/check commands are generic index-integrity tooling, not
  a content generator for this doc.

## Coverage & known gaps
Covers strategy, ADRs, checklists (including 2 explicitly marked archived), and reference docs with
a one-line "stack in one line" summary carrying per-layer 🟢/🟡 status. The doc names its own two top
open items (wiring the client engine into `apps/game-app`; resolving the root build exclusion) as
🔴 — consistent with the linked checklists. This pass did not re-verify every linked path exists;
given the doc's own discipline (audit dates, archive markers) it reads as low-drift-risk relative to
peers in this batch, but that is an inference from format quality, not a direct filesystem check.

## How to use it
Reach for this first when touching anything game-related that isn't a pure code-location question
(use `libraries/game/INDEX.md` for that instead). Read the "Open work" section at the bottom for the
current top-of-mind gaps, and always re-run the `rg` search over Scrolls checklists it recommends
before starting new planning — this index defers the live burn-down record to those checklists.
