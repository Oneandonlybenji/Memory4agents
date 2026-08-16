# App Shell + Chat + CRM Test Release Runbook

Goal: get `/` (app shell), `/chat`, and `/crm` available to external testers.

## 1) Local/QA run (fastest path for validation)

Use this for immediate smoke testing and shareable QA URLs.

1. Install dependencies once:
   - `bun install`

2. Build frontends you want to serve:
   - `bun run build:frontend:ci`

3. Start backend dependencies (Postgres/Redis/RedPanda):
   - `bun run dev:backend`

4. Start frontend apps:
   - Full local dev with HMR:
     - `bun run dev:frontend`
   - Or CI-style start against built `dist` artifacts:
     - `bun run start:frontend:ci`

5. Access test URLs (from local host):
   - App shell: `http://localhost:3000`
   - Chat route: `http://localhost:3000/chat`
   - CRM route: `http://localhost:3000/crm`

6. Sanity checks:
   - `bun scripts/dev/check-local-runtime.mjs`
   - `bun run quality:routes:smoke`
   - `bun run dev:smoke`

Single-command QA helper:
- `bun run qa:frontend`
  - Builds frontends, starts the frontend stack from CI artifacts, then runs shell route smoke + local runtime checks.
  - Optional flags:
    - `--skip-build` to skip rebuilding artifacts.
    - `--skip-backend-check` to skip runtime diagnostics.
    - `--host <hostname>` to target a custom host name (default `localhost`).

End-to-end QA (backend included):
- `bun run qa:frontend:full`
  - Builds and starts backend dependencies + backend service in background, starts frontend stack, waits for full runtime readiness, then runs the same smoke checks.

## 2) Production-style deployment (VPS path already in-repo)

This is the supported deployment path in this repo.

1. Create config from example:
   - `cp services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh services/App-Shell/platform-ops/scripts/deploy/deploy.local.sh`
   - Fill `REMOTE_HOST`, `PUBLIC_APP_HOST`, and related host variables.
   - Infra inventory and edge docs are indexed in `infra/README.md`.

2. Provision the host (first time only):
   - `bun run preflight:linode --provision`
   - `bun run deploy:linode --provision --local-jar`

3. Deploy the manifest app set + backend + required packages:
   - `bun run deploy:linode --local-jar`

4. Keep launch exposure aligned with release posture:
   - Core customer-facing routes: `/`, `/chat`, `/crm`, `/finance`, `/projects`, and the production-backed Creative routes.
   - Internal-gated routes: `/sandbox`, `/tech`.
   - Deployable but not primary-nav by default until hardened: `/product`, `/success`, `/legal`.

5. Confirm services are up and routes serve:
   - `ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-frontend --no-pager'`
   - `ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-backend --no-pager'`

6. Test external URLs (HTTPS expected in this topology):
   - `https://<PUBLIC_APP_HOST>/`
   - `https://<PUBLIC_APP_HOST>/chat`
   - `https://<PUBLIC_APP_HOST>/crm`

## 3) Runtime behavior notes for testing

- Route proxying is done by app shell at `/chat` and `/crm`, so public traffic only needs shell port exposure.
- `/backend` traffic is proxied by the shell; your API host must match shell/backend connectivity.
- `crm` is currently marked `maturity: mock` in manifest, so some data surfaces can behave as mock-backed.
- Authentication is session-gated; testers should have valid accounts and session cookies.

## 4) If only app shell/chat/crm are failing

Run:
- `bun run quality:shell`
- `bun scripts/dev/check-local-runtime.mjs`
- `bun run quality:routes:smoke -- --host localhost`
