---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/QUICK-REFERENCE.md
source-basename: QUICK-REFERENCE.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/QUICK_REFERENCE_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# QUICK_REFERENCE — execution checklist

Source report: `QUICK-REFERENCE.md` (`.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/QUICK-REFERENCE.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ⚡ Quick Reference Card — sections: 🚀 Super Quick Start; 📚 Documentation Quick Links; 📁 Important Files; 🛠️ Essential Commands; ✅ Pre-Deployment Checklist; 🎯 Icon Sizes Required; 🌐 Installation Instructions; 🔧 DevTools Checks.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/QUICK-REFERENCE.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Icons generated (8 files)
- [ ] Icons in `/public/icons/`
- [ ] Deployed to HTTPS
- [ ] Service worker active
- [ ] Manifest valid
- [ ] Install prompt appears

### Phase 3 — 🚀 Super Quick Start

- [ ] Assess & close: Open /public/icons/icon-generator.html → Download icons
- [ ] Assess & close: vercel deploy → Deploy to web
- [ ] Assess & close: Visit URL → Install app → Done!

### Phase 4 — 🌐 Installation Instructions

- [ ] Assess & close: Open in Chrome/Edge
- [ ] Assess & close: Click install icon (⊕) or wait for prompt
- [ ] Assess & close: Click "Install"
- [ ] Assess & close: Open in Chrome/Edge/Safari
- [ ] Assess & close: Click install icon or File → Add to Dock
- [ ] Assess & close: Click "Add"
- [ ] Assess & close: Open in Safari
- [ ] Assess & close: Share → Add to Home Screen

### Phase 5 — 🎯 Testing Workflow

- [ ] Assess & close: npm run dev → Test locally
- [ ] Assess & close: Deploy to HTTPS → Test installation
- [ ] Assess & close: Install on device → Test offline
- [ ] Assess & close: Run Lighthouse → Check scores
- [ ] Assess & close: Share with users → Monitor usage

### Phase 6 — 💡 Pro Tips

- [ ] Assess & close: Test on multiple browsers
- [ ] Assess & close: Use incognito for fresh install
- [ ] Assess & close: Check console for errors
- [ ] Assess & close: Run Lighthouse audit
- [ ] Assess & close: Test offline mode
- [ ] Assess & close: Verify on real devices

### Phase 7 — 🚀 Deploy Flow

- [ ] Assess & close: Generate icons
- [ ] Assess & close: Deploy to HTTPS
- [ ] Assess & close: Test in DevTools
- [ ] Assess & close: Install on device
- [ ] Assess & close: Verify offline
- [ ] Assess & close: Run Lighthouse
- [ ] Assess & close: Share with users!

### Phase 8 — ⚡ Emergency Troubleshooting

- [ ] Assess & close: Uninstall app from device
- [ ] Assess & close: Clear browser cache
- [ ] Assess & close: Hard refresh (Ctrl+Shift+R)
- [ ] Assess & close: Reinstall
- [ ] Assess & close: DevTools → Application → Service Workers
- [ ] Assess & close: Click "Unregister"
- [ ] Assess & close: Hard refresh
- [ ] Assess & close: Reload page

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/QUICK-REFERENCE.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
