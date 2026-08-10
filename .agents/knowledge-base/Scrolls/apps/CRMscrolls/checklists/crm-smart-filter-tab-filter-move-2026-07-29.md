# CRM Smart Filter Tab Filter Move - 2026-07-29

Move the primary list filters for Contacts, Companies, Accounts, and Properties out of the list tab body and into each page's Smart Filter tab.

- [x] Confirm current CRM list filter ownership and tab structure.
- [x] Move Contacts filters into the Smart Filter tab while preserving saved-view and advanced-filter state.
- [x] Move Companies filters into the Smart Filter tab while preserving saved-view and advanced-filter state.
- [x] Move Accounts filters into the Smart Filter tab while preserving saved-view and advanced-filter state.
- [x] Move Properties filters into the Smart Filter tab while preserving saved-view and advanced-filter state.
- [x] Run focused verification for the CRM list-page change. (`git diff --check` passed. `bun run --cwd apps/crm-app check-types` is blocked by existing `workspace-app-frame.tsx`/`WorkspaceSidebarProps` drift. Focused Biome parsed the four changed pages, then failed on existing Accounts-page unused imports and clickable `div` lint. `quality:boundaries` is not defined in this checkout; `check:repo-structure` produced no result after more than two minutes and was stopped.)
