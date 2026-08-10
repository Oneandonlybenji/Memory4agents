# App Tokenization Checklists Index — Report

> Companion report for [`.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/INDEX.md`](../../../../../../../../../Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/INDEX.md).

## Purpose / what it catalogs
A generated, strict CSS-tokenization tracker for every top-level app group under `apps/`: which app CSS files exist, how many use `var(...)`, how many declare app-level token/theme files, and counts of remaining raw colors/units/effects/typography outside token files. It links one per-app-group checklist (`apps/<group>.md`) and a "Base Token Source Cross-Reference" table pointing at the canonical `design_system/base/{tokens,themes,utilities,style,Main}` sources apps should draw from before adding app-local tokens.

## Source of truth & refresh command
- **Refresh:** `bun run --no-install --cwd design_system/base generate:app-tokenization-checklists` (or `node design_system/base/scripts/generate-app-tokenization-checklists.mjs`) — named in the file's own Refresh section, distinct from the batch's `index:check:write`.
- **Check:** `bun run index:check`
- **Kind:** generated (explicitly marked audit material, not direct release proof, in its own "Current Checkout Refresh" note).

## Coverage & known gaps
Self-disclosed drift as of 2026-06-11: rows still use historical group labels ("App Shell Next", "Front End") predating the App Shell/public-front-end path resolution — same underlying drift as the sibling `app-pages/INDEX.md`. Notably, the Base Token Source Cross-Reference table marks all five base-source paths (`tokens`, `themes`, `utilities`, `style`, `Main`) as "path is source-owner intent and is not present in this checkout snapshot" — i.e., the canonical base-token directories this index tells you to prefer did not exist in the checkout the generator last ran against. That's a real, load-bearing gap: verify those paths exist before trusting this cross-reference table.

## How to use it
Treat this as an audit snapshot, not a completion gate — per the file's own Migration/Verification Checklist sections, use app-owner completion checklists for closure decisions and convert raw-value counts into targeted rows only when migrating a touched app's CSS. Jump to the per-app-group row in the summary table, open `apps/<group>.md` for file-level detail, and check the Base Token Source Cross-Reference table's path-existence caveat before pointing new tokens at `design_system/base/*`.
