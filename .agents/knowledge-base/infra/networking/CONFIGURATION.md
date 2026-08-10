# Network Configuration

This page captures the current URL and hostname configuration contract.

## Core runtime URL variables

These appear across environment examples and local Docker runtime:

| Variable | Local example | Remote-style example |
| --- | --- | --- |
| `NEXT_PUBLIC_BACKEND_ORIGIN` | `http://127.0.0.1:8080` | `https://api.<env>.example.com` or `https://api.example.com` |
| `NEXT_PUBLIC_API_BASE_URL` | `http://127.0.0.1:8080` | `https://api.<env>.example.com` or `https://api.example.com` |
| `INTERNAL_API_BASE_URL` | `http://127.0.0.1:8080` | `https://api.<env>.example.com` or `https://api.example.com` |

## Environment posture

- `env/local/.env.example`: local host-based backend URLs
- `env/dev/.env.example`: `api.dev.example.com`
- `env/preview/.env.example`: `api.preview.example.com`
- `env/staging/.env.example`: `api.staging.example.com`
- `env/production/.env.example`: `api.example.com`

## Deploy hostname contract

The remote deploy contract also defines:

- `PUBLIC_APP_HOST`
- `API_HOST`
- `EVENTS_HOST`
- `WS_HOST`
- `ADMIN_HOST`
- `PUBLIC_APP_ORIGIN`

## Proxy mode notes

- Local env examples use `WA_AAS_BACKEND_PROXY_MODE=local`.
- Remote-style env examples use `WA_AAS_BACKEND_PROXY_MODE=remote`.
- Local Docker runtime mixes `localhost` for browser-facing API access and `host.docker.internal` for container-to-host backend access.

## Consistency rules

- `NEXT_PUBLIC_BACKEND_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, and `INTERNAL_API_BASE_URL` should move together unless there is an intentional split.
- Hostname changes should be reflected in deploy config, env examples, and ingress templates together.
