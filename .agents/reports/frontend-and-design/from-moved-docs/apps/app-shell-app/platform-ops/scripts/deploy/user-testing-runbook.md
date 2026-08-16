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

## 2) Production deployment (DigitalOcean authority)

The former `preflight:linode` / `deploy:linode` commands are retained only for
legacy-provider recovery. They are not the LeadCaravan production path.

1. Follow `launch/digitalocean/RUNBOOK.md` and `OPERATIONS.md`.
2. Obtain the immutable 11-image digest artifact for the reviewed revision.
3. On the Droplet, from the matching checkout, run:

   ```bash
   services/App-Shell/platform-ops/scripts/deploy/digitalocean-deploy.sh \
     --revision <full-40-character-git-sha>
   ```

   The entrypoint validates the protected backend and image environment,
   preserves the current rollback digest file, renders/pulls/starts Compose, and
   requires both the release and population audits to pass.

4. Do not publish a routed app until its manifest maturity is `live` and its
   module-catalog status is `promoted`. The generated production-readiness
   artifact is authoritative; operators must not override it.

5. Require container digest/health, private backend, public route, authentication,
   authorization, and per-app data verification before tester sign-off.

6. Test `https://leadcaravan.com/` for public routes and
   `https://app.leadcaravan.com/` for App Shell, routed apps, and `/backend/*`.

## 3) Runtime behavior notes for testing

- Route proxying is done by app shell at `/chat` and `/crm`, so public traffic only needs shell port exposure.
- `/backend` traffic is proxied by the shell; your API host must match shell/backend connectivity.
- CRM is manifest-`live` and catalog-`promoted`; mock or transitional apps remain
  blocked by the production-readiness gate until their owners promote them.
- Authentication is session-gated; testers should have valid accounts and session cookies.

## 4) If only app shell/chat/crm are failing

Run:
- `bun run quality:shell`
- `bun scripts/dev/check-local-runtime.mjs`
- `bun run quality:routes:smoke -- --host localhost`
