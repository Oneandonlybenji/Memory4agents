# Windows Desktop Media Organizer Checklist

Date: 2026-07-15
Owner: Codex
Scope: Scaffold and register a production-shaped Electron desktop media organizer workspace with secure IPC, local SQLite schema, scanning/indexing foundations, naming utilities, docs, tests, and App Shell tools catalog visibility.

- [x] Confirm repo placement, nearest instructions, and existing App Shell tools wiring.
- [x] Register the desktop organizer as an app-owned workspace without violating repo boundaries.
- [x] Create the Electron, TypeScript, React, Vite, Tailwind, shadcn-compatible UI, Drizzle, Zod, React Query, Zustand, Vitest, Playwright, and electron-builder foundation.
- [x] Add secure main/preload/renderer IPC contracts with Zod validation and no raw filesystem renderer access.
- [x] Add normalized SQLite schema, migration SQL, database bootstrap, and seed data.
- [x] Implement Phase 1 services for workspace creation, folder selection, safe path handling, filename validation/parsing/generation, scanning/indexing, hashes, metadata normalization, operation logging, and backup creation.
- [x] Build the desktop application shell with dashboard, library, profiles, rules, duplicates, activity, and settings surfaces wired to real IPC calls.
- [x] Add the media organizer to the App Shell tools catalog.
- [x] Add focused unit and integration tests for naming, Windows path safety, rule evaluation, rollback/conflict data, duplicate grouping, scanning, backup, and IPC contracts.
- [x] Add README, architecture, security, database, IPC, testing, and Windows packaging docs.
- [x] Run scoped validation, fix failures where feasible, and record any blocked checks honestly.

Validation notes:

- Passed: `bun run --cwd apps/desktop check-types`
- Passed: `bun run --cwd apps/desktop test`
- Passed: `bun run --cwd apps/desktop build`
- Passed: `bun run quality:shell-manifest`
- Blocked by existing repo drift: App Shell route/style tests, `apps/app-shell-app/src/app check-types`, `quality:shell-routes`, `quality:shell-css`, `quality:shell-boundaries`, and `repo:run check:repo-structure`.
- Blocked by filesystem state: `bun run tools:index` could not refresh `.agents/Scrolls/indexes/TOOLS_INDEX.md` because the write failed with `EROFS: read-only file system`.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 7: Confirm repo placement, nearest instructions, and existing App Shell tools wiring. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 10: Add secure main/preload/renderer IPC contracts with Zod validation and no raw filesystem renderer access. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 13: Build the desktop application shell with dashboard, library, profiles, rules, duplicates, activity, and settings surfaces wired to real IPC calls. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 14: Add the media organizer to the App Shell tools catalog. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 16: Add README, architecture, security, database, IPC, testing, and Windows packaging docs. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 17: Run scoped validation, fix failures where feasible, and record any blocked checks honestly. (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, app shell, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
