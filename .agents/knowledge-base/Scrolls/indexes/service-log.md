# Service Log

Engagement-level log of the service lines we deliver to each client.
**Appended by the `/new-service` slash command**
(`.agents/models/claude/commands/new-service.md`) — one row per engagement.
Update rows in place as engagements move `proposed → active → paused/ended`.

Per-engagement source of truth is the SOW at
`A:\Clients\<Client Name>\00-Brief\Services\<service-id>\sow.md` (WSL:
`/mnt/a/Clients/<Client Name>/00-Brief/Services/<service-id>/sow.md`), which
carries the deliverables/cadence table and the kickoff checklist. The
engagement's recurring production runs through the round commands
(`/new-ads`, `/new-email`, `/new-social`, `/new-decks`, `/new-leadmag`) and
their logs. Clients roster: [clients-index.md](clients-index.md).

## Engagements

| Client | Engagement | Service | Created | Start | Commercials | SOW folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-service appends rows above this line. Row template:
| Acme Co | 2026-07-03-social-management | Social management | 2026-07-03 | 2026-07-07 | $2k/mo retainer | `A:\Clients\Acme Co\00-Brief\Services\2026-07-03-social-management\` | proposed |
-->
