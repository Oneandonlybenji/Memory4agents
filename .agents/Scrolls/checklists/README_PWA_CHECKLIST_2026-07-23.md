---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/README-PWA.md
source-basename: README-PWA.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/README_PWA_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# README_PWA — execution checklist

Source report: `README-PWA.md` (`.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/README-PWA.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** 🌟 Ethereal Browser - Progressive Web App — sections: Repository Navigation; Folder Contents Snapshot; 🚀 Quick Start; 📁 PWA Files Created; ✨ Features Included; 🎨 Customization; 📱 Installation Instructions for Users; 🔧 Troubleshooting.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/README-PWA.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Icons created (all 8 sizes)
- [ ] Icons placed in `/public/icons/` folder
- [ ] Deployed to HTTPS
- [ ] Manifest loads without errors
- [ ] Service worker registers successfully
- [ ] Install prompt appears (wait 3 seconds)
- [ ] App works offline after first visit
- [ ] Lighthouse PWA score 90+

### Phase 3 — Repository Navigation

- [ ] Assess & close: Folder path: `roadmap/push-to-project/69. Browser/src/app`.

### Phase 4 — Folder Contents Snapshot

- [ ] Assess & close: `components/`: UI components or shared rendering helpers.
- [ ] Assess & close: `public/`: static assets served directly by this workspace.

### Phase 5 — 🚀 Quick Start

- [ ] Assess & close: Right-click each icon and save to `/public/icons/` folder
- [ ] Assess & close: Or create your own icons at the required sizes
- [ ] Assess & close: Push to GitHub
- [ ] Assess & close: Enable Pages in repository settings
- [ ] Assess & close: Visit your deployed URL
- [ ] Assess & close: Open DevTools (F12) → Application tab
- [ ] Assess & close: ✅ Manifest loaded
- [ ] Assess & close: ✅ Service worker active

### Phase 6 — ✨ Features Included

- [ ] Assess & close: ✅ **Installable** - Add to home screen/desktop
- [ ] Assess & close: ✅ **Offline Support** - Works without internet
- [ ] Assess & close: ✅ **Auto Updates** - Seamless background updates
- [ ] Assess & close: ✅ **App Shortcuts** - Quick actions from icon
- [ ] Assess & close: ✅ **Native Feel** - Runs in standalone window
- [ ] Assess & close: ✅ **Cross-Platform** - Windows, Mac, iOS, Android

### Phase 7 — 📱 Installation Instructions for Users

- [ ] Assess & close: Open the app in Chrome/Edge
- [ ] Assess & close: Click the install icon (⊕) in the address bar
- [ ] Assess & close: Click "Install"
- [ ] Assess & close: Find in Start Menu or pin to Taskbar
- [ ] Assess & close: Open in Chrome/Edge/Safari
- [ ] Assess & close: Click install icon or File → Add to Dock
- [ ] Assess & close: Launch from Dock or Applications
- [ ] Assess & close: Open in Safari

### Phase 8 — 🔧 Troubleshooting

- [ ] Assess & close: Ensure you're on HTTPS
- [ ] Assess & close: Check browser console for errors
- [ ] Assess & close: Verify manifest.json has no errors
- [ ] Assess & close: Make sure icons exist in correct path
- [ ] Assess & close: Check `/public/sw.js` is accessible
- [ ] Assess & close: Verify HTTPS is enabled
- [ ] Assess & close: Hard refresh (Ctrl+Shift+R)
- [ ] Assess & close: Check DevTools → Application → Service Workers

### Phase 9 — 🎯 Lighthouse Audit

- [ ] Assess & close: Open DevTools (F12)
- [ ] Assess & close: Go to Lighthouse tab
- [ ] Assess & close: Select "Progressive Web App"
- [ ] Assess & close: Click "Generate Report"
- [ ] Assess & close: Fix any issues reported
- [ ] Assess & close: Performance: 90+
- [ ] Assess & close: Accessibility: 90+
- [ ] Assess & close: Best Practices: 90+

### Phase 10 — 🎉 That's It!

- [ ] Assess & close: Generate icons
- [ ] Assess & close: Deploy to HTTPS hosting
- [ ] Assess & close: Share with users
- [ ] Assess & close: Enjoy the ethereal experience! ✨

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/README-PWA.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
