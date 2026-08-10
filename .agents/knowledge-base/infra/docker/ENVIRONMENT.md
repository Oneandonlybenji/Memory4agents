# Docker Environment

This page captures the current Docker-facing runtime contract for local development.

## Host ports

| Service | Default host port(s) | Notes |
| --- | --- | --- |
| `app-shell` | `3000`, `3001`, `3002`, `3003`, `3004`, `3005`, `3069`, `8081` | Frontend shell and routed app surfaces |
| `cold-postgres` | `5435` | Override with `COLD_DATA_PORT` |
| `hot-redis` | `6379` | Override with `HOT_DATA_PORT` |
| `redpanda` | `9092`, `8082`, `9644` | Kafka, PandaProxy, admin |

## Named volumes

| Volume | Mount target | Purpose |
| --- | --- | --- |
| `wa_aas_node_modules` | `/workspace/node_modules` | Keep installed modules out of the bind mount |
| `wa_aas_bun_cache` | `/cache/bun` | Preserve Bun install cache |
| `wa_aas_next_cache` | `/workspace/apps/app-shell-app/.next` | Preserve Next build/dev cache |
| `wa_aas_cold_postgres_data` | Postgres data dir | Persist local cold-data DB |
| `wa_aas_hot_redis_data` | Redis data dir | Persist Redis state |
| `wa_aas_redpanda_data` | Redpanda data dir | Persist event-stream data |

## Core environment variables

### `app-shell`

- `APP_SHELL_BIND_HOST=0.0.0.0`
- `HOST=0.0.0.0`
- `NEXT_PUBLIC_BACKEND_ORIGIN=http://host.docker.internal:8080`
- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080`
- `INTERNAL_API_BASE_URL=http://host.docker.internal:8080`

### `cold-postgres`

- `COLD_DATA_DB_NAME` default `wa_aas_cold`
- `COLD_DATA_DB_USER` default `cold`
- `COLD_DATA_DB_PASSWORD` default `cold_dev_password`
- `COLD_DATA_PORT` default `5435`

### `hot-redis`

- `HOT_DATA_PORT` default `6379`

### `redpanda`

- `REDPANDA_PORT` default `9092`
- `REDPANDA_PANDAPROXY_PORT` default `8082`
- `REDPANDA_ADMIN_PORT` default `9644`

## Container names

- `wa-aas-cold-postgres`
- `wa-aas-hot-redis`
- `wa-aas-shell-redpanda`

The `app-shell` service currently relies on the Compose service name rather than an explicit `container_name`.
