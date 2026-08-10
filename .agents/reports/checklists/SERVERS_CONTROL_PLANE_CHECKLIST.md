# Servers Control Plane — Execution Checklist

> Plan: `~/.claude/plans/purrfect-tumbling-zephyr.md`
> Surface: tech app → **Servers** (`/tech/servers`). Backs the WSL resource-cap tool with a UI.
> Status: **Phase 1 implemented & compile-verified.** Phase 2 (remote SSH control) not started.

## What this is

A DB-backed server registry + Kotlin/Micronaut backend + tech-app UI to inspect host specs and
control resource caps. Phase 1 surfaces this machine (local WSL): live CPU/RAM/swap and the 25%
caps (`.wslconfig` / `~/.gradle/gradle.properties` / `~/.wa-aas-resource-caps.sh`), with view + edit
+ apply. Every control action is written to an append-only audit table.

---

## Phase 1 — local specs + caps (dev-only) — DONE

- [x] **V126 migration** `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V126__create_tech_server_registry.sql`
      — `tech_servers`, `tech_server_resource_caps`, `tech_server_action_events` (append-only trigger,
      RESTRICT FKs, scope indexes).
- [x] Registry tables added to `TECH_OWNED_TABLES` (audit table excluded — it has no `updated_at`).
- [x] **Kotlin package** `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tech/servers/`
      — `ServerController`, `ServerService`, `ServerRepository` (+JDBC), `ServerActionExecutor`,
      `HostResourceReader`, `HostCapsFileEditor`, `ServerModels`.
- [x] Operator permissions `servers:view` / `servers:control` added to `OperatorAccessService`.
- [x] Host baseline anchoring (env-overridable + persisted `~/.wa-aas-host-baseline.json`) so the
      percentage is computed against the true host, not the already-capped `/proc` reading.
- [x] Dev/prod gate: local host-file writes refused when `prod` is an active env.
- [x] **Contracts** added to `apps/app-shell-next/contracts/tech/src/index.ts`.
- [x] **UI** `apps/sandbox/src/pages/tech/ServersPage.tsx` (list + specs + caps view/apply + restart notice).
- [x] Route registered in `apps/tech/src/app/App.tsx` (`/tech/servers`, Infrastructure, Server icon).
- [x] Backend `:app-shell:compileKotlin` BUILD SUCCESSFUL.
- [x] Contracts + UI biome-clean; no `apps → services` import; migration SQL valid.

### Phase 1 — remaining before merge
- [ ] **Runtime smoke test** (deferred — needs local Postgres+gateway+tech app): apply V126; `GET
      /backend/tech/servers`, `…/specs`, `…/caps`; `PUT …/caps {percent:25}` rewrites the 3 files +
      returns the `wsl --shutdown` notice; confirm one audit row; confirm `UPDATE`/`DELETE` on
      `tech_server_action_events` is rejected by the trigger.
- [ ] Confirm a dev session has `servers:view`/`servers:control` (or global admin) so the proxy calls
      pass `OperatorAccessService`. Mock/test-admin elevation is the likely path.
- [ ] **Schema-pack mirror regen is blocked**: `bun run db:schema:generate` points at a missing script
      (`services/sandbox/scripts/db/generate-schema-packs.mjs`) — pre-existing breakage (DB report S7).
      Mirrors are reference-only; feature runs off the canonical migration. Re-mirror once S7 is fixed.

---

## Phase 2 — remote control (NOT STARTED)

- [ ] Implement `ServerActionExecutor` SSH verbs `RESTART_BACKEND` / `RESTART_FRONTEND` /
      `TRIGGER_DEPLOY` against the `linode-prod` registry row (host from `WA_AAS_DEPLOY_REMOTE_HOST`).
      **Fixed command templates only**, `ProcessBuilder` argument arrays (never `bash -c`), host from
      the registry row (never the request body).
- [ ] Wire `POST /backend/tech/servers/{id}/actions` end-to-end and the UI action buttons.
- [ ] Audit-history tab in `ServersPage` (`GET /{id}/audit` already implemented backend-side).
- [ ] Seed/confirm the `linode-prod` registry row appears when `WA_AAS_DEPLOY_REMOTE_HOST` is set.

**Riskiest:** SSH execution (remote blast radius) and `.wslconfig` rewrite (atomic move +
preserve-unknown-keys already in place). Review these hardest.
