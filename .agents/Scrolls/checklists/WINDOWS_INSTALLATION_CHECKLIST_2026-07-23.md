---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/app/components/controller/docs/source-app/WINDOWS_INSTALLATION.md
source-basename: WINDOWS_INSTALLATION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/WINDOWS_INSTALLATION_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# WINDOWS_INSTALLATION — execution checklist

Source report: `WINDOWS_INSTALLATION.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/app/components/controller/docs/source-app/WINDOWS_INSTALLATION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** 🎮 Gaming Accessories Showcase - Windows 11 Installation Guide — sections: Overview; 📋 Prerequisites; 🚀 Installation Methods; 🔧 Building for Production Deployment; ✨ Features After Installation; 🎯 App Features; 🔄 Updating the App; 🗑️ Uninstalling the App.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/app/components/controller/docs/source-app/WINDOWS_INSTALLATION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 📋 Prerequisites

- [ ] Assess & close: Windows 11 operating system
- [ ] Assess & close: Microsoft Edge browser (recommended) or Google Chrome
- [ ] Assess & close: Active internet connection for initial installation

### Phase 3 — 🚀 Installation Methods

- [ ] Assess & close: Open the app in Microsoft Edge
- [ ] Assess & close: Navigate to the `/public/icons/icon-generator.html` page in your browser
- [ ] Assess & close: Click "Download 192x192 Icon" and save it as `icon-192.png`
- [ ] Assess & close: Click "Download 512x512 Icon" and save it as `icon-512.png`
- [ ] Assess & close: Place both files in the `/public/icons/` folder of your project
- [ ] Assess & close: Open Command Prompt or PowerShell
- [ ] Assess & close: Navigate to your project directory:
- [ ] Assess & close: Install dependencies (if not already installed):

### Phase 4 — 🔧 Building for Production Deployment

- [ ] Assess & close: Upload the contents of the `dist` folder to your web hosting service
- [ ] Assess & close: Ensure your server is configured to serve the app over HTTPS (required for PWAs)
- [ ] Assess & close: Make sure all files in `/public` are accessible at the root of your domain
- [ ] Assess & close: Open Edge or Chrome
- [ ] Assess & close: Navigate to your deployed website URL
- [ ] Assess & close: Follow the installation steps from Method 1 or Method 2
- [ ] Assess & close: The app will be installed from the live website

### Phase 5 — 🎯 App Features

- [ ] Assess & close: **Interactive Gaming Devices:**
- [ ] Assess & close: Xbox Controller with clickable buttons and draggable analog sticks
- [ ] Assess & close: PS5 DualSense Controller with haptic feedback zones
- [ ] Assess & close: Full mechanical keyboard with programmable macro keys
- [ ] Assess & close: Gaming mouse with 12 macro buttons
- [ ] Assess & close: VR headset with controllers
- [ ] Assess & close: 3D glasses with haptic bracelet
- [ ] Assess & close: Racing wheel cockpit with steering and pedals

### Phase 6 — 🔄 Updating the App

- [ ] Assess & close: You'll see a prompt asking if you want to reload
- [ ] Assess & close: Click "OK" to update immediately
- [ ] Assess & close: Or close and relaunch the app later to apply updates

### Phase 7 — 🗑️ Uninstalling the App

- [ ] Assess & close: Open Windows Settings (Win + I)
- [ ] Assess & close: Go to "Apps" → "Installed apps"
- [ ] Assess & close: Find "Gaming Hub" or "Gaming Accessories Showcase"
- [ ] Assess & close: Click the three-dot menu and select "Uninstall"
- [ ] Assess & close: Open Edge
- [ ] Assess & close: Go to `edge://apps`
- [ ] Assess & close: Find your app
- [ ] Assess & close: Click the three-dot menu and select "Uninstall"

### Phase 8 — 🐛 Troubleshooting

- [ ] Assess & close: Make sure you're using HTTPS or localhost
- [ ] Assess & close: Check that the manifest.json file is properly configured
- [ ] Assess & close: Clear browser cache and reload the page
- [ ] Assess & close: Make sure the service worker registered successfully (check browser console)
- [ ] Assess & close: Try reinstalling the app
- [ ] Assess & close: Check that all resources are properly cached
- [ ] Assess & close: Manually check for updates by closing and reopening the app
- [ ] Assess & close: Clear the app cache in browser settings

### Phase 9 — 📞 Additional Resources

- [ ] Assess & close: **PWA Documentation:** https://web.dev/progressive-web-apps/
- [ ] Assess & close: **Microsoft Edge PWAs:** https://docs.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/
- [ ] Assess & close: **Service Workers:** https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API

### Phase 10 — 🎉 Enjoy Your Gaming Hub!

- [ ] Assess & close: Use landscape orientation
- [ ] Assess & close: Enable hardware acceleration in your browser settings (Edge/Chrome)
- [ ] Assess & close: Close other resource-intensive applications for smooth performance

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/src/app/components/controller/docs/source-app/WINDOWS_INSTALLATION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
