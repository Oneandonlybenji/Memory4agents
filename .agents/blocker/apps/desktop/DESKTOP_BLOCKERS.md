# Desktop — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/desktop`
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

> **Scope note.** No dedicated Scrolls checklist lane exists for this app. An empty result here means *untracked*, not *done*.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 2 |
| Needs a deployed or public host | 11 |
| **Total candidate blockers** | **13** |
| Checklists scanned | 2 |

## Needs a human, credential, or provider (2)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Add manual database backup UI.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:337`</sub>
- [ ] Manual Windows 11 checklist is complete with a temp media library, not real user directories.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:405`</sub>

## Needs a deployed or public host (11)

Cannot be proven from local code — needs a real deployment.

- [ ] Add rollback data for rename operations.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:193`</sub>
- [ ] Add Phase 3 integration tests for bulk rename dry run, bulk rename execution, conflict handling, rollback generation, and validation worker timeout.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:195`</sub>
- [ ] Store operation ID, timestamp, type, source, destination, previous filename, new filename, user/automation source, rule ID, result, error, and rollback data.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:227`</sub>
- [ ] Add redo only where rollback data can be proven safe.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:235`</sub>
- [ ] Add Phase 4 unit tests for organization-rule evaluation, template rendering, conflict resolution, rollback data, and structured errors.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:243`</sub>
- [ ] Add release notes template.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:368`</sub>
- [ ] Add lint/type/test/build CI hooks or documented local release gate for the desktop workspace.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:379`</sub>
- [ ] Phase 7 acceptance: a signed or sign-ready Windows x64 installer builds, installs, launches, scans a large temp library, performs safe rename/organization/duplicate flows, backs up and restores configuration/database state, and passes the documented release gate.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:387`</sub>
- [ ] No production filesystem operation is mocked.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:393`</sub>
- [ ] Every supported undo operation has rollback data.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:401`</sub>
- [ ] Unit tests cover filename validation, filename parsing, filename generation, Windows path sanitization, reserved-name handling, version incrementing, organization-rule evaluation, conflict resolution, rollback generation, duplicate grouping, and metadata normalization.
      <sub>`.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md:402`</sub>

## Checklists scanned (2)

- `.agents/Scrolls/checklists/windows-desktop-media-organizer-checklist-2026-07-15.md`
- `.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
