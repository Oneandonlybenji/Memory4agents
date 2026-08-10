# Stable Tool Promotion Inventory — Report

> Companion report for [`STABLE_TOOL_PROMOTION_INVENTORY.md`](../../../../Scrolls/indexes/STABLE_TOOL_PROMOTION_INVENTORY.md).

## Purpose / what it catalogs
Records the "Full GA Wave 4" decision on which stable/production-relevant tools formerly under Sandbox or Tech routes have been promoted to an owning app (via compatibility redirects) vs deliberately retained as admin-only operations surfaces vs deferred entirely. Three tables: already-promoted routes with their owning app, retained admin-only routes, and a prose list of deferred (not-yet-owned) sandbox/tech surfaces, closing with the operational guardrails that gate Sandbox/Tech from standard-user navigation.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** Hand-curated decision record — a point-in-time policy snapshot, not something a generator re-derives from route source; `index:check` only validates links, not that the route ownership claims still hold.

## Coverage & known gaps
The promoted-routes table names specific apps (`apps/creative-app`, `apps/finance-app`, `apps/project-management`, `apps/customer-success`, `apps/crm-tool`, `apps/legal-app`, `apps/tech`) as owners — these app names use an older naming convention than the current `TOOLS_INDEX.md` directory layout seen elsewhere in this batch (which uses `apps/crm-app`, `apps/finance-app`, `apps/project-management-app`, `apps/tech-app`), suggesting this doc predates a rename and should be sanity-checked against current app directory names before being relied on for exact ownership. No obvious broken internal structure otherwise; the deferred list is explicitly non-exhaustive prose, not a table, so it can't drift in a structural sense.

## How to use it
Reach for this before proposing to promote a `/sandbox/*` or `/tech/*` route to production, or before assuming a sandbox surface has no owner — check the "already promoted" table first. Cross-check any app-path reference here against the live `apps/` directory names since a rename may have occurred since this was written.
