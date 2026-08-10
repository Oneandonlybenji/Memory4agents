# Dependency GYR Index — Report

> Companion report for [`DEPENDENCY_GYR_INDEX.md`](../../../platform-and-devops/DEPENDENCY_GYR_INDEX.md).

## Purpose / what it catalogs
A repo-wide dependency freshness audit generated 2026-06-17, scanning every `package.json` (excluding `node_modules`/`.next`/`build`/`dist`/`.gradle-local`) — 197 manifests, 153 external packages, 47 internal/workspace packages. Each external package gets a 🟢/🟡/🔴/⚪ freshness badge (up to date / minor-behind / major-behind-or-deprecated / unresolvable) judged against the declared spec (worst version across all manifests), plus a full alphabetical cross-reference table and a separate table of internal `@wa-aas/*` workspace packages (not version-tracked against npm).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — a point-in-time scan explicitly dated and scoped, judged against `registry.npmjs.org` lookups; the file's closing line documents its own regeneration method ("re-run the aggregation ... and re-query registry.npmjs.org").

## Coverage & known gaps
The file is dated 2026-06-17, roughly three weeks stale against the 2026-07-11 "today" in this session — dependency freshness (especially npm "latest" version numbers) is inherently time-sensitive, so the 🔴/🟡/🟢 badges and "Latest" column values should be treated as a snapshot, not current truth, until re-run. The scan method is explicit about its own limitation: it judges against the declared spec, not the resolved lockfile, so caret/tilde ranges may already be running newer patches than the badge implies. No structural gaps observed — scope, exclusions, and legend are all stated up front.

## How to use it
Reach for this before a dependency-bump sweep, or when deciding whether a package is safe to leave alone vs. needs attention — start at the 🔴 table for anything urgent (majors behind / deprecated), then the 🟡 table for routine updates. Given its age, re-run the refresh command before trusting specific version numbers for a real upgrade decision; use the alphabetical table or grep by package name for a single lookup rather than reading start to finish.
