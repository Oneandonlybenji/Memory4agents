# Ad Refresh Log

Round-by-round log of client ad creative refreshes. **Appended by the
`/new-ads` slash command** (`.agents/models/claude/commands/new-ads.md`) — one
row per refresh round. Update rows in place as rounds move
`open → shipped → archived`.

Per-round source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Ads\<round-id>\ad-brief.md` (WSL:
`/mnt/a/Clients/<Client Name>/03-Design/Ads/<round-id>/ad-brief.md`), which
carries the deliverable checklist. Clients roster: [clients-index.md](clients-index.md).

## Rounds

| Client | Round | Created | Ship date | Figma page | Round folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- |

<!-- /new-ads appends rows above this line. Row template:
| Acme Co | 2026-07-03-spring-sale | 2026-07-03 | 2026-07-10 | [Figma](https://www.figma.com/file/...?node-id=...) | `A:\Clients\Acme Co\03-Design\Ads\2026-07-03-spring-sale\` | open |
-->
