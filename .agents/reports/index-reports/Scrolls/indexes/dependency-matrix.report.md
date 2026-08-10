# Dependency Matrix — Report

> Companion report for [`dependency-matrix.md`](../../../../Scrolls/indexes/dependency-matrix.md).

## Purpose / what it catalogs

A repo-wide direct-dependency audit (generated 2026-06-01) scanning 190 `package.json` manifests for 241 unique direct dependency names. It groups findings into: high-level manifest counts by area (sandbox apps, templates, app-shell, platform libs, content libs, contracts, services, root), internal `@wa-aas/*` workspace packages and their risks, core runtime/app frameworks (React, Next, Vite, Astro, Expo, Electron, Solid, Hono), UI/design-system libraries (Radix, MUI, Tailwind, motion, charts), data/backend/realtime deps (Drizzle, Postgres client, Ably, RxJS, Whop, Supabase), media/creative/3D/document tooling, build/test/quality tooling, and a final "Cleanup / Risk Flags" table (React 18/19 drift, Vite version drift, aliased dependency keys, UI-stack overlap, backend dependency opacity, port overlap, one-off vendor packages).

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated-analysis — produced from an `rg --files -g 'package.json'` scan plus manual categorization/annotation (explicit methodology notes: normalization of aliased `npm:` keys, exclusion of non-JS manifests like `pyproject.toml`/`Cargo.toml`/`go.mod`). Not a pure mechanical dump; it's an authored analysis layered on scan output, dated 2026-06-01.

## Coverage & known gaps

The file is explicit about its own scope: direct manifest occurrences only (not lockfile transitive counts), no non-JS manifest scanning in the first pass, and heavy duplication noise from `apps/roadmap/sandbox-apps/**` and `libraries/artifacts/templates/**` generated/demo apps. It flags real repo risks itself (React 18/19 mix, Vite 6 vs 8, duplicate UI/animation/carousel libraries) rather than hiding them. Since it's dated over a month before "today," any dependency added/removed/upgraded since 2026-06-01 won't be reflected — treat manifest counts as a point-in-time snapshot, not live truth; re-scan before relying on exact counts.

## How to use it

Reach for this when deciding whether to add a new dependency (check if an equivalent already exists under a `@wa-aas/*` wrapper or one of the flagged overlapping libraries) or when auditing dependency sprawl/version drift. Grep by package name or by area heading rather than reading the whole matrix — the "Cleanup / Risk Flags" table at the end is the fastest way to see known drift without scanning every category table.
