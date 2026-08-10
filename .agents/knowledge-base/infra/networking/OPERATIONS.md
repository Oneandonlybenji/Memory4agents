# Networking Operations

Use these checks when validating or troubleshooting the current network path.

## Local checks

- Open `http://localhost:3000` for the app shell.
- Run:

```bash
bun scripts/dev/check-local-runtime.mjs
```

- Run route smoke:

```bash
bun run quality:routes:smoke
```

- If Docker is involved, confirm anything expected at `host.docker.internal:8080` is actually running on the host.

## Remote checks

- Confirm deploy config hostnames are set correctly.
- Verify remote services:

```bash
ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-frontend --no-pager'
ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-backend --no-pager'
```

- Verify public routes:
  - `https://<PUBLIC_APP_HOST>/`
  - `https://<PUBLIC_APP_HOST>/chat`
  - `https://<PUBLIC_APP_HOST>/crm`

## Troubleshooting hints

- If the shell loads but authenticated data fails, inspect backend reachability on the API/backend host contract.
- If local Docker frontend cannot reach backend APIs, compare `localhost:8080` versus `host.docker.internal:8080` expectations.
- If remote customer-facing traffic fails but the origin is up, inspect the Cloudflare-to-Caddy edge path and the host split between shell and backend traffic.
