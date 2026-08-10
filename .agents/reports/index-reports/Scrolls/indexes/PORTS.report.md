# Ports — Report

> Companion report for [`PORTS.md`](../../../../Scrolls/indexes/PORTS.md).

## Purpose / what it catalogs
A short reference table of every port used by the local dev/prod stack: admin/edge ports (22/80/443), each frontend app's dev port (shell 3000, chat 3001, crm 3002, projects 3003, finance 3004, creative 3005, sandbox 3069), the backend/service ports (8080 chat-gateway, 8081 model-management), and data-layer ports (Postgres 5432, Redis 6379, Redpanda 9092, iMessage relay 45800), plus a second table of additional local/compose-only ports. It includes a traffic-shape diagram and update rules.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-maintained mirror of a code source of truth — the file states `ops/config/ports.mjs` is canonical and instructs editors to "Update `ops/config/ports.mjs` first" then this file "in the same change." The assigned refresh/check commands are the generic `.agents` link-integrity pass, not a generator that syncs this table from `ops/config/ports.mjs`.

## Coverage & known gaps
Covers the main app stack and the additional local/compose ports as of last edit. This pass did not diff the table against `ops/config/ports.mjs` to confirm every port is still current — since there's no automated sync, any port change made only in `ops/config/ports.mjs` (skipping the "update this file in the same change" rule) would silently drift this table stale. No such drift was directly observed in this pass, but the mechanism for it existing is real and self-disclosed by the file's own Update Rules section.

## How to use it
Reach for this when starting/debugging the local dev stack, adding a new service/app that needs a port, or tracing browser→shell→subapp→backend traffic. Prefer `node scripts/dev/ports.mjs value <path>` (as the file recommends) for a live value lookup over reading this table, and treat `ops/config/ports.mjs` as authoritative if the two ever disagree.
