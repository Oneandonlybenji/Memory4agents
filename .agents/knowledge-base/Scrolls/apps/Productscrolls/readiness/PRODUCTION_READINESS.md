# Product App Production Readiness

Completion checklists: [../checklists/PRODUCT_APP_CHECKLIST.md](../checklists/PRODUCT_APP_CHECKLIST.md) and [../checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md](../checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md).

## Current ownership posture

- Route owner: `product`
- Backend contract status: backend-owned reads and mutation acknowledgement through `/backend/product`
- Session requirement: authenticated workspace users
- App shell status: Wave 3 repo-owned GA readiness complete; deployed staging smoke still required

## Route matrix

| Route | State | Auth | Data policy | Fallback | Notes |
| --- | --- | --- | --- | --- | --- |
| `/product`, `/product/overview`, `/product/management`, `/product/catalog`, `/product/inventory`, `/product/pricing`, `/product/categories`, `/product/suppliers`, `/product/orders`, `/product/reviews`, `/product/lending`, `/product/fields`, `/product/metrics`, `/product/schema`, `/product/data-map` | ready | session-required | backend | disabled | Core surfaces read from `/backend/product` and emit backend miss/stale telemetry |
| `/product/reviews/moderation` | hidden | session-required | backend | disabled | Retained for direct-link parity only; not in production nav |
| `/product/catalog/:id`, `/product/sku/:id`, `/product/shipments/:id`, `/product/retail-locations/:id`, `/product/warehouses/:id`, `/product/factories/:id` | hidden | session-required | backend | disabled | Detail routes read from backend overview records and stay out of primary nav |

## Route ownership and boundaries

- `/product` family is the native ownership boundary for product objects in this app.
- Product-to-sandbox compatibility surfaces remain redirected/explicitly linked; they are not to be treated as production-owned by default.

## Launch criteria to move from preview to ready

- Validate deployed staging route smoke against the production candidate URL.
- Keep `/backend/product`, `/backend/product/status`, and `POST /backend/product/mutations` covered by contract tests before promotion.

## Fallback and observability

- Fallback is disabled for Wave 3 routes.
- Route telemetry events use `product.route.*` and should gate rollout by missing-backend and unauthorized route spikes.
- Reliability telemetry is mapped to app-shell event candidates `product.backend.miss`, `product.data.stale`, and `product.mutation.failed`, with runtime hooks in Product read/write paths.
