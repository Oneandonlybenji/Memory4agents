# CRM All Pages Live Data Load - 2026-07-31

Scope: get the CRM app pages loading against the live backend/Postgres data path in the current `/030b405...` checkout, preserving existing dirty work and keeping source/test, backend/API, database, and browser proof separate.

Related:

- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md`

## Execution

- [x] Establish repo instructions, ownership, dirty-worktree baseline, and relevant prior CRM runtime notes.
- [x] Inventory current CRM routes/pages and classify which routes must render live data versus intentional unavailable/deferred states.
- [x] Verify current backend, database, session, and serving-process provenance for this checkout.
- [x] Fix page/data blockers found in the current CRM frontend or backend contract.
- [x] Run focused source checks for changed CRM app/service files.
- [x] Prove representative CRM pages load in-browser with live backend data and record any remaining blocked routes honestly.

## Evidence

- Source inventory: `bun run --cwd apps/crm-app surface:inventory -- --json --check` passed at `2026-07-31T10:09:07.721Z`; result has 149 manifest routes, 39 GA routes, 110 deferred routes, 0 unlisted manifest routes, and 0 production-scope IDs missing from the manifest.
- Type boundary: `bun run --cwd apps/crm-app check-types` passed after the CRM route/data/prefetch edits.
- Build: `bun run --cwd apps/crm-app build` passed after the production-scope promotion; Next generated the dynamic `/[[...path]]` route and `/_not-found`.
- Runtime provenance: current-checkout CRM production bundle served from `apps/crm-app` on `http://127.0.0.1:4309` via `next-server` PID `477550`; live backend was `wa-aas-backend` on `127.0.0.1:8080`, `healthy`, with unauthenticated `/backend/session/check` returning `401`. Backend container mount readback was `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a:/workspace`, so the runtime proof confirms this checkout's rebuilt frontend against the local live backend, not backend source changes from this checkout.
- Dashboard browser proof: `bun apps/app-shell-app/platform-ops/scripts/quality/check-crm-ui-runtime.mjs --base-url http://127.0.0.1:4309 --backend-origin http://127.0.0.1:8080 --route /crm?dataSource=backend --output-dir apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/runtime/dashboard-final --wait-ms 7000 --json` passed. Report: `apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/runtime/dashboard-final/crm-ui-runtime.json`; screenshot: `apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/runtime/dashboard-final/crm-ui-runtime.png`.
- Route browser proof: `bun apps/crm-app/scripts/check-crm-live-routes.mjs --base-url http://127.0.0.1:4309 --backend-origin http://127.0.0.1:8080 --output-dir apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/runtime/live-routes --wait-ms 7000 --json` passed for `dashboard`, `people-meetings`, and `sales-appointment-matrix`. Report: `apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/runtime/live-routes/crm-live-routes.json`; screenshots live beside it.
- Live routed CRM refresh: `bun --no-install scripts/dev/seed-next-volumes.mjs --rebuild crm` built the CRM production artifact with `NEXT_PUBLIC_BACKEND_ORIGIN=http://backend:8080`, seeded `apps_crm_next` with `BUILD_ID=UlFKaFT7x4cJPvFp5LdLw`, restarted `wa-aas-crm`, and verified `/backend/session/check` as `401 LIVE`. `docker compose -f launch/compose.apps.yaml up -d --no-deps --force-recreate crm` then recreated only `wa-aas-crm` from this checkout.
- Live routed CRM provenance: `docker inspect --format '{{.Name}} {{.State.Status}} {{.Config.WorkingDir}} {{/workspace mount}}' wa-aas-crm` read back `/wa-aas-crm running /workspace /mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`.
- Live routed CRM browser proof: `bun apps/crm-app/scripts/check-crm-live-routes.mjs --base-url http://127.0.0.1:3002 --backend-origin http://127.0.0.1:8080 --output-dir apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/live-app-final --wait-ms 10000 --no-screenshots --json` passed for `dashboard`, `people-meetings`, and `sales-appointment-matrix`; report: `apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/live-app-final/crm-live-routes.json`.
- Live shell-entry proof: `bun apps/crm-app/scripts/check-crm-live-routes.mjs --base-url http://127.0.0.1:3000 --backend-origin http://127.0.0.1:8080 --output-dir apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/live-shell-entry --route-id sales-appointment-matrix --wait-ms 10000 --no-screenshots --json` passed through the app-shell origin for `sales-appointment-matrix`; report: `apps/crm-app/scrolls/checklists/artifacts/crm-all-pages-live-data-load-2026-07-31/live-shell-entry/crm-live-routes.json`.
- Live data readback: browser and backend probes returned `source=postgres-crm`, snapshot `airtable-live-appzqSJLhgJjgAcxX-2026-07-27`, and counts including contacts `3638`, companies `12228`, properties `759`, locations `26675`, offers `107`, deals `15`.

## Notes

- `people-meetings` and `sales-appointment-matrix` are now production-scope routes, not extended-surface-only routes.
- Appointment Matrix no longer renders fixture lead-routing tabs; it derives ranked reps, quota attainment, open deals, and weighted pipeline from `/backend/crm/sales/leaderboard`.
- Global CRM workspace prefetch no longer fans out optional Twilio/telephony phone-number calls on every CRM page. Those provider-specific reads remain on the contact actions that need them.
- The routed CRM live app is `http://127.0.0.1:3002/crm`, and authenticated shell entry through `http://127.0.0.1:3000/crm/sales/appointment-matrix` reaches the refreshed routed app. `wa-aas-app-shell` and `wa-aas-backend` were not source-recreated from this checkout during this CRM-only push; the shell guards `/crm` with a login redirect when no session is present, while the refreshed routed CRM app is mounted from `/030b405...`.
- The live routed CRM proof ran with `--no-screenshots` because Chromium full-page screenshot capture timed out after the CRM refresh; the route proof still recorded authenticated rendered text, backend 200 responses, and absence of unavailable/loading states.
- Direct `bun test` of React-importing CRM app tests is still blocked in this checkout by the existing out-of-tree module resolution issue: `react/jsx-dev-runtime` and `lucide-react` fail to resolve when the tests are run directly from `apps/crm-app/src/app`. The wrapper typecheck, inventory check, build, and browser proofs above passed.
