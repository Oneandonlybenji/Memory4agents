# Rust Browser Buildout Plan

Detailed phase scope now lives in `RUST_BROWSER_PHASE_SPEC.md`.

## Current State

The current browser surface is a Figma-imported React/Vite prototype at `server-launcher/03-platform-runtime/69. Browser`.

- UI shell exists: tabs, address bar, navigation buttons, internal pages, settings, profile, bookmarks, plugins, agents, permissions, zoom, print, PWA prompts.
- Page rendering uses a Rust-host bridge when `window.__WA_AAS_BROWSER_SHELL__` is present, and falls back to an `iframe` for standalone web dev in `src/app/components/BrowserFrame.tsx`.
- Electron files exist (`electron-main.js`, `electron-preload.js`, `package-electron.json`) but are prototype scaffolding, not wired into the repo launcher package.
- The local package has a real `typecheck`, `build`, `rust:check`, `rust:test`, and `p0:check` script surface.
- `rust-shell/` now contains the P0 Rust command/state/bridge crate. It is compileable without native webview dependencies.

## P0 Buildout Status

Implemented in this pass:

- `package.json` is repo-owned as `wa-aas-rust-browser` with a reduced dependency surface.
- `src/main.tsx` imports local `src/app/styles.css` instead of the old generated design-system path.
- `src/app/browser-primitives.tsx` provides the small primitive set this browser actually uses behind the existing `@wa-aas/ui-kit/primitives` import path.
- `src/app/browser-shell.ts` defines the React-to-Rust bridge contract.
- `src/app/components/NativeWebviewSurface.tsx` registers native child-webview mount points with the Rust host.
- `BrowserFrame` routes external pages to native surfaces when a host bridge exists and keeps iframe loading only as the browser-dev fallback.
- `rust-shell/` implements tab lifecycle, navigation, back/forward state, reload/stop, zoom validation, URL/query normalization, and bridge snapshot events.

Still blocked for a fully native browser runtime:

- Real child WebView creation requires adding `wry`/`tao` or Tauri dependencies and the Linux/Windows/macOS system WebView setup. Those crates are not vendored in this checkout.
- The current Rust P0 proves the shell/state/bridge contract; it does not yet launch a desktop WebView window.

## Recommended Target

Build a Rust-owned browser shell first, using the current React UI only as chrome. Do not try to make the web content an iframe.

Recommended first implementation path:

1. Create a Rust app crate under this folder, likely `src-tauri/` if using Tauri or `rust-shell/` if using raw WRY.
2. Keep the existing React UI for browser chrome: tabs, address/search bar, internal pages, settings.
3. Replace the iframe with native child webviews, one per tab, sized below the chrome.
4. Move tab/session/history/bookmark/download state into Rust-managed storage.
5. Expose narrow frontend commands for tab lifecycle, navigation, permissions, downloads, and profile data.
6. Package desktop builds from the Rust shell after the UI build is reproducible.

## Architecture Choice

### P0: Tauri or WRY Shell

Use this path if the goal is a usable desktop browser quickly.

- Rust owns windows, tab webviews, persistence, filesystem access, downloads, permissions, and process-level lifecycle.
- The web engine is the platform webview: WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux.
- The existing React UI can be reused after replacing iframe rendering with native webview control.
- This is "built in Rust" at the application shell and browser-control layer, not a custom Rust web engine.

### P2: Servo Engine Track

Use this path only if the goal is a real browser engine written in Rust.

- Servo now exposes Rust crates and a WebView API, but adopting it is a much bigger engine-embedding project.
- Expect significant work for rendering integration, input, permissions, media, downloads, profiles, DevTools, and compatibility gaps.
- Treat this as a parallel research spike after the Tauri/WRY shell proves the product shape.

## Work Required

### 1. Package and Build Hygiene

- Rename the package from `@figma/my-make-file` to a repo-owned name such as `wa-aas-browser`.
- Remove duplicated npm alias dependencies from the imported `package.json`.
- Add a real typecheck script and local test script.
- Fix the stylesheet import in `src/main.tsx`; it points outside this folder to an old generated design-system path.
- Decide whether this browser lives as a standalone package under `server-launcher/03-platform-runtime/69. Browser` or moves to a first-class workspace.
- Restore build proof: `bun run --cwd "server-launcher/03-platform-runtime/69. Browser" build`.

### 2. Browser State Model

Define a typed model shared between React and Rust:

- `BrowserTab`: id, title, current URL, favicon, loading status, canGoBack, canGoForward, error state.
- `BrowserProfile`: profile id, storage partition, cookie/session policy, theme, sync settings.
- `Bookmark`: id, title, URL, folder id, created/updated timestamps.
- `HistoryEntry`: URL, title, visit timestamp, profile id.
- `PermissionDecision`: origin, capability, allow/deny/session-only, expiry.

### 3. Replace iframe Rendering

The iframe is the main blocker for real browser behavior.

- Many real sites block iframe embedding with frame policies.
- iframe navigation state is hard to control correctly.
- iframe permissions, downloads, popups, context menus, authentication prompts, and storage isolation do not map to a browser product.

Replace it with a native webview host:

- React tab chrome sends navigation commands to Rust.
- Rust creates/destroys child webviews for tabs.
- Rust emits load/title/favicon/navigation-state events back to React.
- Hidden tabs should keep or suspend their webview according to memory policy.

### 4. Rust Command Surface

Initial command/event API:

- `create_tab(initial_url)`
- `close_tab(tab_id)`
- `activate_tab(tab_id)`
- `navigate(tab_id, url_or_query)`
- `go_back(tab_id)`
- `go_forward(tab_id)`
- `reload(tab_id)`
- `stop(tab_id)`
- `set_zoom(tab_id, level)`
- `clear_browsing_data(profile_id, scope)`
- `list_bookmarks(profile_id)`
- `save_bookmark(profile_id, url, title, folder_id)`
- `set_permission(profile_id, origin, permission, decision)`

### 5. Internal Pages

Keep `browser://...` pages in React, but route them through a real internal URL router:

- `browser://settings`
- `browser://bookmarks`
- `browser://history`
- `browser://downloads`
- `browser://permissions`
- `browser://agents`
- `browser://extensions`
- `browser://profile`

### 6. Security Minimums

- No generic filesystem, shell, or process access from web content.
- Separate trusted chrome webview from untrusted page webviews.
- Strict command allowlist between React chrome and Rust backend.
- Per-profile storage isolation.
- Permission prompt flow for camera, microphone, notifications, geolocation, downloads, clipboard.
- CSP for the trusted chrome bundle.
- Clear policy for remote debugging and DevTools in dev vs packaged builds.

### 7. Verification Plan

Minimum local proof before calling the Rust browser shell usable:

- UI build passes.
- Rust compile passes.
- App launches a desktop window.
- Loading `https://example.com` works in a native webview, not an iframe.
- A site that blocks framing still loads.
- Back/forward/reload/title update work.
- Two tabs keep separate navigation state.
- Bookmarks persist across restart.
- Clear browsing data clears profile storage.
- Permission prompts are denied by default and persisted only through explicit user action.

## Suggested Milestones

1. `rust-browser-shell-skeleton`: create Rust shell, build frontend, open desktop window.
2. `native-tab-webviews`: replace iframe with managed native webviews and event bridge.
3. `browser-state-persistence`: persist tabs, bookmarks, history, settings.
4. `permissions-downloads-profiles`: implement browser-grade permissions, downloads, profile isolation.
5. `packaging`: package Windows/macOS/Linux installers.
6. `servo-spike`: optional engine-in-Rust proof of concept after product shell is stable.
