# Ports Management — Report

> Companion report for [`ports-management.md`](../../../../Scrolls/indexes/ports-management.md).

## Purpose / what it catalogs

A hand-authored reference for the repo's full port topology: local-dev port assignments (shell on `3000`, sub-apps `3001-3005`, backend `8080`, model-management `8081`, Postgres `5432`, Redis `6379`, Redpanda `9092`, an iMessage relay fallback on `45800`), the local dev vs production routing diagrams, a target-infrastructure "blueprint" comparison table (Cloudflare/LB/private-network mapping vs current repo state), port ownership rules, known risks (hidden `3000` CORS dependency, shell-as-contract, loopback-only production binding), a change-impact map (which files to touch per port-class change), and pre-QA/smoke-test checklists.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-maintained reference/runbook. It notes its own real source-of-truth files (`ops/config/ports.mjs`, `scripts/dev/ports.mjs`) up front and explicitly states in its "Short Version" closing line that "if that model changes, this document should change in the same PR" — i.e. it's meant to be kept in lockstep with code changes by convention, not by generator.

## Coverage & known gaps

Very thorough for a hand-maintained doc: covers dev topology, production topology, a blueprint-vs-current gap table with per-layer status (Match / Partial match / Missing / Externalized / Planned-not-deployed), an explicit change-impact file list per port class, and pre-merge checklists. The doc itself flags several gaps as current known state rather than hiding them: no dashboard-ingress policy defined, Cloudflare/WAF edge is "External dependency," Temporal worker mode exists in code but isn't deployed as a separate process yet, and SSH allowlist restriction is conditional on an env var being set. No staleness signal beyond the absence of a "last reviewed" date — since it names concrete port numbers and env var names, cross-check `ops/config/ports.mjs` / `scripts/dev/ports.mjs` before trusting an exact port if this doc and the script ever diverge.

## How to use it

Reach for this before changing any port, proxy rewrite, or CORS origin, or before diagnosing a "works on 3000 but not 3001-3005" bug (the "Hidden Dependency on 3000" risk section explains that exact class of bug). Use the "Change Impact Map" to find every file that needs a matching edit for a given port-class change, and run the "Pre-QA Checklist" before merging. It's short enough to read in full rather than grep.
