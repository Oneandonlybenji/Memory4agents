# Deck Refresh Log

Round-by-round log of client deck creative refreshes (sales, pitch, investor,
webinar, report decks). **Appended by the `/new-decks` slash command**
(`.agents/models/claude/commands/new-decks.md`) — one row per refresh round.
Update rows in place as rounds move `open → shipped → archived`.

Per-round source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Decks\<round-id>\deck-brief.md` (WSL:
`/mnt/a/Clients/<Client Name>/03-Design/Decks/<round-id>/deck-brief.md`),
which carries the slide outlines and per-deck deliverable checklist. Clients
roster: [clients-index.md](clients-index.md). Siblings:
[ad-refresh-log.md](ad-refresh-log.md), [email-refresh-log.md](email-refresh-log.md).

Decks are produced in Figma (page per round in the client's file) or directly
as `.pptx` via the pptx skill, depending on the delivery format. The creative
app's `/creative/decks` surface is preview-stage management, not the
production tool.

## Rounds

| Client | Round | Created | Ship date | Format | Round folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- |

<!-- /new-decks appends rows above this line. Row template:
| Acme Co | 2026-07-03-sales-deck-v2 | 2026-07-03 | 2026-07-14 | PPTX | `A:\Clients\Acme Co\03-Design\Decks\2026-07-03-sales-deck-v2\` | open |
-->
