# Product Log

Product-by-product log of client product definitions. **Appended by the
`/new-product` slash command**
(`.agents/models/claude/commands/new-product.md`) — one row per product.
Update rows in place as products move `open → shipped → archived`.

Per-product source of truth is the brief at
`A:\Clients\<Client Name>\03-Design\Products\<product-id>\product-brief.md`
(WSL: `/mnt/a/Clients/<Client Name>/03-Design/Products/<product-id>/product-brief.md`),
which carries the one-liner, v1 scope, verdict, and deliverable checklist;
validation research lives beside it at `01-Research/research.md`. Packaging
and pricing of a validated product is `/new-offer`'s lane
([offer-log.md](offer-log.md)). Clients roster: [clients-index.md](clients-index.md).

## Products

| Client | Product | Type | Verdict | Created | Launch window | Figma page | Product folder (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-product appends rows above this line. Row template:
| Acme Co | 2026-07-03-estimator-app | SaaS | go | 2026-07-03 | Q4 2026 | [Figma](https://www.figma.com/file/...?node-id=...) | `A:\Clients\Acme Co\03-Design\Products\2026-07-03-estimator-app\` | open |
-->
