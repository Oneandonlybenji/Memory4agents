# Offer Log

Offer-by-offer log of client offers. **Appended by the `/new-offer` slash
command** (`.agents/models/claude/commands/new-offer.md`) — one row per
offer. Update rows in place as offers move `open → shipped → archived`.

Per-offer source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Offers\<offer-id>\offer-brief.md`
(WSL: `/mnt/a/Clients/<Client Name>/03-Design/Offers/<offer-id>/offer-brief.md`),
which carries the value stack, pricing, guarantee, and deliverable checklist;
market research lives beside it at `01-Research/research.md`. Clients roster:
[clients-index.md](clients-index.md).

## Offers

| Client | Offer | Price | Created | Launch date | Figma page | Offer folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-offer appends rows above this line. Row template:
| Acme Co | 2026-07-03-founders-tier | $499/mo | 2026-07-03 | 2026-07-17 | [Figma](https://www.figma.com/file/...?node-id=...) | `A:\Clients\Acme Co\03-Design\Offers\2026-07-03-founders-tier\` | open |
-->
