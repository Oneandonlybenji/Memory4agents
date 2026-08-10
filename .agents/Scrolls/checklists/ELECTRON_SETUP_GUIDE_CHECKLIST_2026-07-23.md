---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/electron-setup-guide.md
source-basename: electron-setup-guide.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/ELECTRON_SETUP_GUIDE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ELECTRON_SETUP_GUIDE — execution checklist

Source report: `electron-setup-guide.md` (`.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/electron-setup-guide.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Converting to Windows 11 Desktop App — sections: Overview; Prerequisites; Step-by-Step Setup; Important Notes; Limitations; Support.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/electron-setup-guide.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Prerequisites

- [ ] Assess & close: Node.js installed (v18 or later)
- [ ] Assess & close: Git for version control
- [ ] Assess & close: Windows 11 for testing

### Phase 3 — Step-by-Step Setup

- [ ] Assess & close: `Ethereal Browser Setup 1.0.0.exe` (installer)
- [ ] Assess & close: Or unpacked version for testing

### Phase 4 — Important Notes

- [ ] Assess & close: The iframe-based web content display may need security configurations
- [ ] Assess & close: Consider implementing Content Security Policy (CSP)
- [ ] Assess & close: Be careful with `nodeIntegration` settings
- [ ] Assess & close: The app will support Windows 11's snap layouts
- [ ] Assess & close: Consider adding a custom title bar for better Windows 11 integration
- [ ] Assess & close: Enable Mica or Acrylic effects for native Windows 11 feel
- [ ] Assess & close: Get a code signing certificate
- [ ] Assess & close: Configure electron-builder with certificate details

### Phase 5 — Limitations

- [ ] Assess & close: The actual web browsing functionality (iframes) has security limitations
- [ ] Assess & close: Consider using `<webview>` tag instead of iframes in Electron
- [ ] Assess & close: Full browser features require chromium's BrowserView API

### Phase 6 — Support

- [ ] Assess & close: Electron documentation: https://www.electronjs.org/
- [ ] Assess & close: electron-builder: https://www.electron.build/

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/electron-setup-guide.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
