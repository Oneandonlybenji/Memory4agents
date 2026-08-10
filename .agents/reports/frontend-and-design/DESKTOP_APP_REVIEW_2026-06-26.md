# Desktop App Review — 2026-06-26

**Scope:** Review of the "desktop app" surface in the WA-AAS monorepo — what exists, how it works, and where it's rough.
**Branch:** `cleanup/app-shell-structure` (most recent relevant commit: `c76f526c feat(app-shell): structure cleanup + asset/source consolidation`)
**Status of artifacts:** No `release-desktop/` build output exists anywhere in the tree, so the packaged path has likely never been exercised.

> **Update (deeper pass):** the Next-in-Electron wrapper is **currently non-functional** — the same cleanup commit (`c76f526c`) that *added* the desktop files also *deleted* `apps/sandbox`, which every desktop script still targets. See "Verified breakage" below. The original "rough edges" were under-stated; this revision supersedes them.

---

## TL;DR

There are **two distinct "desktop" things** in this repo:

1. **A Next.js-in-Electron wrapper** — thin shared scripts that run an existing Next.js subapp inside a native Electron window. Tied to the current `cleanup/app-shell-structure` work. Security config is good; the packaged-build path has rough edges and looks untested.
2. **The Server Launcher** (`server-launcher/src/app`) — a separate, mature Electron "cockpit" app for launching the local dev stack. Has its own UI, asar packaging, and Windows installers.

If "the desktop app" means the Server Launcher, that's the substantial, maintained one. If it means the Next-in-Electron wrapper, that's what the recent cleanup commit touched.

---

## 1. Next.js-in-Electron wrapper

A thin set of shared scripts that take an existing Next.js subapp and render it inside an Electron window. There is **no separate desktop UI** — it just hosts the web app in a native shell.

### Shared machinery

Lives in `services/App-Shell/scripts/desktop/` (exposed at repo root via the `scripts → services/App-Shell/scripts` symlink):

| File | Role |
|---|---|
| `create-next-desktop-main.cjs` | `bootstrapDesktopApp(config)` — the Electron main process. Spawns the Next standalone `server.js`, polls `http://127.0.0.1:<port>` until it responds (<500), then opens a `BrowserWindow` pointed at it. Kills the server on `before-quit`. |
| `run-next-electron-dev.mjs` | Dev mode — runs `bun scripts/dev/run-next-subapp.mjs <unit> dev`, waits for the server, then launches Electron with `WA_AAS_DESKTOP_START_URL` set (so the main process skips spawning its own server). |
| `prepare-next-standalone.mjs` | Post-build — copies `.next/static` into `.next/standalone/.next/static`, stubs missing RSC `route_client-reference-manifest.js` files for API routes, and copies the shared bootstrap files into the app's `desktop/_shared/`. |
| `desktop-preload.cjs` | Exposes a minimal `window.electronDesktop = { isElectron, platform }` over a context bridge. |

### How a subapp opts in

Example — `apps/tech-app/src/app/package.json`:

```jsonc
"main": "desktop/main.cjs",
"desktop:dev":   "node ../../../../scripts/desktop/run-next-electron-dev.mjs apps/tech-app tech 4123 /tech desktop/main.cjs",
"desktop:build": "bun run build && node ../../../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron-builder.json --publish never"
```

Each app's `desktop/main.cjs` just calls `bootstrapDesktopApp({ workspaceDir, basePath, serverPort, windowTitle })`.

**Currently wired:**
- **tech-app** — `/tech`, port 4123
- **sandbox** — `/sandbox`, port 4124 (via `apps/app-shell-app/tool`)

### electron-builder config (`apps/app-shell-app/desktop/electron-builder.json`)

```json
{
  "appId": "com.waaas.tech",
  "productName": "WA-AAS Tech",
  "directories": { "output": "release-desktop" },
  "files": ["desktop/**/*", ".next/standalone/**/*", "public/**/*", "package.json"],
  "asar": false
}
```

### Security posture — GOOD

- `contextIsolation: true`
- `sandbox: true`
- `nodeIntegration: false`
- dedicated preload exposing only `{ isElectron, platform }`
- server bound to `127.0.0.1` only

This is the recommended hardened Electron configuration.

**Nice touch:** `backgroundColor: ["#","0f172a"].join("")` with a comment explaining the prior `var(--dt-color-jg3nwx)` was an unresolvable CSS var that flashed white before load — a real fix preserved with its rationale.

### Verified breakage (blocking — nothing in this wrapper runs today)

Commit `c76f526c` added `apps/app-shell-app/desktop/*` **and deleted `apps/sandbox/`** in one change. Every desktop reference still points at the deleted app or at directories that don't exist.

| # | Problem | Evidence |
|---|---|---|
| B1 | **Targets a deleted app.** `apps/app-shell-app/desktop/main.cjs` sets `workspaceDir: "apps/sandbox"`; the `tool` (name: `sandbox`) and `tech-app` `desktop:dev`/`desktop:build` scripts pass `apps/sandbox` / unit `sandbox`. `apps/sandbox` was removed in the same commit. | `ls apps/sandbox` → MISSING |
| B2 | **Orphan `desktop/` directory.** The only complete desktop folder lives at `apps/app-shell-app/desktop/`, but **no package.json sits there**. The two packages that declare `"main": "desktop/main.cjs"` resolve it relative to *their own* dir — `apps/app-shell-app/tool/desktop/` and `apps/tech-app/src/app/desktop/` — **both MISSING**. So Electron has no entry point for either app. | `ls .../tool/desktop`, `ls .../tech-app/src/app/desktop` → MISSING |
| B3 | **`tool` build never runs `next build`.** `apps/app-shell-app/tool/package.json` `"build"` = `check-types && lint && check:style-contract && test`. `desktop:build` then runs `prepare-next-standalone.mjs .`, which exits 1 on `Missing Next static output` because no `.next` was produced. | `rg '"build"' .../tool/package.json` |
| B4 | **Packaged `appRoot` math is wrong even after B1–B3.** `appRoot = path.resolve(__dirname, "..", "..", config.workspaceDir)`. Packaged, `__dirname` of `_shared/create-next-desktop-main.cjs` = `<root>/desktop/_shared` → `../..` = `<root>`; joining any `apps/...` workspaceDir misses the bundled `<root>/.next/standalone`. Needs `workspaceDir: "."` (or a `__dirname`-relative `.next`). Dev hides this via the `WA_AAS_DESKTOP_START_URL` short-circuit. | code trace |

### Lesser issues (still valid once the above are fixed)

- **L1 — Committed build artifacts.** `apps/app-shell-app/desktop/_shared/{create-next-desktop-main,desktop-preload,main}.cjs` are regenerated by `prepare-next-standalone.mjs` and byte-identical to source. Should be `.gitignore`d (drift risk).
- **L2 — No server diagnostics.** The Next server is spawned `unref()`'d with `stdio: "ignore"`; a boot failure surfaces only as the generic 45s timeout. Capture stdout/stderr to a log file.
- **L3 — `desktop-preload` not regenerated into `_shared` by the orphan.** `prepare-next-standalone.mjs` copies it, but consumers reference `desktop/main.cjs` (which it does *not* generate), so the preload path inside `main.cjs` (`./_shared/...`) only works in the orphan dir.

### Improvement plan (proposed)

This is a fork in the road — pick one:

**Option A — Repair & repoint to `tech-app` (recommended if a desktop build is wanted).**
`tech-app` is a live subapp (unit `tech`, real Next app at `apps/tech-app/src/app`, builds today). Steps:
1. Create `apps/tech-app/src/app/desktop/{main.cjs, electron-builder.json}` (main → `bootstrapDesktopApp({ workspaceDir: ".", basePath: "/tech", serverPort: 4123, windowTitle: "WA-AAS Tech" })`).
2. Fix `appRoot` in `create-next-desktop-main.cjs` to resolve `.next/standalone` relative to `__dirname` (packaged) — kills B4 and makes `workspaceDir` purely cosmetic.
3. Point `tech-app` `desktop:build` at a script that actually runs `next build` (e.g. `run-next-subapp.mjs tech build`) before `prepare-next-standalone.mjs`.
4. `.gitignore` `desktop/_shared/` (L1); add log capture (L2).
5. Delete the orphan `apps/app-shell-app/desktop/` and the dead `tool` desktop scripts (sandbox is gone).

**Option B — Remove the dead wiring.** If no desktop build is actually needed right now, delete the orphan `apps/app-shell-app/desktop/` directory, the `desktop:dev`/`desktop:build` scripts + `"main"` field from `tool` and `tech-app` package.json, and the `electron`/`electron-builder` devDeps. Keep the shared scripts under `scripts/desktop/` only if a future app will use them; otherwise remove those too.

Either way the **shared machinery and security model are sound** — the breakage is wiring/placement from the structure cleanup, not the design.

---

## 2. Server Launcher (the substantial desktop app)

`server-launcher/src/app` is a full Electron app with its own UI (`src/renderer/`), `preload.cjs`, packaged with **asar + NSIS/portable Windows targets** (`electron-builder.json`: `appId: com.waaas.server-launcher`).

It's a **cockpit** for the local dev stack:
- Pick a launch **profile**, Start/Stop the WA-AAS units (Frontend, App Shell, CRM, backend)
- Live **delivery progress + logs** kept co-visible during launch
- Secondary tabs: Terminal · Run Scripts · Sites & Domains · Model Usage · Environment
- Keyboard: `Ctrl/⌘+Enter` launch, `Ctrl/⌘+.` stop, `Ctrl/⌘+K` command palette
- Light/dark theming; vendors design-system tokens into `src/renderer/tokens.css`
- Profiles live in `scripts/dev/launcher-delivery-manifest.json`, editable in-app (full CRUD)

Default profile is `full` (Frontend + App Shell + CRM + backend); `all-apps` available for exhaustive local verification. On `/mnt/<drive>` WSL checkouts the root runner auto-selects a safer local build profile to reduce file-lock/`ENOENT` flakiness (override via `WA_AAS_LAUNCHER_BUILD_PROFILE`).

This app is clearly real and maintained — its README is detailed and current.

> Note: a third Electron scaffold exists at `server-launcher/03-platform-runtime/69. Browser/src/app` (a "Browser" buildout) — appears to be an in-progress/experimental runtime, not part of the active desktop surface.

---

## Recommended next steps

**Decision required:** Option A (repair & repoint to `tech-app`) or Option B (remove dead wiring)? See "Improvement plan" above.

If **Option A**:
- [ ] Add `apps/tech-app/src/app/desktop/{main.cjs, electron-builder.json}` (workspaceDir `.`).
- [ ] Fix `appRoot` in `create-next-desktop-main.cjs` to resolve `.next/standalone` relative to `__dirname` (B4).
- [ ] Make `tech-app` `desktop:build` run a real `next build` before `prepare-next-standalone.mjs` (B3).
- [ ] `.gitignore` `desktop/_shared/` (L1); add server stdout/stderr log capture (L2).
- [ ] Delete the orphan `apps/app-shell-app/desktop/` and the dead `tool` (sandbox) desktop scripts (B1, B2).
- [ ] Run `desktop:dev` then `desktop:build` once to confirm end-to-end.

If **Option B**:
- [ ] Delete orphan `apps/app-shell-app/desktop/`.
- [ ] Remove `desktop:dev`/`desktop:build` + `"main"` from `tool` and `tech-app` package.json; drop `electron`/`electron-builder` devDeps.
- [ ] Decide whether to keep `scripts/desktop/*` for future use or remove it too.

Cross-cutting:
- [ ] Clarify in a README which "desktop app" is supported (Server Launcher vs Next-in-Electron wrapper).
