# Docker Services

This is the current Compose inventory for WA-AAS local Docker runtime.

## `app-shell`

- Purpose: runs the app shell and routed frontend apps in a workspace-mounted dev container.
- Build source: [launch/Dockerfile.dev](../../launch/Dockerfile.dev)
- Compose service: [launch/compose.yaml](../../launch/compose.yaml)
- Startup command: `bun install && bun run dev:frontend`
- Exposed local ports:
  - `3000` app shell
  - `3001` through `3005` routed frontend surfaces
  - `3069` additional frontend/dev surface
  - `8081` extra local service exposure
- Key runtime env:
  - `APP_SHELL_BIND_HOST=0.0.0.0`
  - `HOST=0.0.0.0`
  - `NEXT_PUBLIC_BACKEND_ORIGIN=http://host.docker.internal:8080`
  - `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080`
  - `INTERNAL_API_BASE_URL=http://host.docker.internal:8080`
- Mounted volumes:
  - repo root at `/workspace`
  - named volume for `/workspace/node_modules`
  - named Bun cache at `/cache/bun`
  - named Next cache at `/workspace/apps/app-shell-app/.next`

## `postgres` (warm / canonical app DB)

- Purpose: the canonical warm app Postgres the backend uses (`DB_HOST=postgres`,
  database `wa_aas`). Holds the merged canonical DB — real CRM data plus
  chat-gateway's `project_management` workflow schema (reconciled 2026-06-11).
- Image: `postgres:16`
- Container name: `wa-aas-postgres`
- Profile: `platform`
- Default host port: `5432` (`DB_PORT`)
- Health check: `pg_isready`
- Configurable env:
  - `DB_NAME` (default `wa_aas`)
  - `DB_USER` (default `postgres`)
  - `DB_PASSWORD` (default `postgres`)
  - `DB_PORT` (default `5432`)
- Persistent storage: `wa-aas_wa_aas_postgres_data`
  (bound via explicit `name:` in compose — do NOT rename the volume key or a
  fresh `up` mounts an empty DB).

## `cold-postgres`

- Purpose: local Postgres for cold-data workflows and backup/migration helpers.
- Image: `postgres:16`
- Container name: `wa-aas-cold-postgres`
- Default host port: `5435`
- Health check: `pg_isready`
- Configurable env:
  - `COLD_DATA_DB_NAME`
  - `COLD_DATA_DB_USER`
  - `COLD_DATA_DB_PASSWORD`
  - `COLD_DATA_PORT`
- Persistent storage: `wa-aas_wa_aas_cold_postgres_data`

## `hot-redis`

- Purpose: local Redis for runtime cache/hot-state workflows.
- Image: `redis:7-alpine`
- Container name: `wa-aas-hot-redis`
- Default host port: `6379`
- Health check: `redis-cli ping`
- Configurable env:
  - `HOT_DATA_PORT`
- Persistent storage: `wa-aas_wa_aas_hot_redis_data`

## `redpanda`

- Purpose: local event streaming and Kafka-compatible development surface.
- Image: `docker.redpanda.com/redpandadata/redpanda:v24.3.5`
- Container name: `wa-aas-redpanda`
- Listeners: internal `redpanda:29092` (backend uses this) / external `localhost:9092` (host tools).
- Default host ports:
  - `9092` Kafka (external listener)
  - `8082` PandaProxy
  - `9644` admin
- Configurable env:
  - `REDPANDA_PORT`
  - `REDPANDA_PANDAPROXY_PORT`
  - `REDPANDA_ADMIN_PORT`
- Persistent storage: `wa-aas_wa_aas_redpanda_data`

## Service relationships

- `app-shell` talks back to host services through `host.docker.internal`.
- Backend services are not fully defined in the top-level Compose stack; `bun run dev:backend` remains the repo entrypoint for backend dependencies plus chat backend startup.
- Stateful services can be started independently with `cold:up` and `hot:up` when full frontend Docker runtime is not needed.
- The `platform` profile starts the warm `postgres`, `cold-postgres`, `hot-redis`, `redpanda`, and `minio` services together (`docker compose -f launch/compose.yaml --profile platform up -d`).
- Residual drift: a `minio` service (object store, ports `9000`/`9001`, volume `wa-aas_wa_aas_minio_data`) also exists in the platform profile and is not yet itemized above.
