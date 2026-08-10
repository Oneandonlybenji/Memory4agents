# Libraries Directory Strategy — 2026-07-22

Operating plan for the `libraries/` layer: what belongs there, the patterns new shared code should follow, and how to unwind the current drift. Facts behind this plan: `../indexes/libraries-directory-index-2026-07-22.md`.

## What `libraries/` is for

Shared runtime code consumable by multiple apps/services **without** crossing `launch/boundaries.yml`:
`apps/**` may import `libraries/**`; `apps/**` must NOT import `services/**`. A library is therefore the
only sanctioned way to share behavior between app surfaces and the backend edge. Domains stay pure;
libraries may depend on domains and contracts, never on `apps/` or `services/` product code.

## Proven patterns to reuse (pick one when adding a shared capability)

1. **Pure contract package** — `@wa-aas/search-contract`: framework-free types + pure helpers; React bindings live in `@wa-aas/ui-kit`, server endpoints return the contract shape. Use for any surface-spanning shape (results, queries, providers).
2. **Codegen + vendoring** — `@wa-aas/forms-schema` → `generated/<niche>.form.json` vendored verbatim into `sites/*/src/generated/` and backend `resources/forms/`, with a drift gate (`bun run forms:check`). Use when a consumer (standalone sites, JVM backend) cannot import `@wa-aas/*` packages. Every vendored artifact MUST have a check script; vendoring without a gate is silent drift.
3. **TS twin of Kotlin models** — `libraries/contracts/game` mirrors `GameEngineModels.kt`; `libraries/contracts/checkout` is a documented MANUAL sync seam guarded by `index.test.ts`. Prefer generated twins; if hand-synced, document the seam in the contract file and guard it with a test.
4. **Renderer split** — schema package (`forms-schema`) separate from framework renderer (`forms-react`). Keep React out of contract packages so sites/backends can consume them.
5. **Client/server engine split** — `@wa-aas/game-client-engine` renders only; `services/game/game-service` owns state. Libraries never simulate authoritative state.

## Placement rules

- New shared TS contract → `libraries/contracts/<domain>` (real path `apps/app-shell-app/contracts/<domain>`), owner platform-architecture, register in `module-catalog.yml`, then `bun run memory:refresh`.
- New shared runtime/UI-adjacent package → new top-level `libraries/<name>` + add the exact path to root `package.json` `workspaces` (globs are explicit; `libraries/game/*` is the only wildcard).
- Shell-visible platform behavior → extend `libraries/platform/control-plane-services` facades rather than letting apps import services.
- Run artifacts (screenshots, logs, test output) do NOT belong in `libraries/` — route to `.agents/reports/evidence-and-runs/` or a gitignored lane.

## The symlink seam (content / contracts / platform)

`libraries/content|contracts|platform` are symlinks into `apps/app-shell-app/`. Treat `libraries/...` as the
**canonical import/catalog alias** and `apps/app-shell-app/...` as the physical location. Don't add a fourth
symlink without an ADR; long-term the physical trees should migrate under `libraries/` so the alias and the
filesystem agree, but that is a heavy move (workspace globs, tsconfig paths, Docker mounts) — do it only as
a deliberate, checklist-tracked task, not opportunistically.

## Hygiene lanes (keep the layer clean)

- **Registration**: every workspace member under `libraries/` gets a `module-catalog.yml` entry (owner + status). Current gaps: `pipeline-runtime`, `game/client-engine`.
- **Ignore coverage**: `tmp/`, `test-results/`, `reports/` are ignored; `output/`, `playwright-cli/`, `artifacts/` are not — close per the checklist before more binary blobs land in git history.
- **Docs**: each package carries a README (gap: `pipeline-runtime`); a top-level `libraries/README.md` should explain the symlink seam and the placement rules above.

## Verification for library changes

Smallest-relevant first: package-local `test`/`lint` where present, then `bun run check-types`,
`bun run test:changed`, and `bun run check:repo-structure` when adding/moving packages. Contract packages
that back vendored artifacts must also run their drift gate (e.g. `bun run forms:check`).
