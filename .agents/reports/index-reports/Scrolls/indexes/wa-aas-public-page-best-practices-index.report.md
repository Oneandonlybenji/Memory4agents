# WA-AAS Public Page Best-Practices Index — Report

> Companion report for [`wa-aas-public-page-best-practices-index.md`](../../../../Scrolls/indexes/wa-aas-public-page-best-practices-index.md).

## Purpose / what it catalogs

A page-quality audit of every canonical public route in the WA-AAS marketing/public site (33 routes as of the reviewed set: `/`, `/pricing`, `/features`, auth pages, legal pages, `/cart`/`/checkout`, published-preview routes, etc). For each route it gives the page type, implementation source file, a best-practice status (Strong / Partial / gap), what the route does well, and what's still missing — using an explicit rubric per page type (product landing, pricing, docs, legal, auth, commerce, published preview). It closes with a "Shared Component Assessment" table and a prioritized "Highest-Priority Fixes" list.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated audit with layered dated addenda — the base review is from 2026-06-06, but the file carries an explicit **"2026-06-30 path-drift reconciliation"** note documenting that the canonical source moved twice (`projects/wa-aas/src/app` → `apps/customer-success-app/Active/wa-aas/src/app` → `sites/wa-aas/src/app`) and that both earlier paths are now gone from the checkout. This is a rare example of an index actively self-correcting drift inline rather than silently going stale.

## Coverage & known gaps

Very thorough per-route coverage (33/33 canonical routes matched to implementation files) with an honest split of Strong vs Partial status — 12 Strong, 21 Partial, 0 outright gaps as of the last count, explicitly attributing most "Partial" ratings to missing real product data/proof rather than structural problems. The doc is unusually explicit about what it does *not* prove: no Core Web Vitals, no authenticated backend session proof, no provider-backed checkout proof, no Lighthouse data, no real published share-token/custom-hostname proof. The route-status classifications themselves are noted as "carried forward from 2026-06-06 historical evidence" — i.e. even after the 2026-06-30 path fix, the *content* judgments (Strong/Partial per route) were not re-verified against current route code, only the paths were repointed. Treat the Strong/Partial labels as directional, not current-state-verified.

## How to use it

Reach for this before touching any public/marketing route under `sites/wa-aas/src/app` to see its known best-practice gaps and avoid re-discovering already-documented issues (e.g. `/about`, `/press`, `/community` need real sourced facts, not fake metrics). Read the "Highest-Priority Fixes" section first for a prioritized list, then grep the "Canonical Route Index" table by route path for detail. Because of the 2026-06-30 path note, do not resurrect `projects/wa-aas` or `apps/customer-success-app/Active/wa-aas` — both are confirmed gone; `sites/wa-aas/src/app` is current.
