# WA-AAS URL, App Shell, and Projects Gap Checklist - 2026-06-03

Scope: live `https://wa-aas.com`, App Shell login/onboarding/launchpad/profile/team, and the Project Management app.

## Verification Snapshot

- [x] Public URL probed from this workspace with network approval.
  - `https://wa-aas.com/`
  - `https://www.wa-aas.com/`
  - `https://wa-aas.com/launchpad`
  - `https://wa-aas.com/onboarding`
  - `https://wa-aas.com/profile`
  - `https://wa-aas.com/team`
  - `https://wa-aas.com/api/auth/login`
  - `https://wa-aas.com/projects`
- [x] Initial public URL probes returned `HTTP/2 530` with body `error code: 1033` from Cloudflare before the tunnel connector was restored.
- [x] Cloudflare's current docs classify error `1033` as a Cloudflare Tunnel error where Cloudflare cannot find a healthy `cloudflared` connector for the hostname.
- [x] Current public route probes after starting the Dockerized `cloudflared` connector:
  - `https://wa-aas.com/` -> `HTTP/2 200`
  - `https://www.wa-aas.com/` -> `HTTP/2 200`
  - `https://wa-aas.com/login` -> `HTTP/2 200`
  - `https://wa-aas.com/launchpad` -> `HTTP/2 200`
  - `https://wa-aas.com/onboarding` -> `HTTP/2 200`
  - `https://wa-aas.com/profile` -> `HTTP/2 200`
  - `https://wa-aas.com/team` -> `HTTP/2 200`
  - `https://wa-aas.com/api/auth/login` -> `HTTP/2 405` for `GET`/`HEAD`, expected for that API route.
  - `https://wa-aas.com/projects` -> `HTTP/2 200` with App Shell middleware rewrite to `http://project-management:3003/projects`.
- [x] Local runtime probes after compose rebuild:
  - App Shell `http://127.0.0.1:3000/launchpad` -> `HTTP/1.1 200 OK`
  - Backend `http://127.0.0.1:8080/backend/session/check` -> `HTTP/1.1 401 Unauthorized`, confirming the backend is reachable and enforcing auth.
- [x] Root wrapper dry-runs for the App Shell path passed after the root `dev` script stopped injecting a broad default scope:
  - `bun run build -- --scope units:shell --dry-run`
  - `bun run dev -- --profile app-shell --skip-build --skip-start --dry-run`
  - `bun run start -- --scope units:shell --dry-run`
- [x] App Shell route contract and production build include `/launchpad`, `/onboarding`, `/profile`, `/team`, and `/api/auth/login`.
- [x] `/login` is proxy/front-end owned, not an App Shell `page.tsx`; `proxy.test.ts` verifies public auth/front-end routes rewrite without session checks.
- [x] App Shell focused verification passed:
  - `bun run --cwd apps/app-shell-next/src/app check-types`
  - `bun run --cwd apps/app-shell-next/src/app build`
  - `bun run --cwd apps/app-shell-next/src/app test ./components/LaunchpadPage.onboarding.test.ts ../app-shell/onboarding/essentials.test.ts ../lib/auth/sessionAccess.test.ts ./api/auth/login/route.test.ts ./components/backend/ProfilePage.layout.test.ts ./components/backend/TeamPage.layout.test.ts`
  - `bun run --cwd apps/app-shell-next/src/app test ./proxy.test.ts`
  - Path reconciliation (2026-08-03, path-reconciliation lane): these four commands are historical evidence captured 2026-06-03 against the pre-rename path `apps/app-shell-next/src/app`, which was renamed to `apps/app-shell-app/src/app` (the app does not exist under the old name today — `ls apps/` shows only `apps/app-shell-app`). Not re-run against the current path in this pass; treat as historical proof of that date only.
- [x] Project Management app-local launch gate passed:
  - `bun run check:projects-launch-readiness` from `apps/app-shell-next`
  - Result: lint, types, production build, and 115 tests passed.
  - Path reconciliation (2026-08-03, path-reconciliation lane): `apps/app-shell-next` is the pre-rename location; the command was run from what is now `apps/app-shell-app`. Historical evidence only, not re-run here.
- [x] Project Management local route smoke on existing `127.0.0.1:3003` listener returned `200` for:
  - `/projects/`
  - `/projects/tasks`
  - `/projects/team`
  - `/projects/workload`
  - `/projects/schedule`
  - `/projects/data`
  - `/projects/manager`

## Gaps To Complete

- [x] Restore the public `wa-aas.com` Cloudflare Tunnel/origin connection.
  - Check the Cloudflare Tunnel public hostname for `wa-aas.com` and `www.wa-aas.com`.
  - Confirm at least one healthy `cloudflared` connector is connected for the tunnel.
  - Confirm the tunnel ingress rule sends `wa-aas.com` traffic to the intended App Shell/public front-end origin.
  - Re-run the public probes and require non-5xx responses.

- [x] Confirm the production domain routes to the intended App Shell/front-end stack.
  - Expected behavior after Cloudflare is fixed:
    - `/login` serves or rewrites to the public front-end login screen.
    - `/launchpad`, `/onboarding`, `/profile`, and `/team` reach App Shell and redirect unauthenticated users through login with `returnTo`.
    - `/api/auth/login` reaches the App Shell login API.
    - `/projects` reaches the Project Management app path.

- [ ] Promote the recovery connector into durable operations.
  - Current live proof uses a manually started Docker container named `wa-aas-cloudflared-20260603160935`.
  - Move the connector into compose or systemd with a restart policy, persistent config, explicit tunnel ID, log location, and credential mount that works with the container user.
  - Do not rely on `/tmp/wa-aas-cloudflared.yml` as the source of truth.

- [ ] Add a production/staging smoke command for the exact public route set.
  - Include `wa-aas.com`, `www.wa-aas.com`, `/login`, `/launchpad`, `/onboarding`, `/profile`, `/team`, `/api/auth/login`, and `/projects`.
  - Record acceptable unauthenticated statuses explicitly: `200`, `302/307` to login, or API method-specific `405`; fail `5xx` and Cloudflare `530`.

- [ ] Clean up the local Projects port ownership gap.
  - `bun run --cwd apps/project-management/src/app start` could not start a new production server because `127.0.0.1:3003` was already occupied.
  - The existing listener served Projects routes with `200`, but the owner process was not visible through sandboxed `ss`.
  - Add a clear dev-port owner/cleanup step or document when to run the dev-port clear script before production-server smoke.

- [ ] Decide whether `libraries/platform/workspace-ui/dist` declarations should be generated, committed, or avoided in App Shell type-check paths.
  - App Shell type-check initially failed because `@wa-aas/workspace-ui/WorkspaceAccountMenu` mapped to missing `dist` declarations.
  - Running the declaration build emitted the needed `WorkspaceAccountMenu.d.ts`, after which App Shell type-check passed.
  - The declaration build itself still fails on duplicate React type identities from another checkout path, so it is not a clean prerequisite yet.

- [ ] Promote the stale profile/team layout test fix.
  - Updated assertions now validate the current semantic markup instead of exact one-line JSX formatting.
  - Re-run the focused App Shell test command above before merging.

## Current Status

- Public production URL: restored through Cloudflare Tunnel to App Shell; latest route probes returned `200` for apex, www, `/login`, `/launchpad`, `/onboarding`, `/profile`, `/team`, and `/projects`.
- App Shell local compile/test/build: passing for the requested shell surfaces, and live App Shell runs on host port `3000`.
- Backend container: healthy; unauthenticated session check returns `401` rather than transport failure.
- Cloudflare connector: running as a manual Docker recovery connector; durable service promotion remains open.
- Project Management app-local launch gate: passing.
- Project Management local route smoke: passing on the existing `3003` listener.
