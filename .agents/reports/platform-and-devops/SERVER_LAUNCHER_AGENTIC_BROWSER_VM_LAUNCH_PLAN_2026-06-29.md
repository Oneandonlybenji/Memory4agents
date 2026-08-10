# Server Launcher Agentic Browser VM Launch Plan

**Date:** 2026-06-29  
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/ea900374fb159bd7fda5a596bd042caafbafa666376c02b6bc3e04b3fcd9ee91`  
**Related report:** [`SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md`](./SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md)  
**Scope:** Determine how the `69. Browser` runtime under `server-launcher/03-platform-runtime` should launch inside the Linux VM/session that runs the WA-AAS server launcher.

## Recommendation

Launch the browser as a **separate VM-local desktop/runtime process**, not as part of the server stack process.

The server launcher should:

1. create or connect to the Linux VM,
2. start the WA-AAS server stack,
3. expose a launcher runner command named **Agentic browser**,
4. run the browser command inside the VM session,
5. later open the native browser app once the Rust/WebView adapter exists.

This keeps the browser isolated from the server process lifecycle while still making it a first-class launcher action.

## What Exists Now

### Browser React Shell

Path: `server-launcher/03-platform-runtime/69. Browser`

The package is a Vite/React browser chrome. It includes:

- tab state and navigation UI,
- `browser://` internal pages,
- `browser://agents`,
- a native shell bridge contract at `src/app/browser-shell.ts`,
- a native content mount point at `src/app/components/NativeWebviewSurface.tsx`,
- an iframe fallback when no native shell bridge exists.

The iframe fallback is useful for preview, but it is not enough for the real agentic browser. Many real sites block iframe embedding, and agents need a privileged browser-control layer.

### Rust Shell Contract

Path: `server-launcher/03-platform-runtime/69. Browser/rust-shell`

The Rust crate currently implements:

- tab/session state,
- browser command enums,
- URL/query normalization,
- navigation history,
- zoom validation,
- JSON bridge event payloads matching the React bridge.

It intentionally does **not** create native WebViews yet. Its README states the next adapter step is to add a desktop stack such as WRY/TAO directly, or Tauri if this becomes a Tauri app, and then implement `window.__WA_AAS_BROWSER_SHELL__`.

### Server Launcher Runner

Path: `server-launcher/src/app`

The launcher already has a manifest-driven script runner:

- `scripts/dev/launcher-delivery-manifest.json` defines runnable commands.
- `server-launcher/src/app/src/main/runner-core.ts` normalizes commands and builds safe `bun run <script> -- ...` argv.
- `server-launcher/src/app/src/main/runner.ts` starts runner commands as separate child processes.

That runner is the correct place to add the browser launch hook.

## Changes Made

Added root scripts in `package.json`:

```json
"browser:install": "bun install --cwd \"server-launcher/03-platform-runtime/69. Browser\" --frozen-lockfile",
"browser:dev": "bun run --cwd \"server-launcher/03-platform-runtime/69. Browser\" dev",
"browser:build": "bun run --cwd \"server-launcher/03-platform-runtime/69. Browser\" build",
"browser:check": "bun run --cwd \"server-launcher/03-platform-runtime/69. Browser\" p0:check",
"browser:rust:check": "bun run --cwd \"server-launcher/03-platform-runtime/69. Browser\" rust:check",
"browser:rust:test": "bun run --cwd \"server-launcher/03-platform-runtime/69. Browser\" rust:test"
```

Added a launcher runner command in `scripts/dev/launcher-delivery-manifest.json`:

```json
{
  "id": "browser:dev",
  "label": "Agentic browser",
  "description": "Start the 69. Browser React shell inside the local VM/session.",
  "script": "browser:dev",
  "concurrency": "exclusive",
  "allowExtraArgs": true,
  "flags": [
    { "id": "host", "label": "Host", "type": "string", "flag": "--host", "default": "127.0.0.1" },
    { "id": "port", "label": "Port", "type": "number", "flag": "--port", "default": 5174 },
    { "id": "open", "label": "Open browser", "type": "boolean", "flag": "--open", "default": false }
  ]
}
```

Because `scripts/dev` points into `apps/app-shell-app/platform-ops/scripts/dev`, the platform-ops manifest copy stayed identical.

## How To Launch It Today

Inside the VM checkout:

```sh
bun run browser:install
bun run browser:dev -- --host 127.0.0.1 --port 5174
```

Then open:

```text
http://127.0.0.1:5174/
```

From the server launcher UI, use the **Agentic browser** command in the runner panel. That command resolves to:

```sh
bun run browser:dev -- --host 127.0.0.1 --port 5174
```

This launches the browser shell in the VM session. It does not yet provide a native WebView-backed browser surface.

## Target Native Launch Model

The VM-ready native model should be:

```text
Server Launcher
  -> Launch Server stack
  -> Run Agentic browser command
       -> native browser shell process
            -> React chrome
            -> Rust state/command bridge
            -> native WebView per tab
            -> agent command bus
```

The key implementation work is the native bridge:

1. Choose the native shell adapter:
   - **Recommended:** Rust WRY/TAO or Tauri, because the repo already has a Rust shell state contract.
   - **Fast alternative:** Electron `WebContentsView`/`BrowserView`, because the server launcher is already Electron.
2. Implement `window.__WA_AAS_BROWSER_SHELL__` in the trusted chrome WebView.
3. Map `mountTabSurface({ tabId, url, elementId })` to native child WebView creation and sizing.
4. Map `navigate`, `goBack`, `goForward`, `reload`, `stop`, and `setZoom` to the native WebView.
5. Emit `snapshot`, `tab-created`, `tab-updated`, `tab-closed`, and `tab-activated` events back to React.
6. Add an agent command bus with explicit operations:
   - inspect current page state,
   - navigate,
   - click,
   - type,
   - extract text/metadata,
   - capture screenshot,
   - ask for permission before privileged actions.

## VM Package Implications

The prior VM recommendation still stands: use Ubuntu 26.04 LTS Desktop for the local UI path, or Ubuntu Server 26.04 plus Xfce/xrdp for a headless operator model.

For the current Vite shell, the VM needs:

- Bun,
- Node-compatible JS dependencies installed from `69. Browser/bun.lock`,
- a graphical session or browser to view `http://127.0.0.1:5174/`.

For the native Rust/WebView adapter, recheck the selected adapter's Linux prerequisites before baking the image. The Tauri prerequisites page is the useful reference if the project moves to Tauri:

- https://v2.tauri.app/start/prerequisites/

## Current Proof

Commands run successfully:

```sh
bun install --cwd 'server-launcher/03-platform-runtime/69. Browser' --frozen-lockfile
bun run --cwd 'server-launcher/03-platform-runtime/69. Browser' typecheck
bun run --cwd 'server-launcher/03-platform-runtime/69. Browser' build
bun run --cwd 'server-launcher/03-platform-runtime/69. Browser' rust:check
bun run --cwd 'server-launcher/03-platform-runtime/69. Browser' rust:test
bun test ./src/main/runner-core.test.ts
bun run browser:build
bun run browser:rust:check
bun run browser:rust:test
bun run browser:dev -- --host 127.0.0.1 --port 5174
curl --max-time 5 --silent --show-error --include http://127.0.0.1:5174/
```

Observed proof:

- browser dependencies installed from the frozen lockfile,
- TypeScript passed,
- Vite production build passed,
- Rust `cargo check` passed,
- Rust tests passed: 6 passed,
- launcher runner core tests passed: 13 passed,
- root `browser:dev` forwarded `--host` and `--port` correctly,
- browser dev server returned HTTP `200 OK` on `http://127.0.0.1:5174/`.

## Current Gaps

| Gap | Status | Impact |
| --- | --- | --- |
| Native WebView adapter is not implemented | Open | The shell cannot act as a real browser for sites that block iframe embedding. |
| `browser://agents` is static UI | Open | Agent cards exist visually, but there is no agent runtime/action bus yet. |
| Browser is not packaged as a VM desktop app | Open | Today it launches as a Vite dev server, not a native app window. |
| VM launcher root script is not active in root `package.json` | Open | `server-launcher/launch/package.json` has `launch:linode:vm`, but the active root package does not. |
| Linode VM script defaults to Ubuntu 24.04 | Open | The VM OS recommendation is Ubuntu 26.04 LTS; image selection needs provider-specific confirmation before image bake. |

## Decision

Use the new `browser:dev` launcher command as the immediate VM-local launch path.

For the real agentic browser, implement the Rust native adapter behind the existing React bridge and keep it as a separate launcher-managed process. Do not merge it into the server stack process.
