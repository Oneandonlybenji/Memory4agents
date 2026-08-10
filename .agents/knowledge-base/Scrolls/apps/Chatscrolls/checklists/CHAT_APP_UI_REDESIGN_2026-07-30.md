# Chat App UI Redesign Checklist

Created: 2026-07-30
Owner: Chat app
Scope: redesign the active Chat runtime surface so it visually aligns with the other WA-AAS workspace apps and improves desktop and mobile chat workflows.

## Working Contract

- [x] Read root repo instructions, placement rules, and UI/a11y/design-token guidance before editing.
- [x] Confirm Chat app ownership in `module-catalog.yml` and nearest `apps/chat-app/README.md`.
- [x] Check existing Chat checklist lanes for matching open UI redesign work before creating this checklist.
- [x] Inspect the active Chat runtime components and identify the route/layout surface to edit.
- [x] Inspect sibling app UI patterns for workspace chrome, panels, density, responsive behavior, and token usage.
- [x] Implement the redesigned Chat desktop layout.
- [x] Implement the redesigned Chat mobile layout.
- [x] Preserve existing Chat behavior, data state, actions, accessibility names, and keyboard/focus affordances.
- [x] Run focused Chat verification and record results here.

## Verification Log

- `bun run --cwd apps/chat-app/src/app lint` passed. Existing warnings remain in `hooks/useWebrtcCall.ts`, `logic/voiceConversation.ts`, and `logic/webrtcSignal.ts` for optional-chain cleanup.
- `bun --no-install biome lint apps/chat-app/chat_components/ChatHeader.tsx apps/chat-app/chat_components/Sidebar.tsx apps/chat-app/chat_components/ChatApp.tsx --only=a11y` passed.
- `bun run --cwd apps/chat-app/src/app check-types` passed.
- `bun run --cwd apps/chat-app/src/app build` passed after the final responsive header changes.
- `bun run quality:app-style-contracts` passed for 11 apps.
- `bun run quality:accessible-tokens` passed for the shared semantic token pairs.
- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` reported `apps/chat-app` with 0 debt files and 0 debt findings; a direct raw-token scan of `apps/chat-app/src/style/app.css` also returned no matches.
- `git diff --check -- apps/chat-app/chat_components/ChatHeader.tsx apps/chat-app/chat_components/Sidebar.tsx apps/chat-app/chat_components/ChatApp.tsx apps/chat-app/src/style/app.css .agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_UI_REDESIGN_2026-07-30.md` passed.
- Playwright Chromium rendered the live Chat route at `http://127.0.0.1:3301/chat/?lab=true&seed=true` for `1440x900` desktop and `390x844` mobile. Screenshots were written to `output/playwright/chat-redesign-desktop.png` and `output/playwright/chat-redesign-mobile.png`; the local dev server showed a transient Next dev compile badge while also proving the redesigned runtime shell rendered.
- `bun run quality:shell-css` is not green in this checkout because of an unrelated existing App Shell CSS ownership violation: `libraries/platform/app-shell/src/style/sandbox` is not a manifest-owned style directory.
- `bun run quality:design-tokens -- --check --fail-on-debt` is not green globally because the repo has 8 existing debt files with 21 findings outside this Chat stylesheet.
- `bun run check:repo-structure` is not green globally because the checkout has existing `.turbo` local-generated artifacts and tracked paths with whitespace; the reported failures were not in the edited Chat UI files.
- `bun run quality:boundaries` is unavailable in this checkout (`Script not found "quality:boundaries"`).

## Live Rollout Log

- [x] Confirm the active deployment path for Chat and the private deploy config without exposing secrets.
  - `apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.sh` exists and parses through `linode-preflight.sh --updates`.
  - `linode-preflight.sh --updates` passed with 0 failures and 2 warnings: `LINODE_DATABASE_URL` is not set directly, and `REMOTE_USER` resolves to `root`.
- [x] Run a Chat deploy dry-run and confirm the plan targets the Chat app update path.
  - `bash apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh --dry-run --chat-app` selected `Frontends: chat-app`, `Backend: false`, `Remote build targets: libraries/platform/ui apps/chat-app`, `Restart frontend: true`, and `Restart backend: false`.
  - Deployment safety note: `deploy-all.sh` syncs the repository root with `rsync -avz --delete`, so a real push from this checkout would also sync unrelated dirty worktree changes unless the deploy source is isolated.
- [ ] Push the Chat UI update to the configured live target.
- [ ] Verify the live `/chat` route after deploy and record route/browser evidence.

## Docker Rollout Log

- [x] Confirm the active Docker Chat service and mount provenance.
  - `docker compose -f launch/compose.apps.yaml ps chat` shows `wa-aas-chat` running on `127.0.0.1:3001->3001/tcp`.
  - `docker inspect wa-aas-chat` shows `/workspace` bind-mounted from this checkout and `apps_chat_next` mounted at `/workspace/apps/chat-app/.next`.
- [x] Rebuild and seed the Chat Docker runtime artifact.
  - `bun --no-install scripts/dev/seed-next-volumes.mjs --rebuild chat` rebuilt `apps/chat-app/src/app`, seeded `apps_chat_next`, restarted `wa-aas-chat`, and reported `chat 401 LIVE`.
  - The first `bun run frontend:rebuild-restart chat` build completed, but Docker still served the older named `.next` volume; the `seed-next-volumes.mjs --rebuild chat` path is the successful Docker rollout.
- [x] Verify the running Docker container is serving the new build.
  - `docker exec wa-aas-chat ... /workspace/apps/chat-app/.next/BUILD_ID` returned `3XrgBGhn0YUuwsJQtFRkI`, and `.next/static` is present.
  - `curl http://127.0.0.1:3001/chat/` returned `HTTP/1.1 200 OK` with Next assets under `/chat/_next/static/...` and build id `3XrgBGhn0YUuwsJQtFRkI`.
  - `curl http://127.0.0.1:3001/chat/api/backend/session/check` returned `401 Unauthorized`, proving the Docker Chat proxy reaches the live backend and no browser session is attached to the direct Chat port.
- [x] Capture the browser-level Docker limitation.
  - Playwright against `http://127.0.0.1:3001/chat/?lab=true&seed=true` loaded the production Docker route, but production-mode Chat ignores lab query flags and renders the expected sign-in-required fallback without a WA-AAS session. Authenticated browser proof remains required to verify the redesigned in-app shell through Docker.
