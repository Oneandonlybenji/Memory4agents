# Video Log

Round-by-round log of client video rounds. **Appended by the `/new-video`
slash command** (`.agents/models/claude/commands/new-video.md`) — one row per
video round. Update rows in place as rounds move `open → shipped → archived`.

Per-round source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Video\<round-id>\video-brief.md`
(WSL: `/mnt/a/Clients/<Client Name>/03-Design/Video/<round-id>/video-brief.md`),
which carries the deliverable spec matrix (duration × aspect × platform) and
the review/render checklist. The edit workspace is a **DaVinci Resolve
project** named `<Client Name> — Video <round-id>` (project name recorded
here — Resolve projects have no shareable URL; a `.drp` backup lives in the
round's `02-Working/`). Rounds are often children of
[campaign-log.md](campaign-log.md), [sale-log.md](sale-log.md), or
[ad-refresh-log.md](ad-refresh-log.md) rounds. Clients roster:
[clients-index.md](clients-index.md).

## Rounds

| Client | Round | Deliverables | Created | Ship date | Resolve project | Round folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-video appends rows above this line. Row template:
| Acme Co | 2026-07-03-july-reels | 6 | 2026-07-03 | 2026-07-10 | Acme Co — Video 2026-07-03-july-reels | `A:\Clients\Acme Co\03-Design\Video\2026-07-03-july-reels\` | open |
-->
