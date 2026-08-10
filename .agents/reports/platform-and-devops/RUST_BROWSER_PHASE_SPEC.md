# Rust Browser Phase Specification

This document scopes the browser buildout from the current React/Vite prototype into a Rust-owned desktop browser shell.

The target architecture is a Rust application shell that owns windows, profiles, native WebViews, permissions, downloads, lifecycle, and persistence. The React app remains the trusted browser chrome for tabs, address bar, settings, bookmarks, and internal pages.

## Current Baseline

Implemented P0 baseline:

- Browser package: `server-launcher/03-platform-runtime/69. Browser`
- React chrome entrypoint: `src/main.tsx`
- React/Rust bridge contract: `src/app/browser-shell.ts`
- Native surface placeholder: `src/app/components/NativeWebviewSurface.tsx`
- Compileable Rust command/state crate: `rust-shell/`
- Combined check command: `bun run --cwd "server-launcher/03-platform-runtime/69. Browser" p0:check`

Known limitation:

- The Rust crate currently proves command/state/bridge behavior only. It does not yet create native WebView windows. Native desktop WebView work begins in Phase 1 and Phase 2.

## Program Rules

- Keep trusted browser chrome separate from untrusted page content.
- Use a strict, typed bridge. Do not expose generic filesystem, shell, process, or eval access to web content.
- Keep iframe rendering only as a development fallback. Product browsing must use native WebViews.
- Every phase must leave a runnable proof command or browser/manual proof path in this file.
- Prefer the local package boundary unless the browser is intentionally promoted to a first-class workspace.

## Phase Matrix

| Phase | Name | Outcome |
| --- | --- | --- |
| P0 | Foundation and contract | Buildable React chrome plus compileable Rust state/bridge crate |
| P1 | Rust desktop host | Rust launches the trusted chrome in a desktop window |
| P2 | Native tab WebViews | External pages render in native child WebViews, not iframes |
| P3 | Persistence and profiles | Sessions, history, bookmarks, settings, and profile storage survive restart |
| P4 | Browser security and permissions | Permissions, downloads, bridge allowlists, storage isolation, and DevTools policy are enforced |
| P5 | Browser UX parity | Core browser workflows feel complete and keyboard/context actions work |
| P6 | Launcher and app integration | Browser can be launched and monitored from repo launcher surfaces |
| P7 | Packaging and release | Signed/installable desktop builds with runtime diagnostics |
| P8 | Servo engine spike | Optional Rust-engine research track after platform-WebView shell is stable |

## P0: Foundation and Contract

Status: implemented.

Objective:

- Make the imported browser prototype buildable.
- Define the typed contract between React chrome and a future Rust native host.
- Add a Rust crate that models tab lifecycle and bridge events without pulling native WebView dependencies yet.

Source artifacts:

- `package.json`
- `tsconfig.json`
- `vite.config.ts`
- `src/app/styles.css`
- `src/app/browser-primitives.tsx`
- `src/app/browser-shell.ts`
- `src/app/components/NativeWebviewSurface.tsx`
- `rust-shell/Cargo.toml`
- `rust-shell/src/*.rs`

Acceptance proof:

```bash
bun run --cwd "server-launcher/03-platform-runtime/69. Browser" p0:check
```

Current proof result:

- TypeScript check passes.
- Vite production build passes.
- `cargo check` passes.
- `cargo test` passes with 6 Rust tests.

Out of scope:

- Real native WebView creation.
- OS packaging.
- Persistent profile storage.

## P1: Rust Desktop Host

Objective:

- Launch a Rust-owned desktop application window.
- Load the trusted React chrome from either the Vite dev server in development or the built `dist/` bundle in production mode.
- Inject `window.__WA_AAS_BROWSER_SHELL__` before React initializes.

Recommended implementation:

- Choose the host stack:
  - Raw WRY/TAO if the browser should stay a small Rust shell.
  - Tauri if repo packaging, updater, commands, and app lifecycle should be delegated to Tauri conventions.
- Add the selected dependency only after system dependencies and lockfile policy are clear.
- Keep the existing `rust-shell` state model as the backend domain module.

Required source artifacts:

- Rust host entrypoint that opens a desktop window.
- Bridge injector that implements `NativeBrowserShell`.
- Development mode loader for `http://127.0.0.1:5173/`.
- Production mode loader for the built chrome bundle.
- A host README section documenting required Linux WebKitGTK/WebView dependencies.

Acceptance proof:

- `cargo check --manifest-path rust-shell/Cargo.toml`
- Desktop app opens a native window.
- The React chrome appears inside the Rust-owned window.
- React receives a native `snapshot` event from Rust on startup.
- Closing the window tears down Rust and child processes cleanly.

Out of scope:

- External page rendering in child WebViews. That starts in P2.

## P2: Native Tab WebViews

Objective:

- Replace product browsing iframes with one native child WebView per external tab.
- Keep React internal pages for `browser://...`.

Required behavior:

- `mountTabSurface({ tabId, url, elementId })` creates or attaches a child WebView under the chrome.
- `unmountTabSurface(tabId)` destroys or detaches the child WebView.
- `navigate(tabId, url)` navigates the native WebView.
- `activateTab(tabId)` shows the selected WebView and hides inactive ones.
- Back, forward, reload, stop, title, favicon, loading state, and error state flow back to React as bridge events.
- Browser chrome height and window resize events update child WebView bounds.

Required source artifacts:

- Native WebView registry keyed by tab id.
- Geometry sync between DOM surface rectangles and Rust child windows/views.
- Navigation event mapper from native WebView callbacks to `BrowserShellEvent`.
- Frame-blocked-site proof fixture or manual proof note.

Acceptance proof:

- `https://example.com` loads in a native WebView.
- A site that blocks iframe embedding loads in the native WebView.
- Two tabs keep separate native navigation state.
- Back/forward/reload update both the WebView and React chrome.
- The iframe fallback is not used when the Rust bridge exists.

Out of scope:

- Full permission prompts and downloads. Those start in P4.

## P3: Persistence and Profiles

Objective:

- Persist user browser state across restarts.
- Introduce profile-scoped storage boundaries.

Required data:

- Open tabs and active tab.
- Per-tab navigation history where platform WebView APIs allow it.
- Bookmarks and bookmark folders.
- History entries.
- Settings and default zoom.
- Profile metadata.

Recommended storage:

- Use a Rust-owned profile directory.
- Use SQLite or structured files for app-owned browser data.
- Use platform WebView storage partitions for cookies/cache/local storage where supported.

Required source artifacts:

- `BrowserProfile` model.
- `Bookmark` model and repository.
- `HistoryEntry` model and repository.
- Session restore service.
- Clear browsing data service.

Acceptance proof:

- Add a bookmark, restart, and see it preserved.
- Navigate in two tabs, restart, and see tab/session restore.
- Clear browsing data removes expected cache/history/profile data.
- Separate profiles do not share app-owned history/bookmarks.

Out of scope:

- Account sync across machines.

## P4: Browser Security and Permissions

Objective:

- Enforce a browser-grade boundary between trusted chrome and untrusted pages.
- Add permission prompts and download policy.

Required security controls:

- Only trusted chrome can call Rust bridge commands.
- External page WebViews cannot access the shell bridge.
- Bridge commands are allowlisted and typed.
- Web content cannot execute shell commands or read arbitrary files.
- Permission decisions default to deny until the user explicitly allows them.
- Permission decisions are scoped by profile, origin, capability, and lifetime.
- DevTools and remote debugging are enabled only under explicit dev flags.

Required permissions:

- Downloads.
- Clipboard.
- Notifications.
- Camera.
- Microphone.
- Geolocation.
- Popups/new windows.

Required source artifacts:

- Permission decision model.
- Permission prompt event flow.
- Download request model.
- Download destination policy.
- DevTools/debug policy.
- Security checklist in this folder.

Acceptance proof:

- Untrusted page script cannot call `window.__WA_AAS_BROWSER_SHELL__`.
- Permission prompt appears for at least one real WebView permission request.
- Denied permission remains denied on reload.
- Session-only permission clears on restart.
- Download path cannot escape the configured downloads directory without explicit user choice.

Out of scope:

- Enterprise policy management.

## P5: Browser UX Parity

Objective:

- Make the browser usable as a daily desktop shell for core workflows.

Required workflows:

- New tab, duplicate tab, close tab, reopen closed tab.
- Address/search bar with URL normalization and query search.
- Back, forward, reload, stop.
- Find in page.
- Zoom in/out/reset per site and default.
- Bookmarks add/edit/delete/open.
- History browse/delete.
- Downloads list/open/show in folder.
- Print current page.
- Context menu for page, link, image, text selection.
- Keyboard shortcuts for browser basics.
- Internal pages for settings, bookmarks, history, downloads, permissions, profile, agents/extensions.

Required source artifacts:

- Shortcut registry.
- Context menu command mapper.
- Internal route registry for `browser://...`.
- UX regression checklist.

Acceptance proof:

- Manual browser checklist passes for each required workflow.
- Keyboard shortcuts work without focused text-field regressions.
- Internal pages never load in untrusted page WebViews.
- Browser chrome remains usable at small desktop window sizes.

Out of scope:

- Full Chrome/Firefox extension compatibility.

## P6: Launcher and App Integration

Objective:

- Make the browser visible and operable from repo launcher surfaces.
- Keep it aligned with the server-launcher ownership move.

Required behavior:

- Launcher can start the browser dev mode.
- Launcher can run `p0:check` or phase-specific checks.
- Launcher readiness does not treat placeholder or 404 responses as success.
- Logs are discoverable from the same operator path as other server-launcher tools.

Required source artifacts:

- Launcher manifest entry for browser dev/check commands.
- README entry for operators.
- Optional smoke script that checks build artifacts and Rust binary availability.

Acceptance proof:

- Browser appears in the launcher command/profile list.
- Browser check command passes from the launcher path.
- Failed browser build surfaces as failed readiness/check status.

Out of scope:

- Installer generation. That starts in P7.

## P7: Packaging and Release

Objective:

- Produce installable desktop builds with diagnostics.

Required targets:

- Windows.
- macOS.
- Linux.

Required behavior:

- Bundle the built React chrome.
- Bundle or detect required WebView runtime dependencies.
- Provide app icons and metadata.
- Sign/notarize where required.
- Write app logs to a documented profile/log directory.
- Capture crash diagnostics where the chosen stack supports it.
- Keep dev-only APIs disabled in packaged builds.

Required source artifacts:

- Packaging config.
- Release build script.
- Signing/notarization documentation.
- Runtime dependency documentation.
- Smoke checklist for packaged builds.

Acceptance proof:

- Packaged app starts on each target platform.
- App loads a real external site.
- App can restart and restore session state.
- DevTools/remote debug policy matches release configuration.
- Package output is ignored or stored only in the intended release artifact path.

Out of scope:

- Auto-update channel, unless the selected stack makes it low-risk to add here.

## P8: Servo Engine Spike

Status: optional research track.

Objective:

- Determine whether a Rust-native rendering engine path is feasible for this product after the platform-WebView shell is stable.

Research questions:

- Can Servo be embedded with the needed input, focus, clipboard, media, permissions, and rendering hooks?
- Can it support the sites the product actually needs?
- What compatibility gaps appear compared with platform WebViews?
- Can it coexist behind the same React/Rust command model?

Required source artifacts:

- Separate spike crate or branch-local prototype.
- Compatibility report.
- Decision record comparing Servo against the platform-WebView shell.

Acceptance proof:

- Prototype opens a window and renders at least one external page.
- Input, scrolling, navigation, and resize work.
- Compatibility report lists pass/fail sites and missing APIs.

Exit criteria:

- Promote Servo only if the product specifically requires a Rust browser engine and the compatibility gaps are acceptable.
- Otherwise keep Servo as research and continue with the platform-WebView shell.

## Cross-Phase Test Gates

Run these gates as they become available:

```bash
bun run --cwd "server-launcher/03-platform-runtime/69. Browser" typecheck
bun run --cwd "server-launcher/03-platform-runtime/69. Browser" build
cargo check --manifest-path "server-launcher/03-platform-runtime/69. Browser/rust-shell/Cargo.toml"
cargo test --manifest-path "server-launcher/03-platform-runtime/69. Browser/rust-shell/Cargo.toml"
```

P0 combined gate:

```bash
bun run --cwd "server-launcher/03-platform-runtime/69. Browser" p0:check
```

Future native gate:

```bash
bun run --cwd "server-launcher/03-platform-runtime/69. Browser" build
cargo run --manifest-path "server-launcher/03-platform-runtime/69. Browser/rust-shell/Cargo.toml"
```

The future native gate is not complete until it opens a desktop window with trusted chrome and native child WebViews.

## Open Decisions

- Raw WRY/TAO vs Tauri for the desktop host.
- Whether to promote the browser to a first-class workspace package.
- SQLite vs structured files for app-owned browser data.
- Profile directory layout.
- Download directory policy.
- DevTools availability in internal and packaged builds.
- Whether extension support means custom app plugins or compatibility with existing browser extension APIs.
