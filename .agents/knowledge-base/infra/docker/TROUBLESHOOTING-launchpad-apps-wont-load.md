# Runbook: apps won't load / hydrate from the launchpad

**Symptom.** You sign in, the launchpad (App Shell, port `3000`) loads fine, but
clicking into one or more apps — chat, CRM, projects, finance, creative,
customer-success, product, legal, tech, game — shows a blank page, a spinner
that never resolves, or an "Internal Server Error". The set of broken apps
often **changes between attempts** ("it was finance and legal, now it's crm").

**TL;DR.** This is almost always the **flaky WSL2 / docker-desktop bind mount**,
not app code. The Docker `next dev` container for the app is missing its
`.next/dev/routes-manifest.json`, so every request returns 500. Fix:

```bash
docker restart wa-aas-<app>     # e.g. wa-aas-finance wa-aas-legal
```

Then reload the app from the launchpad. See [Durable fix](#durable-fix) to stop
it recurring.

---

## How the launchpad actually loads an app

- The whole frontend runs as **Docker containers**, one per surface: the shell
  is `wa-aas-app-shell` (`:3000`); each app is `wa-aas-<app>` running
  `next dev` (`:3001–3010`). List them with `docker ps`.
- Clicking an app on the launchpad navigates the shell to that app's base path
  (`/finance`, `/legal`, …). The **shell proxies** that path to the app's
  container. So a user-visible failure can come from either the shell proxy or
  the target container — but by far the most common cause is the target
  container being in a broken dev-build state.

| App | Container | Port | Base path |
| --- | --- | --- | --- |
| shell | `wa-aas-app-shell` | 3000 | `/` |
| chat | `wa-aas-chat` | 3001 | `/chat` |
| crm | `wa-aas-crm` | 3002 | `/crm` |
| project-management | `wa-aas-project-management` | 3003 | `/projects` |
| finance | `wa-aas-finance` | 3004 | `/finance` |
| creative | `wa-aas-creative` | 3005 | `/creative` |
| product | `wa-aas-product` | 3006 | `/product` |
| customer-success | `wa-aas-customer-success` | 3007 | `/success` |
| legal | `wa-aas-legal` | 3008 | `/legal` |
| tech | `wa-aas-tech` | 3009 | `/tech` |
| game | `wa-aas-game` | 3010 | `/game` |

---

## Diagnose (2 minutes)

### 1. Read the failing app's container log

```bash
docker logs --tail 40 wa-aas-legal
```

The signature of the bind-mount problem is a **500 with an ENOENT on
`routes-manifest.json`**, even though the server said it was "Ready":

```
✓ Ready in 26.3s
○ Compiling /[[...path]] ...
⨯ Error: ENOENT: no such file or directory, open
  '/workspace/apps/legal-app/.next/dev/routes-manifest.json'
 GET / 500 in 668ms
```

Note what this is **not**: there's no "Failed to compile" and no
`Module not found`. The page even compiles (`.next/dev/server/app/[[...path]]/page.js`
exists) — only the top-level manifest is missing. That selective, one-file
absence is the mount dropping files, not a code error.

### 2. Confirm it's the manifest, and that it's per-app

Compare a broken app against a working one — the file is present for the app
that serves `200` and missing for the app that serves `500`:

```bash
# broken (500): prints "MISSING"
docker exec wa-aas-legal sh -lc \
  'test -f /workspace/apps/legal-app/.next/dev/routes-manifest.json && echo OK || echo MISSING'

# working (200): prints "OK"
docker exec wa-aas-product sh -lc \
  'test -f /workspace/apps/product-app/.next/dev/routes-manifest.json && echo OK || echo MISSING'
```

### 3. (Optional) See the whole board at once

```bash
for c in chat crm finance creative project-management product customer-success legal tech game; do
  rm=$(docker exec wa-aas-$c sh -lc \
    "test -f /workspace/apps/$c-app/.next/dev/routes-manifest.json && echo OK || echo MISSING" 2>/dev/null)
  last=$(docker logs --tail 30 wa-aas-$c 2>&1 | grep -oE 'GET / [0-9]{3}' | tail -1)
  printf '%-20s | manifest=%-8s | %s\n' "$c" "$rm" "$last"
done
```

`MISSING` rows are the broken apps. Expect the set to differ each run — that
rotation is the tell.

---

## Recover

Restart the affected container(s). `next dev` regenerates `.next/dev` on
startup, which re-creates the missing manifest:

```bash
docker restart wa-aas-finance wa-aas-legal
```

Give each ~15–60s to become "Ready" (the first request also triggers a route
compile that can take a couple of minutes cold), then reload from the
launchpad. Re-run the board check in step 3 to confirm `manifest=OK` / `200`.

If a restart doesn't take, force a clean dev build for that app:

```bash
docker exec wa-aas-legal sh -lc 'rm -rf /workspace/apps/legal-app/.next/dev'
docker restart wa-aas-legal
```

---

## Durable fix

A restart clears the stuck state, but the mount can re-drop files later. To
stop it recurring:

- **Run the frontend stack off the flaky bind mount.** The repo is served
  through a docker-desktop/WSL2 bind mount that intermittently desyncs files
  between the host and container views. Building/serving from the underlying
  non-bind-mount worktree avoids it.
- **Gate startup on the mount-integrity check:**
  ```bash
  bun scripts/dev/repo-root-integrity.mjs
  ```
  It's the first check in `preflight-runtime.mjs`; on failure, retry / re-open
  the workspace before starting the stack.

This is the same bind mount that also makes `./gradlew clean` and the Gradle
file-hash lock unreliable for the backend — see the sibling notes in
[`OPERATIONS.md`](./OPERATIONS.md) and the build-env guidance.

---

## What this is NOT (so you don't chase the wrong thing)

- **Not a `@wa-aas/hotkeys` (or other `@wa-aas/*`) alias gap.** A missing alias
  in a subapp's `next.config.ts` only breaks **host** production `next build`
  (there is no `node_modules/@wa-aas` symlink on the host, so every `@wa-aas/*`
  import resolves purely through per-app webpack aliases). The **dev
  containers** resolve those packages via their in-container `/workspace`
  node_modules and serve fine. So if the failing containers `next dev` served
  `200` before and the log shows the `routes-manifest.json` ENOENT, an alias gap
  is unrelated — don't edit `next.config.ts` for this symptom.
- **Not an auth problem.** Hitting an app path on the shell while signed out
  `307`-redirects to `/login?...&proxyAlert=no_session` — that's expected, not
  the bug. The bug is a `500` *after* you're authenticated.
- **Not app code.** No source change is required to recover; `docker restart`
  fixes it.

---

_Last verified: 2026-07-06 (Next.js 16.2.4, dev containers `wa-aas-*`)._
