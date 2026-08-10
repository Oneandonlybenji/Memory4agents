# App Tokenization Checklists — Report

> Companion report for [`INDEX.md`](../../../../knowledge-base/design-system/INDEX.md).

## Purpose / what it catalogs

Same content as `.agents/knowledge-base/design system/INDEX.md` (space-named sibling folder,
also in this batch): a generated per-app-group design-token migration summary — 13 app groups, 84
CSS files, base-token-source cross-reference, per-group checklist links (`apps/<group>.md`) with
raw-value counts, migration rules, and a verification checklist.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — but, as with the space-named sibling, the file's own footer names the real
  generator: `bun run --no-install --cwd design_system/base generate:app-tokenization-checklists`
  (or `node design_system/base/scripts/generate-app-tokenization-checklists.mjs`). The batch's
  `index:check:write`/`index:check` regenerate/validate the master `.agents/INDEX.md` link-integrity
  entry for this file, not the tokenization counts.

## Coverage & known gaps

Identical numbers to the `design system/INDEX.md` sibling: 0 raw colors repo-wide, but 715 raw
units / 28 raw effects / 27 raw typography values remain, concentrated in App Shell Next. The
notable gap here is **not in the content** but in the **duplication**: two folders —
`.agents/knowledge-base/design system/` (space) and `.agents/knowledge-base/design-system/`
(hyphen) — hold byte-identical `INDEX.md` files. That's either an intentional symlink/mirror or an
unintentional duplicate path from a past rename; worth a filesystem check (`ls -la`, ownership refs
in `module-catalog.yml`) by the design-system owner rather than guessing here.

## How to use it

Same usage as the space-named sibling: find the app group with the most outstanding raw values,
open its checklist, migrate in place. Confirm with the owner which of the two folder paths
(`design system` vs `design-system`) is canonical before adding new links that point at one but not
the other — otherwise future edits may only land in one copy.
