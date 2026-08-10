# Product Alpha Readiness

This file is the launch-readiness cutoff for `apps/product-app`.

## Buckets

- `Ready`: part of the core internal product workflow and safe to expose in primary navigation.
- `Hidden`: available by direct link or legacy redirect, but intentionally out of the main product IA.

## Current intent

- Core navigation should stay focused on dashboard, overview, product system governance, commerce operations, and fulfillment/finance-adjacent product detail pages.
- Detail-heavy fulfillment node pages should remain direct-link only until the app has stronger navigation affordances.
- Legacy sandbox product tool routes remain outside this app and should redirect back to sandbox mirrors.
- Alpha-visible Product routes are owned by the Product app and are marked with `alphaRouteOwner: "product"` plus the `product-workspace` surface.
- Hidden Product-owned detail routes stay `direct-link` surfaces until navigation and object ownership are strong enough to promote them.

## Pending product decisions

- Whether storefront routes (`/store/*`, `/products*`, `/collection*`) should move into product-app or live under a separate commerce boundary.
- Whether `/product/tools/*` workflow surfaces belong in the product app once they are no longer sandbox-first.
- Whether the Product backend should split detail endpoints out of the current overview contract before route promotion expands.
