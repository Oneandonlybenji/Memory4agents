# Sandbox Routing Audit — App Shell `/sandbox`

Date: 2026-07-16  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`  
Status: **Partial — source routing is present, but runtime proof for this checkout is blocked by a stale Docker bind mount**

## Executive summary

The Sandbox/Tools workspace is no longer a standalone application. In this checkout it is intentionally mounted inside App Shell as the `/sandbox` App Router segment.

The primary request path is coherent in source:

1. The shell manifest registers `sandbox` at `/sandbox`.
2. The App Shell proxy matches `/sandbox` and `/sandbox/:path*`.
3. The proxy keeps Sandbox in-process instead of rewriting it to a separate subapp origin.
4. The Next optional catch-all mounts the Sandbox client application for every `/sandbox/**` path.
5. The client-side React Router uses `/sandbox` as its basename.
6. Sandbox's app-local route contract and tests cover its internal routes and cross-app redirects.

The audit initially found two material drift problems:

- The App Shell's own canonical route contract did not document its filesystem route `/sandbox/:path*`. This was resolved by a later concurrent worktree change and is now covered by the passing App Shell route-contract test.
- The route-generation guard still treats Sandbox as a standalone `apps/sandbox` workspace even though the manifest declares it as a `shell-segment`.

Live HTTP responses from port `3000` cannot close runtime proof for this checkout. The running `wa-aas-app-shell` container is bind-mounted to `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`, not the `/030b...` checkout audited here.

The complete Sandbox-to-native-app route inventory and ownership crosswalk produced after this audit is available in [SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md](../../knowledge-base/Scrolls/indexes/SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md).

## Follow-up status update

After the initial audit, the current worktree's App Shell canonical route contract gained entries for:

- `/dashboards`
- `/sandbox/:path*`
- `/workspace/admin/view-as`
- `/:locale/i18n-example`

The focused App Shell route-contract test now reports:

```text
14 pass
0 fail
33 expect() calls
```

This resolves SR-02 in the current worktree. The route-generation guard drift and exact-checkout runtime limitation remain open.

## Scope

This audit checked:

- Sandbox ownership and placement.
- Manifest and app-registry registration.
- App Shell proxy matching, auth gating, permission gating, and rewrite behavior.
- Next App Router catch-all mounting.
- React Router basename behavior.
- Sandbox and App Shell route-contract tests.
- Shell manifest and route-generation guards.
- Local HTTP behavior on ports `3000` and `13000`.
- The Docker bind mount backing the live App Shell container.

No files were changed during the routing investigation.

## Intended routing flow

```text
Request: /sandbox or /sandbox/**
        |
        v
App Shell proxy matcher
        |
        v
Manifest lookup resolves app id "sandbox"
        |
        v
Session + platform-admin access decision
        |
        +-- unauthenticated ----------> /login?returnTo=/sandbox/...
        |
        +-- authenticated non-admin --> /workspace/sandbox?deniedPath=...
        |
        +-- platform admin -----------> NextResponse.next()
                                           |
                                           v
                              src/app/sandbox/[[...path]]/page.tsx
                                           |
                                           v
                                  SandboxClientRoot
                                           |
                                           v
                              BrowserRouter basename="/sandbox"
```

Unlike the other routed apps, Sandbox should not be rewritten to another port. Its manifest entry uses `frontendRuntime: "shell-segment"`, and the proxy deliberately returns `NextResponse.next()` for `matchedApp.id === "sandbox"`.

## Evidence

### 1. Ownership and manifest registration — confirmed

`module-catalog.yml` states that Sandbox/Tools was merged into `apps/app-shell-app` and is served by:

- `apps/app-shell-app/src/app/sandbox`
- `apps/app-shell-app/src/sandbox`

The subapp manifest registers:

- App id: `sandbox`
- Base path: `/sandbox`
- Auth policy: `admin-only`
- Frontend runtime: `shell-segment`
- Runtime port metadata: `3000`, shared with App Shell rather than a standalone Sandbox process

The workspace app registry also points the launch card at `/sandbox` and requires:

- `platform.admin`
- `app.sandbox.access`

### 2. Proxy routing — confirmed in source

`apps/app-shell-app/src/app/proxy.ts`:

- Includes `/sandbox` and `/sandbox/:path*` in the static Next proxy matcher.
- Resolves the route through manifest-derived `getShellAppByRoute(pathname)`.
- Applies the normal shell session and access-control flow.
- Returns `NextResponse.next()` for Sandbox so the local App Router segment renders it.
- Does not build an external subapp rewrite for Sandbox.

Focused proxy tests exist for:

- Unauthenticated Sandbox requests redirecting to login.
- Authenticated non-admin requests redirecting to `/workspace/sandbox`.
- Platform admins remaining on the local Sandbox segment without an external rewrite.

The proxy test file could not be executed in this checkout because the local test runtime could not resolve `next/server`. This is a dependency/install proof gap, not evidence that the proxy logic is incorrect.

### 3. Next and client-router mounting — confirmed in source

`apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx` is an optional catch-all route that mounts `SandboxClientRoot`.

The client application uses:

```tsx
<BrowserRouter basename={APP_BASE_PATH}>
```

where `APP_BASE_PATH` is `/sandbox`.

This means paths such as `/sandbox/tools/dev` are presented to the Sandbox React Router as `/tools/dev`, while the browser URL remains under the shell-owned `/sandbox` prefix.

### 4. Sandbox route contract — passing

Command:

```bash
bun test apps/app-shell-app/src/sandbox/src/app/route-contract.test.ts
```

Result:

```text
6 pass
0 fail
```

The passing contract verifies:

- Canonical routes and redirect targets are internally consistent.
- Stable internal aliases resolve correctly.
- Cross-app handoffs are documented.
- Every Sandbox route has readiness metadata.
- Sandbox remains admin-only.
- Dashboard routes stay out of production navigation unless explicitly redirected.

### 5. App Shell route contract — resolved after initial audit

Command:

```bash
bun test route-contract.test.ts
```

from `apps/app-shell-app/src/app`.

Initial result:

```text
11 pass
1 fail
```

The filesystem-route coverage test reported four undocumented App Shell routes:

```text
/dashboards
/sandbox/:path*
/workspace/admin/view-as
/:locale/i18n-example
```

The Sandbox-specific issue was `/sandbox/:path*`: the runtime route existed, but `apps/app-shell-app/src/app/route-contract.ts` did not include it in the App Shell canonical contract.

The other three omissions were outside this audit's Sandbox scope.

A later concurrent worktree change added all four routes. The current result is:

```text
14 pass
0 fail
33 expect() calls
```

### 6. Shell manifest guard — passing

Command:

```bash
bun run quality:shell-manifest
```

Result:

```text
Subapp manifest validation passed.
Checked 12 apps with unique id, basePath, port, platformAppId, and packageName.
```

The Sandbox manifest entry is therefore structurally valid.

### 7. Route-generation guard — stale Sandbox assumptions

Command:

```bash
node services/App-Shell/app-shell-guards/check-route-generation.mjs --no-baseline
```

The guard reported:

```text
apps/sandbox/src/app/next.config.ts is missing a Next config for manifest app "sandbox".
apps/sandbox/src/app/package.json is missing package.json for manifest app "sandbox".
apps/sandbox is missing a recognized subapp entrypoint.
```

Those are obsolete expectations. Sandbox is not supposed to have a standalone `apps/sandbox` package after the merge.

The current baseline still records the three obsolete violations as known debt:

- Missing `apps/sandbox` entrypoint.
- Missing standalone Sandbox Next config.
- Missing standalone Sandbox package file.

The guard reads `frontendRuntime`, but its frontend-config, package-script, and entrypoint validation loops do not skip or specially validate `shell-segment` applications.

`bun run quality:shell-routes` also failed on an unapproved CRM `next.config.ts` issue. That failure is unrelated to Sandbox but prevents the aggregate shell route guard from becoming green.

### 8. Aggregate shell guard — blocked by broader existing violations

Command:

```bash
bun run quality:shell
```

The aggregate stopped at `quality:shell-boundaries` because it found 18 unapproved cross-boundary violations. These include existing Chat, CRM, Creative, Finance, and shared App Shell path references.

This result does not isolate a Sandbox routing failure, but it means the broad App Shell structural gate is not currently green.

## Runtime evidence and limitation

### Port 3000

An unauthenticated request returned:

```text
HTTP/1.1 307 Temporary Redirect
location: /login?returnTo=%2Fsandbox&proxyAlert=no_session
```

A local lab-mode request to:

```text
http://127.0.0.1:3000/sandbox/tools/dev?lab=true
```

returned:

```text
HTTP/1.1 200 OK
x-wa-aas-app-route-state: live
```

The HTML included the Next chunk for:

```text
app/sandbox/[[...path]]/page
```

These responses demonstrate a functioning Sandbox path in the running container, but they do **not** prove this checkout.

### Exact checkout mismatch

Docker inspection showed:

```text
Container: wa-aas-app-shell
Container path: /workspace
Host source: /mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send
```

Expected host source:

```text
/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f
```

Therefore:

- Port `3000` is serving another checkout.
- Its `307` and `200` responses cannot be attributed to the source inspected in this report.
- Browser-visible runtime proof remains open for the `/030b...` checkout.

### Port 13000

The request to `http://127.0.0.1:13000/sandbox` timed out. No Sandbox readiness claim can be made for that port.

## Findings

| ID | Severity | Finding | Status |
| --- | --- | --- | --- |
| SR-01 | High | The running App Shell container is mounted to a different checkout, invalidating local runtime proof for `/030b...`. | Open |
| SR-02 | Medium | `/sandbox/:path*` existed as an App Shell filesystem route but was absent from the App Shell canonical route contract. | Resolved after audit |
| SR-03 | Medium | The route-generation guard still validates Sandbox as a standalone `apps/sandbox` Next workspace instead of honoring `frontendRuntime: "shell-segment"`. | Open |
| SR-04 | Medium | The route-generation baseline hides three obsolete standalone-Sandbox violations. | Open |
| SR-05 | Low | Focused proxy tests could not run because `next/server` was unavailable in the current local test installation. | Open |
| SR-06 | Context | Sandbox's own route contract passes, its manifest is valid, and its source request flow is coherent. | Confirmed |
| SR-07 | Context | Broader shell guards have unrelated CRM and cross-boundary failures, so aggregate green status is unavailable. | Existing debt |

## Recommended repair sequence

### Priority 0 — establish exact-checkout runtime truth

1. Recreate or reconfigure `wa-aas-app-shell` from the `/030b...` checkout.
2. Verify the bind mount before route testing:

   ```bash
   docker inspect --format '{{json .Mounts}}' wa-aas-app-shell
   ```

3. Confirm `/workspace` resolves to the exact checkout path named at the top of this report.
4. Repeat the following probes:

   - Unauthenticated `/sandbox` should redirect to login with `returnTo=/sandbox`.
   - Authenticated non-admin `/sandbox/**` should redirect to `/workspace/sandbox`.
   - Platform-admin or explicitly enabled local lab access should render `/sandbox/**` in-process.
   - A nested path such as `/sandbox/tools/dev` should load without an external subapp rewrite.
5. Add browser proof after the HTTP route behavior is confirmed.

### Completed after audit — reconcile route contracts

The current worktree now:

- Includes the App Shell filesystem catch-all `/sandbox/:path*` in `appShellNextCanonicalPathById`.
- Includes the other three filesystem-route omissions reported by the initial test.
- Passes:

  ```bash
  bun test route-contract.test.ts
  ```

### Priority 1 — make route generation understand shell segments

Update `services/App-Shell/app-shell-guards/check-route-generation.mjs` so entries with:

```json
"frontendRuntime": "shell-segment"
```

are not required to own:

- `apps/<packageName>/src/app/next.config.ts`
- `apps/<packageName>/src/app/package.json`
- A standalone subapp entrypoint
- A standalone start script

Instead, validate the shell-owned segment:

- The expected App Router path exists under `apps/app-shell-app/src/app/<id>`.
- The proxy has a local in-process branch for the app.
- The manifest base path matches the segment.
- The shell segment imports or mounts the declared app source.

After the guard understands the merged architecture, regenerate or edit the route-generation baseline to remove the obsolete Sandbox violations.

### Priority 2 — restore focused test execution

Restore the App Shell dependency installation needed to resolve `next/server`, then run:

```bash
bun test proxy.test.ts
```

The existing admin, non-admin, and unauthenticated Sandbox proxy cases should remain the focused regression proof.

### Priority 2 — separate unrelated shell debt

Resolve or explicitly track these independently:

- CRM direct `basePath`/`allowedDevOrigins` configuration reported by `quality:shell-routes`.
- The 18 unapproved App Shell boundary violations reported before the aggregate shell check could continue.

They should not be used to classify Sandbox routing as broken, but they currently prevent broad shell-green claims.

## Acceptance criteria for closure

Sandbox routing can be called complete for this checkout when all of the following are true:

- Docker serves the exact `/030b...` checkout.
- `/sandbox` and a representative `/sandbox/**` nested path are proven live from that checkout.
- Unauthenticated, non-admin, and platform-admin route decisions are verified.
- The App Shell canonical route contract documents `/sandbox/:path*`.
- Sandbox no longer appears as a fake standalone-workspace violation in route-generation checks or their baseline.
- Sandbox route-contract tests and focused proxy tests pass.
- Remaining unrelated shell guard failures are reported separately rather than folded into Sandbox status.

## Current verdict

**Source routing: mostly correct.**  
**Sandbox route contract: passing.**  
**App Shell route contract: passing after a follow-up worktree change.**  
**Route-generation guard: stale after the Sandbox merge.**  
**Exact-checkout runtime/browser proof: not established because Docker is mounted to another checkout.**
