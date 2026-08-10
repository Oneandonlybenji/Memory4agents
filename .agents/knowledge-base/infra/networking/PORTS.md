# Ports And Exposure

This page captures the current local port exposure defined in Docker Compose and related runtime conventions.

## Local frontend and app-shell ports

| Host port | Target | Notes |
| --- | --- | --- |
| `3000` | app shell | Primary local shell surface |
| `3001` | routed frontend surface | Sub-app/dev surface |
| `3002` | routed frontend surface | Used by some local tunnel examples |
| `3003` | routed frontend surface | Sub-app/dev surface |
| `3004` | routed frontend surface | Sub-app/dev surface |
| `3005` | routed frontend surface | Sub-app/dev surface |
| `3069` | extra frontend/dev surface | Additional local app exposure |
| `8081` | extra frontend/service surface | Additional local app exposure |

## Local stateful service ports

| Host port | Service | Notes |
| --- | --- | --- |
| `5435` | cold Postgres | Override with `COLD_DATA_PORT` |
| `6379` | hot Redis | Override with `HOT_DATA_PORT` |
| `9092` | Redpanda Kafka | Override with `REDPANDA_PORT` |
| `8082` | Redpanda PandaProxy | Override with `REDPANDA_PANDAPROXY_PORT` |
| `9644` | Redpanda admin | Override with `REDPANDA_ADMIN_PORT` |

## Internal target ports in remote ingress

| Target port | Service | Source |
| --- | --- | --- |
| `3000` | app shell frontend | Caddy reverse proxy target |
| `8080` | backend/API/events/ws | Caddy reverse proxy target |

## Docker networking behavior

- The app-shell container uses `host.docker.internal` to reach backend services running on the host.
- `NEXT_PUBLIC_BACKEND_ORIGIN` and `INTERNAL_API_BASE_URL` point to `http://host.docker.internal:8080` in the Docker-based local setup.
- `NEXT_PUBLIC_API_BASE_URL` points to `http://localhost:8080` for browser-facing local access.
