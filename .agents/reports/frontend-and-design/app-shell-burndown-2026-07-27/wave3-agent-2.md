# Wave 3 / implementer 2 — runtime proof unblock

## Current runtime topology

### The premise in the brief is FALSY — corrected

The brief states the containers serve "a different checkout". They do not. All four
bind-mount paths are **the same directory**, registered by Docker Desktop under different
content-addressed mount hashes:

```
$ stat -c '%d:%i  %n' <each>/package.json
103:40532396646653265  .../44ea73db.../27e223f6.../package.json   <- this working tree
103:40532396646653265  .../f03bf72e.../package.json               <- wa-aas-app-shell, wa-aas-crm
103:40532396646653265  .../f7cc69fd.../package.json               <- wa-aas-backend, wa-aas-chat
103:40532396646653265  .../61c89deb.../package.json               <- wa-aas-project-management
```

Same device (103), same inode. Confirmed further:

```
$ git -C <each> rev-parse --short=12 HEAD   -> cf39c63d9f45   (all four)
$ git -C <each> rev-parse --abbrev-ref HEAD -> pm-final-burndown-2026-07-27 (all four)
$ git -C <each> diff HEAD --stat -- apps/app-shell-app/src/app | tail -1
  -> 72 files changed, 6130 insertions(+), 2611 deletions(-)   (identical)
```

The source under the containers **is** this working tree, uncommitted changes included.

### The real staleness: pre-built `.next` in named volumes, not source

`wa-aas-app-shell` runs a **production** server, not dev:

```
cmd:   sh -lc "cd /workspace/apps/app-shell-app/src/app && bun --no-install run start"
mount: /mnt/wsl/.../f03bf72e...            -> /workspace                       (the shared repo)
mount: volume wa-aas_app_shell_next        -> /workspace/apps/app-shell-app/.next   <-- shadows host .next
compose project=wa-aas service=app-shell, file .../f03bf72e.../launch/compose.yaml
```

The `.next` the container serves comes from a **named docker volume**, not from the repo:

```
$ docker exec wa-aas-app-shell cat .../.next/BUILD_ID       -> tSj8_xSZP4Bf811Mbyxfo
$ docker exec wa-aas-app-shell ls -la --full-time .../.next/BUILD_ID
  -> 2026-07-26 10:52:07 UTC
$ docker inspect wa-aas-app-shell --format '{{.State.StartedAt}}' -> 2026-07-26T10:57:33Z
```

Source files newer than that build, under the shell app alone: **26**, including runtime-critical
ones — `src/app/proxy.ts`, `src/app/route-contract.ts`, `src/lib/http/requestOrigin.ts`,
`src/app/onboarding/page.tsx`, `src/app/components/backend/ProfilePage.tsx`,
`src/app/sandbox/api/resend/[...path]/route.ts`, `src/app-shell/onboarding/essentials.ts`.

**So: a `start`-mode container cannot reflect any source change made after 2026-07-26 10:52 UTC,
and its build age is not knowable over HTTP.** That is the false-green mechanism — build staleness,
not checkout divergence.

### Port map (all `127.0.0.1`-bound, all pre-existing, none touched)

| Port | Container | Mode | Serves |
| --- | --- | --- | --- |
| 3000 | `wa-aas-app-shell` | `start` (prod) | build of 2026-07-26 10:52Z |
| 3001 | `wa-aas-chat` | `start` (prod) | pre-built |
| 3002 | `wa-aas-crm` | `start` (prod) | pre-built |
| 3003 | `wa-aas-project-management` | `start` (prod) | pre-built |
| 3004–3010 | finance/creative/product/customer-success/legal/tech/game | mixed | pre-built |
| 8080 | `wa-aas-backend` | `start:ci` | chat-gateway |

**All three `v01WebServers` URLs in the Playwright config (3000, 3001, 3003) are occupied by
pre-built prod containers.** With `reuseExistingServer = !CI`, a local run attached to all three.

Live probes (verbatim, this session):

```
http://127.0.0.1:3000/                                         -> 502
http://127.0.0.1:3000/launchpad                                -> 307  (-> /login?returnTo=%2Flaunchpad&proxyAlert=no_session)
http://127.0.0.1:3000/api/app-route-state?pathname=/launchpad  -> 200  {"routeState":"live","degraded":false,...}
http://127.0.0.1:3001/chat                                     -> 200
http://127.0.0.1:3003/projects                                 -> 200
http://127.0.0.1:8080/backend/session/check                    -> 401
```

Note `/` is **502**, not the 404 in the brief — the shell's own proxy is failing at root on the
pre-built build. `/launchpad` 307 and `:8080` 401 are correct unauthenticated behaviour, not faults.

Also on the host, outside docker: a long-lived `next dev` for **finance** (pid 2740506, up 1d12h,
`--port 3004`). Not a container; do not kill.

## Runbook

Free ports verified from a single `ss -ltn` snapshot (nothing listening on 3300–3304 or 4300–4302).

### A. Start a shell dev server from this tree, alongside everything already running

```bash
cd /mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/27e223f671be3872740bcaa68ba7a70fac8c1c96fd1adeffab578ca63961a386

setsid nohup env \
  APP_SHELL_PORT=3300 \
  APP_SHELL_INTERNAL_NEXT_PORT=4300 \
  APP_SHELL_BIND_HOST=127.0.0.1 \
  bun run --cwd apps/app-shell-app/src/app dev:raw \
  > /tmp/shell-3300.log 2>&1 < /dev/null &
```

Why this works: `apps/app-shell-app/src/app/dev.mjs:65` reads
`env.APP_SHELL_PORT ?? PORTS.shell`, and `process.env` is spread **after** `getShellEnv("dev")`
(dev.mjs:56-63), so the override wins. `APP_SHELL_INTERNAL_NEXT_PORT` (dev.mjs:66-68, default 4000)
moves the Next process behind the proxy. Nothing binds 3000/4000, so no contention.

Startup: `✓ Ready in 55s`. **First request per route then triggers a webpack compile that is
extremely slow on this host** — >15 min observed and still running for
`/api/app-route-state`, I/O-bound on the 9p `/mnt/wsl/docker-desktop-bind-mounts` mount
(13.5% CPU, 1:18 CPU-time over 9:40 wall). Budget 20–40 min for first-route warm-up; subsequent
routes are faster. Warm it before handing to a prover:

```bash
for p in "/api/app-route-state?pathname=/launchpad" /login /launchpad; do
  timeout 1800 curl -s -o /dev/null -w "$p -> %{http_code} in %{time_total}s\n" "http://127.0.0.1:3300$p"
done
```

`use --webpack` is forced by `dev.mjs:70-77`. If turbopack is acceptable, dropping `--webpack`
there would cut warm-up by an order of magnitude — **not changed here**, it is a product-runtime
decision outside my lane and would alter every developer's dev server.

### B. Subapps (only if the row under test crosses into /chat or /projects)

The shell dev proxy forwards subapp base paths to `app.port` — i.e. straight back to the **stale
containers on 3001/3003** (`dev.mjs:100-118`). Override per subapp with `<ID>_ORIGIN`
(`dev.mjs:91-98` derives the key from app id / package name / title):

```bash
setsid nohup bun run --cwd apps/chat-app/src/app dev -- -p 3301 > /tmp/chat-3301.log 2>&1 < /dev/null &
setsid nohup bun run --cwd apps/project-management-app/src/app dev -- -p 3303 > /tmp/projects-3303.log 2>&1 < /dev/null &
# then restart the shell (step A) with:
#   CHAT_ORIGIN=http://127.0.0.1:3301 PROJECTS_ORIGIN=http://127.0.0.1:3303
```

`-p` is honoured by `scripts/dev/run-next-subapp.mjs:74-95,782,801`.

### C. Run the e2e suite against it

Two shapes, both now guarded. **They are mutually exclusive — do not run shape 2 after step A.**

```bash
# SHAPE 1 (recommended on this host) — follows step A, reuses the warm compile.
WA_AAS_E2E_BASE_URL=http://127.0.0.1:3300 bun run test:e2e:app-shell
```

```bash
# SHAPE 2 — Playwright owns its servers. Requires step A NOT to have run, or use different ports.
# Ports below are distinct from step A's 3300/4300 on purpose.
WA_AAS_E2E_REUSE_SERVER=0 \
WA_AAS_E2E_SHELL_PORT=3301 WA_AAS_E2E_CHAT_PORT=3302 WA_AAS_E2E_PROJECTS_PORT=3304 \
  bun run test:e2e:app-shell
```

Two hazards with shape 2 on this host:

- **Port collision.** Step A already binds 3300 (proxy) and 4300 (Next). Shape 2 with
  `WA_AAS_E2E_SHELL_PORT=3300` would fail to bind. Hence 3301 above (its internal Next port is
  derived as `SHELL_PORT + 1000` = 4301, also free).
- **Cache clobber.** On a non-default port the shell command is `bun run --cwd … dev` (not
  `dev:raw`), which runs `resetRuntimeCaches` + stale-lock pruning against the **same host
  `apps/app-shell-app/.next`** that a step-A server is using. Running both concurrently corrupts
  the step-A server's cache. Pick one shape.
- **Timeout.** `webServerTimeout` is 5 min; cold compile here far exceeds that (see step A).
  Shape 2 will time out on a cold cache. Shape 1 with a pre-warmed server is the realistic path.

### D. What must NOT be done

Do not `docker restart wa-aas-app-shell`, `docker compose up --build`, or anything with
`--remove-orphans`. See "Requires user authorization".

## Checkout discriminator

Because the source directory is literally shared, **a git SHA is not a discriminator** — every
server reports the same commit. The discriminator must be the **served build artifact**.

A Next production server exposes its build's immutable assets at `/_next/static/<BUILD_ID>/`.
Asking any server for the *known stale* build id identifies it positively and promptly:

```bash
curl -s -o /dev/null -w '%{http_code}\n' \
  http://127.0.0.1:<port>/_next/static/tSj8_xSZP4Bf811Mbyxfo/_ssgManifest.js
```

- **200** → you are on the stale `wa-aas-app-shell` container (build of 2026-07-26 10:52:07Z).
  Any row closed on this evidence is fiction.
- **404** → not that artifact. A dev server or a rebuilt container does not have that build id.

Measured, verbatim:

```
:3000 /_next/static/tSj8_xSZP4Bf811Mbyxfo/_ssgManifest.js    -> 200
:3000 /_next/static/tSj8_xSZP4Bf811Mbyxfo/_buildManifest.js  -> 200
:3000 /_next/static/development/_devMiddlewareManifest.json  -> 404   (confirms: not a dev server)
:3000 /_next/webpack-hmr                                     -> 404
$ docker exec wa-aas-app-shell cat .../.next/BUILD_ID         -> tSj8_xSZP4Bf811Mbyxfo
$ docker exec wa-aas-app-shell ls .../.next/static            -> chunks  css  tSj8_xSZP4Bf811Mbyxfo
```

This is a **negative** check: it proves "not this known-stale build", not "fresh in general". It is
the right shape for a guard because it can never falsely accuse a good server. As further stale
artifacts are found, add their ids via `WA_AAS_E2E_FORBIDDEN_BUILD_IDS`.

**Rejected discriminator — do not use.** My first implementation classified dev-vs-prod by the
status of `GET /_next/webpack-hmr` (prod 404 = stale; non-404 = dev). Measurement killed it: a Next
dev server does not answer that path with a status at all — the GET **hangs** (long-lived HMR
channel). Verified against two separate `next dev --webpack` processes (:3300 and the host's warm
finance dev on :3004): both timed out at 25s with no status. A timeout is indistinguishable from a
dead server, so that classifier would have thrown on healthy dev servers. Replaced before shipping.

Freshness delta a prover can recompute at any time:

```bash
find apps/app-shell-app/src -newermt '2026-07-26 10:52:07' -type f \
  -not -path '*/node_modules/*' -not -path '*/.next/*' | wc -l    # was 26
```

I deliberately did **not** add a marker route: `apps/**` is `frontend-builder`'s lane, and a
runtime-derived discriminator needs no product edit.

## Playwright false-green fix

Five files, all in my lane (`scripts/`, `launch/`, `.agents/`). No product code touched.

1. **`scripts/testing/e2e-runtime.ts`** — added `resolveE2EPort(surface, fallback)` reading
   `WA_AAS_E2E_{SHELL,CHAT,PROJECTS,CRM}_PORT` (validated, defaults 3000/3001/3003), and
   `resolveReuseExistingServer()` (`WA_AAS_E2E_REUSE_SERVER=0|1`, default unchanged at `!CI`).

2. **`scripts/testing/e2e-server-guard.ts`** (new) — Playwright `globalSetup`. Probes
   `<baseURL>/_next/static/<forbidden-build-id>/_ssgManifest.js`, prints
   `[e2e-server-guard] baseURL=… externalTarget=… forbiddenBuildIdMatches=…` as attachable
   evidence, and **throws** on a 200. The error text names the three ways out. A probe
   timeout/refusal is treated as "no signal", never as staleness.
   This closes **both** silent paths — `reuseExistingServer` attach *and* the
   `WA_AAS_E2E_BASE_URL` path, where `shouldStartE2EWebServer()` returns false and Playwright
   previously performed no ownership check whatsoever. Escape hatches are explicit and loud:
   `WA_AAS_E2E_ALLOW_PREBUILT=1` (intentional artifact test) and
   `WA_AAS_E2E_SKIP_SERVER_GUARD=1` (prints "results are not proof of the working tree").

3. **`scripts/testing/playwright.app-shell.config.ts`** — ports now come from `resolveE2EPort`;
   `reuseExistingServer` from `resolveReuseExistingServer()`; `globalSetup: "./e2e-server-guard.ts"`
   wired. Each `webServer` command keeps its **original turbo invocation verbatim when the port is
   the default**, and only bypasses turbo when a port override is supplied (turbo does not forward
   `-p` to the Next subapp runner). CI behaviour with no env set is byte-for-byte unchanged except
   for the added guard.

4. **`launch/turbo.json`** — added `APP_SHELL_PORT`, `APP_SHELL_INTERNAL_NEXT_PORT`,
   `APP_SHELL_BIND_HOST`, `WA_AAS_E2E_*` to `globalPassThroughEnv`. Without this, turbo's strict env
   filtering would silently drop a port override and the run would land back on :3000 — i.e. the fix
   itself would have become a new false-green vector.

5. **`.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`** — added a 🟢 LIVE entry for the
   E2E runtime-provenance guard (scope: app-shell config only; the other 17 Playwright configs are
   unguarded), recording the verified behaviours, both escape hatches, and the rebuild-disarms-it
   maintenance note. Required by the same-change guardrail-flag rule.

Not changed and deliberately so: `reuseExistingServer`'s default. Flipping it to `false` outright
would break every developer who intentionally keeps a dev server up. The guard makes the unsafe case
fail loudly instead, which is the same protection without the collateral.

## Requires user authorization

Nothing was stopped, killed, removed, pruned or restarted. Two items need a human decision:

1. **Refreshing what :3000 serves.** The only way to make the canonical `:3000` reflect the working
   tree is to rebuild and restart the container:
   ```bash
   docker compose -f launch/compose.yaml --profile shell up -d --build app-shell
   ```
   Cost if run: `wa-aas-app-shell` goes down for the rebuild (a cold shell build is minutes), any
   in-flight session on :3000 drops, and the `wa-aas_app_shell_next` volume is overwritten — the
   2026-07-26 build is gone and not reproducible without a rebuild. **Never add `--remove-orphans`**:
   `wa-aas-yoursolarinfo` (:3011) and the other hand-run site containers are not in any compose file
   and would be destroyed. Human-gated; not run.

   **A rebuild disarms the guard.** It mints a new BUILD_ID, so `tSj8_xSZP4Bf811Mbyxfo` stops
   matching and the guard silently passes — and the discriminator command in this doc goes stale.
   Immediately after any rebuild, re-capture and extend the list:
   ```bash
   docker exec wa-aas-app-shell cat /workspace/apps/app-shell-app/.next/BUILD_ID
   # append to DEFAULT_FORBIDDEN_BUILD_IDS in scripts/testing/e2e-server-guard.ts,
   # or export WA_AAS_E2E_FORBIDDEN_BUILD_IDS=<old>,<new>
   ```

2. **The other pre-built surfaces.** 3001/3002/3003–3010 have the same staleness property. Proving
   rows on those surfaces needs either the step-B dev servers or the same per-service rebuild
   decision. Human-gated; not run.

## Verified

Everything below ran read-only or created only new/scratch state. No container, volume or network
was stopped, removed or restarted.

```
$ docker ps --format ... ; docker inspect <4 containers> --format '{{.Mounts}} {{.Config.Cmd}} {{.Config.Labels}}'
  (read-only; output quoted above)

$ stat -c '%d:%i  %n' <4 mount paths>/package.json
  103:40532396646653265  (identical across all four)

$ git -C <4 paths> rev-parse --short=12 HEAD        -> cf39c63d9f45 (all)
$ git -C <4 paths> rev-parse --abbrev-ref HEAD      -> pm-final-burndown-2026-07-27 (all)
$ git -C <2 paths> diff HEAD --stat -- apps/app-shell-app/src/app | tail -1
  -> 72 files changed, 6130 insertions(+), 2611 deletions(-)  (identical)

$ docker exec wa-aas-app-shell cat .../.next/BUILD_ID    -> tSj8_xSZP4Bf811Mbyxfo
$ docker exec wa-aas-app-shell ls -la --full-time .../.next/BUILD_ID -> 2026-07-26 10:52:07 +0000

$ find apps/app-shell-app/src -newermt '2026-07-26 10:52:07' -type f \
    -not -path '*/node_modules/*' -not -path '*/.next/*' | wc -l   -> 26

$ curl -s -o /dev/null -w '%{http_code}' <6 endpoints>
  3000/ -> 502 | 3000/launchpad -> 307 | 3000/api/app-route-state -> 200
  3001/chat -> 200 | 3003/projects -> 200 | 8080/backend/session/check -> 401

$ curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/_next/webpack-hmr  -> 404

$ setsid nohup env APP_SHELL_PORT=3300 APP_SHELL_INTERNAL_NEXT_PORT=4300 APP_SHELL_BIND_HOST=127.0.0.1 \
    bun run --cwd apps/app-shell-app/src/app dev:raw &
  App Shell dev proxy listening on http://127.0.0.1:3300
  App Shell Next dev server is running behind the proxy on port 4300.
  ▲ Next.js 16.2.4 (webpack)
  - Local:         http://127.0.0.1:4300
  ✓ Ready in 55s

$ ss -ltn | grep -E ':(3300|4300) '
  LISTEN 3 511 127.0.0.1:4300 0.0.0.0:*
  LISTEN 0 511 127.0.0.1:3300 0.0.0.0:*
```

Discriminator measurements (verbatim):

```
$ curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/_next/webpack-hmr                            -> 404
$ curl ... :3000/_next/static/tSj8_xSZP4Bf811Mbyxfo/_ssgManifest.js                                          -> 200
$ curl ... :3000/_next/static/tSj8_xSZP4Bf811Mbyxfo/_buildManifest.js                                        -> 200
$ curl ... :3000/_next/static/development/_devMiddlewareManifest.json                                        -> 404
$ docker exec wa-aas-app-shell ls /workspace/apps/app-shell-app/.next/static
  chunks  css  tSj8_xSZP4Bf811Mbyxfo
$ ls apps/app-shell-app/.next/static      (host)
  chunks  css  ukgsnREqCndWqXpEWwxOv      <- different id; host tree is NOT what :3000 serves
```

### Guard executed end-to-end — all three cases (verbatim)

```
$ WA_AAS_E2E_BASE_URL=http://127.0.0.1:3000 playwright test -c scripts/testing/playwright.app-shell.config.ts --grep "zzz-no-such-test-zzz"
[e2e-server-guard] baseURL=http://127.0.0.1:3000 externalTarget=true forbiddenBuildIdMatches=tSj8_xSZP4Bf811Mbyxfo
Error: [e2e-server-guard] Refusing to run: http://127.0.0.1:3000 is serving known-stale build id tSj8_xSZP4Bf811Mbyxfo.
  ... at globalSetup (.../scripts/testing/e2e-server-guard.ts:114:9)
exit=1                                   <- hard fail, aborts BEFORE any test runs

$ ... WA_AAS_E2E_ALLOW_PREBUILT=1 ...
[e2e-server-guard] baseURL=http://127.0.0.1:3000 externalTarget=true forbiddenBuildIdMatches=tSj8_xSZP4Bf811Mbyxfo
[e2e-server-guard] Running against known pre-built artifact(s) tSj8_xSZP4Bf811Mbyxfo at http://127.0.0.1:3000.
  Evidence from this run proves that BUILD, not the current working tree.
                                         <- escape hatch yields, loudly

$ WA_AAS_E2E_BASE_URL=http://127.0.0.1:3300 ...   (fresh dev server from this tree)
[e2e-server-guard] baseURL=http://127.0.0.1:3300 externalTarget=true forbiddenBuildIdMatches=none
                                         <- no false accusation against a good server
```

Config still loads and enumerates correctly: `playwright test --list` → `Total: 20 tests in 3 files`.
(Note: `testDir: "../e2e"` resolves to `apps/app-shell-app/platform-ops/scripts/e2e/`.)

Dev-server static-asset behaviour that makes the guard safe (measured on :3300):

```
/_next/static/development/_devMiddlewareManifest.json  -> 500 in 0.087s
/_next/static/development/_buildManifest.js            -> 500 in 0.061s
/_next/static/ukgsnREqCndWqXpEWwxOv/_ssgManifest.js    -> 500 in 0.068s
/_next/static/tSj8_xSZP4Bf811Mbyxfo/_ssgManifest.js    -> 500 in 0.059s   <- never 200 => never a false accusation
```

### Not yet verified — hand to qa-verifier

- **First-route compile on :3300 never completed** within this session (>16 min; pid 3872908 at
  17.2% CPU, 2:54 CPU-time / 16:48 wall — progressing, I/O-bound, not wedged). So no route on
  :3300 returned a status, and the *positive* case of the guard (a clean run against a fresh dev
  server printing `forbiddenBuildIdMatches=none`) is **unconfirmed end-to-end**. The stale-side
  detection is fully confirmed against :3000. First action for the prover: warm :3300 and confirm
  `/api/app-route-state?pathname=/launchpad` returns 200.
- The host's finance dev server on :3004 (pid 2740506, up 1d12h) **does not respond** to `/finance`
  or `/` within 30s. It appears wedged. Left running and untouched — but do not treat :3004 as a
  working reference.
- `bun run check:repo-structure` — **started, still running when this was written** (>15 min;
  `check-repo-structure.mjs` alive at ~4% CPU, I/O-bound). No result. qa-verifier must complete it.
  Note a *second* `check:repo-structure` from another agent in this wave was running concurrently
  (pid 3912998) — expect contention.
- `bun run security:secrets` — queued behind the above, **never started**. Must be run by
  qa-verifier. My edits touch no env/secret surface (no credentials, no `env/` files), so I expect
  it clean, but that is a prediction, not a result.
- `bun run check-types` — not run. Partial substitute: Playwright transpiled and executed all four
  edited/added TS files (`--list` enumerated 20 tests; `globalSetup` ran), so they parse and run.
  That is not a typecheck.
- `launch/turbo.json` validated as JSON only (`python3 -c "json.load(...)"` → valid). Turbo did not
  re-read it in this session, so the `globalPassThroughEnv` additions are **unexercised** — the
  port-override path through turbo (shape 2 of step C) is untested end-to-end.

Host-level notes for whoever picks this up:

- Repo-root `rg -l`, `git status --porcelain`, and a `/dev/tcp` probe loop all timed out at 120s.
  Scope every grep to a directory; use one `ss -ltn` snapshot rather than per-port probes.
- The step-A dev server (pid 3871783 / next-server 3872908) is **left running** on 3300/4300, still
  compiling its first route. Log: `<scratchpad>/shell-3300.log`. It is a new process started by me;
  killing it is safe and touches nothing pre-existing. Everything that was running before this
  session is still running, untouched.
