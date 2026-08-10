---
status: active
source-report: .agents/reports/platform-and-devops/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md
source-basename: SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026_06_29_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026_06_29 — execution checklist

Source report: `SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md` (`.agents/reports/platform-and-devops/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Server Launcher Agentic Browser VM Launch Plan — sections: Recommendation; What Exists Now; Changes Made; How To Launch It Today; Target Native Launch Model; VM Package Implications; Current Proof; Current Gaps.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/server-launcher-shell-ux-checklist-2026-06-21.md` — 24/47 done (51%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/server-launcher-cleanup-checklist-2026-06-17.md` — 33/41 done (80%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/server-launcher-p0-p1-p2-checklist-2026-06-12.md` — 22/34 done (65%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Recommendation

- [ ] Assess & close: create or connect to the Linux VM,
- [ ] Assess & close: start the WA-AAS server stack,
- [ ] Assess & close: expose a launcher runner command named **Agentic browser**,
- [ ] Assess & close: run the browser command inside the VM session,
- [ ] Assess & close: later open the native browser app once the Rust/WebView adapter exists.

### Phase 3 — What Exists Now

- [ ] Assess & close: tab state and navigation UI,
- [ ] Assess & close: `browser://` internal pages,
- [ ] Assess & close: `browser://agents`,
- [ ] Assess & close: a native shell bridge contract at `src/app/browser-shell.ts`,
- [ ] Assess & close: a native content mount point at `src/app/components/NativeWebviewSurface.tsx`,
- [ ] Assess & close: an iframe fallback when no native shell bridge exists.
- [ ] Assess & close: tab/session state,
- [ ] Assess & close: browser command enums,

### Phase 4 — Target Native Launch Model

- [ ] Assess & close: Choose the native shell adapter:
- [ ] Assess & close: **Recommended:** Rust WRY/TAO or Tauri, because the repo already has a Rust shell state contract.
- [ ] Assess & close: **Fast alternative:** Electron `WebContentsView`/`BrowserView`, because the server launcher is already Electron.
- [ ] Assess & close: Implement `window.__WA_AAS_BROWSER_SHELL__` in the trusted chrome WebView.
- [ ] Assess & close: Map `mountTabSurface({ tabId, url, elementId })` to native child WebView creation and sizing.
- [ ] Assess & close: Map `navigate`, `goBack`, `goForward`, `reload`, `stop`, and `setZoom` to the native WebView.
- [ ] Assess & close: Emit `snapshot`, `tab-created`, `tab-updated`, `tab-closed`, and `tab-activated` events back to React.
- [ ] Assess & close: Add an agent command bus with explicit operations:

### Phase 5 — VM Package Implications

- [ ] Assess & close: Node-compatible JS dependencies installed from `69. Browser/bun.lock`,
- [ ] Assess & close: a graphical session or browser to view `http://127.0.0.1:5174/`.
- [ ] Assess & close: https://v2.tauri.app/start/prerequisites/

### Phase 6 — Current Proof

- [ ] Assess & close: browser dependencies installed from the frozen lockfile,
- [ ] Assess & close: TypeScript passed,
- [ ] Assess & close: Vite production build passed,
- [ ] Assess & close: Rust `cargo check` passed,
- [ ] Assess & close: Rust tests passed: 6 passed,
- [ ] Assess & close: launcher runner core tests passed: 13 passed,
- [ ] Assess & close: root `browser:dev` forwarded `--host` and `--port` correctly,
- [ ] Assess & close: browser dev server returned HTTP `200 OK` on `http://127.0.0.1:5174/`.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
