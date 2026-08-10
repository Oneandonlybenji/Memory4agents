# App Shell App + App-Shell Service Index (2026-07-22)

Durable path map for `apps/app-shell-app` and `services/App-Shell`. Facts verified 2026-07-22; trust the filesystem over this index where they disagree.

Companion docs: [report](../reports/app-shell-app-and-service-report-2026-07-22.md) · [strategy](../strategies/app-shell-app-and-service-strategy-2026-07-22.md) · [checklist](../checklists/app-shell-app-and-service-improvement-checklist-2026-07-22.md)

## Frontend — `apps/app-shell-app`

| Path | What it is |
| --- | --- |
| `src/app/` | The Next.js App Router app itself (layout/page/loading/error at its root). Real `package.json` lives here (name `app-shell-app`) — **not** at the app-shell-app root. |
| `src/app/page.tsx` → `src/app/launchpad/page.tsx` | Authenticated home (session-gated, `force-dynamic`). |
| `src/app/workspace/[appId]/page.tsx` | Subapp mount point, driven by `@/lib/workspaceRegistry`. |
| `src/app/sandbox/[[...path]]/page.tsx` + `SandboxClientRoot.tsx` | Sandbox SPA mount; client React Router owns `/sandbox/**`. |
| `src/app/proxy.ts` + `src/app/route-contract.ts` | Backend proxy + route-contract layer (guarded by `proxy.test.ts`, `route-contract.test.ts`). |
| `src/app/api/**` | 87 API route files (auth, admin, model providers, payments, notifications, registry, identity, observability…). |
| `src/sandbox/` | Merged Tools/Sandbox SPA source + `sandbox_components/`. |
| `shell_components/` | Design-system authoring source; consumed only via `@wa-aas/ui-kit` (mirror: `design_system/base/mirrored-components/tooling/generate-kit.mjs`). |
| `shell_pages/` | Legacy shell pages, retained until route migration removes references. |
| `platform/` | In-app platform packages: `@wa-aas/app-shell`, `app-shell-sdk`, `experience-sdk`, `hotkeys`, `public-ui`, `realtime`, `workspace-ui`, `checkout-core`, `control-plane-services`, `department-chat`… |
| `platform/app-shell/src/registry/app-command-registry.json` | Canonical app-command registry (guarded by `quality:app-command-registry`). |
| `contracts/` | 17 `@wa-aas/*-contracts` workspace packages; symlinked as `libraries/contracts`. |
| `content/` | ~25 `@wa-aas/content-*` workspace packages. |
| `platform-ops/` | Quality/launch/db/deploy scripts (`platform-ops/scripts/quality/*`). Symlinked from `services/App-Shell/platform-ops`. |
| `model-inventory/` | Audit inputs/outputs. `out/*.json` is generated — refresh via the package's `inventory:*` scripts (e.g. `bun run inventory:models`), never hand-edit. |
| `schema_shell/` | Postgres schema inputs. |
| `desktop/` / `mobile-app/` | Electron surface / transitional mobile reference. |
| `sandbox-apps/` | **Removed** (2026-07-22) — ownership move completed and residue cleaned; do not recreate. Ownership map: `STRUCTURE_OWNERSHIP.md`. |
| `scripts/` | `run-next.mjs`, `clear-stale-next-locks.mjs`, `healthcheck.mjs`, env URL setters. |

## Backend — `services/App-Shell`

| Path | What it is |
| --- | --- |
| `app-shell/` | Kotlin/Micronaut Gradle project `:app-shell` (`chat.gateway.*`), compiled into `services/chat/chat-gateway`. Catalog id `app-shell-service` (transitional, platform-backend). |
| `app-shell/src/main/resources/db/app-shell/migration/` | The real migrations — 73 Flyway `V###__*.sql` across packs `crm`, `customer-success`, `finance`, `platform`, `product`, `shared`, `tech`. Seeds in `../seed/`. |
| `app-shell-guards/` | Shell guard scripts + baselines: boundaries, cross-app deps, CSS ownership, route generation, subapp manifest, registry drift, app-command registry. |
| `app-style-contracts/` | Style-boundary checks (`check-app-style-contracts.mjs`), owner platform-ui. |
| `platform/app-registry/` | apps.yml, navigation.yml, permissions.yml, feature-flags.yml, authorization/elevated-access policies. Two catalog ids point here (`app-registry-platform`, `security-platform`). |
| `platform/observability/` | Tested TS ops policies (production caching/logging, full-GA observability). |
| `identity/` | TS shim: `export * from "@wa-aas/control-plane-services/identity"`. Catalog id `identity`. |
| `notifications/` | TS notification service (non-durable queue). Catalog id `notifications` (path fixed 2026-07-22). |
| `memory/` | Continuity schemas + indexes (transitional). Catalog id `app-shell-memory`. |
| `model-management/` | Own Gradle sub-build + Airtable intake (see its README, incl. the `package.json.real` note). Catalog id `app-shell-model-management` (added 2026-07-22). |
| `repo-markdown-ingestor/` | Local-only checklist ingestion (`checklists:*` scripts), platform-automation. |
| `agent-evals-local/` | Local agent-eval harness (`smoke:*` scripts). Catalog id `sandbox-agents` (experimental). |
| `scripts/` | Operator script inventory (`SCRIPT_INVENTORY.md`, `START.md`, `root-command-aliases.json`). |
| `platform-ops` | Symlink → `apps/app-shell-app/platform-ops`. Catalog id `app-shell-platform-ops`. |
| `db/` | Placeholder — its README points at the real migration root inside the Kotlin module. |
| `shell-visible-services.test.ts` | Bun integration test over the control-plane facades (fixed 2026-07-22; 4/4 pass via `bun test ./services/App-Shell/shell-visible-services.test.ts`). |

Note: the former `experience/` subdir was not a mirror — it was the real `chat.gateway.experience.*` source parked in the wrong place; it now lives at `services/experience/experience-service`, the path chat-gateway's gradle srcDir and the catalog always pointed at (moved 2026-07-22).

## Commands

| Command | Purpose |
| --- | --- |
| `bun run dev:app-shell` | Shell dev profile (root). |
| `bun run install:app-shell` | Scoped install for `apps/app-shell-app/src/app`. |
| `bun run quality:shell` | Composite: shell-boundaries + cross-app + manifest + css + routes + registry. |
| `bun run quality:app-shell-data` | Data-readiness check. |
| `cd apps/app-shell-app/src/app && bun run check-types / bun test / bun run build` | App-local verification. |

## Related Scrolls

- `.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md` — manual structure-gate contract.
- `Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md` — loading-experience doc set.
- `Shellscrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` and siblings — prior shell gap-closure lanes.
