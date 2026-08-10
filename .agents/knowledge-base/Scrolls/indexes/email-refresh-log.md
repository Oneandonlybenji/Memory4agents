# Email Refresh Log

Round-by-round log of client email creative refreshes. **Appended by the
`/new-email` slash command** (`.agents/models/claude/commands/new-email.md`) —
one row per refresh round. Update rows in place as rounds move
`open → shipped → archived`.

Per-round source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Emails\<round-id>\email-brief.md` (WSL:
`/mnt/a/Clients/<Client Name>/03-Design/Emails/<round-id>/email-brief.md`),
which carries the per-email deliverable checklist. Clients roster:
[clients-index.md](clients-index.md). Ads sibling: [ad-refresh-log.md](ad-refresh-log.md).

Emails are built in the in-repo visual email builder
(`/creative/email-manager/builder`, code at
`apps/creative-app/src/app/features/email-builder/`), not Figma — Figma pages
appear only for concept-led rounds.

## Rounds

| Client | Round | Created | Send date | Sending via | Round folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- |

<!-- /new-email appends rows above this line. Row template:
| Acme Co | 2026-07-03-july-newsletter | 2026-07-03 | 2026-07-10 | Klaviyo | `A:\Clients\Acme Co\03-Design\Emails\2026-07-03-july-newsletter\` | open |
-->
