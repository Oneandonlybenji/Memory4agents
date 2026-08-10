# Campaign Log

Campaign-level log of cross-channel client campaigns. **Appended by the
`/new-campaign` slash command**
(`.agents/models/claude/commands/new-campaign.md`) — one row per campaign.
Update rows in place as campaigns move `planned → live → wrapped`.

Per-campaign source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Campaigns\<campaign-id>\campaign-brief.md`
(WSL: `/mnt/a/Clients/<Client Name>/03-Design/Campaigns/<campaign-id>/campaign-brief.md`),
which carries the channel plan — the campaign composes rounds executed by the
round commands, tracked in their own logs:
[ad-refresh-log.md](ad-refresh-log.md),
[email-refresh-log.md](email-refresh-log.md),
[social-refresh-log.md](social-refresh-log.md),
[deck-refresh-log.md](deck-refresh-log.md). Clients roster:
[clients-index.md](clients-index.md).

## Campaigns

| Client | Campaign | Created | Runs | Goal/KPI | Channels | Campaign folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-campaign appends rows above this line. Row template:
| Acme Co | 2026-07-03-summer-launch | 2026-07-03 | 2026-07-14 → 2026-07-28 | 50 bookings | ads, email, social | `A:\Clients\Acme Co\03-Design\Campaigns\2026-07-03-summer-launch\` | planned |
-->
