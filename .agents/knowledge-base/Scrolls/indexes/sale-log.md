# Sale Log

Sale-by-sale log of client promotions. **Appended by the `/new-sale` slash
command** (`.agents/models/claude/commands/new-sale.md`) — one row per
time-boxed sale/promo. Update rows in place as sales move
`open → live → shipped → archived`.

Per-sale source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Sales\<sale-id>\sale-brief.md`
(WSL: `/mnt/a/Clients/<Client Name>/03-Design/Sales/<sale-id>/sale-brief.md`),
which carries the deal, promo calendar, deliverable checklist, and — before a
sale is archived — the results vs goal. Promo research lives beside it at
`01-Research/research.md`. The evergreen offer being promoted is `/new-offer`'s
lane ([offer-log.md](offer-log.md)); creative rounds spawned by a sale live in
[ad-refresh-log.md](ad-refresh-log.md), [email-refresh-log.md](email-refresh-log.md),
and [video-log.md](video-log.md). Clients roster:
[clients-index.md](clients-index.md).

## Sales

| Client | Sale | Deal | Runs | Goal | Figma page | Sale folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-sale appends rows above this line. Row template:
| Acme Co | 2026-07-03-black-friday | 20% off + bonus audit | 2026-11-24 → 2026-12-01 | $25k | [Figma](https://www.figma.com/file/...?node-id=...) | `A:\Clients\Acme Co\03-Design\Sales\2026-07-03-black-friday\` | open |
-->
