# Tmp Folder Improvement Checklist

Last updated: 2026-06-17
Scope: repo-local `tmp/` in `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`
Closeout status: closed. Tmp cleanup, backup retention, reusable proof-tool promotion, public frontend route proof, and authenticated CRM UI runtime proof all have fresh local evidence.

## Phase 1 - Classify And Preserve Useful Artifacts

- [x] Inventory top-level `tmp/` contents and sizes.
- [x] Confirm `tmp/` is ignored by root `.gitignore`.
- [x] Classify `tmp/backups/main-postgres` as sensitive backup material, not generic scratch.
- [x] Classify `tmp/crm-ui-verify.cjs` as reusable CRM browser proof code.
- [x] Classify `tmp/front-end-design-audit` as stale but useful public-route screenshot evidence.
- [x] Classify `tmp/throttle-test-reports` as disposable copies because canonical throttle scripts already have report locations.
- [x] Classify `tmp/root-node_modules` as a stale dependency mirror that should not remain repo-local.
- [x] Record the work as this shared checklist instead of leaving the audit in chat only.

Phase 1 proof:

- `ls -la tmp` found: `backups`, `crm-ui-verify.cjs`, `front-end-design-audit`, `root-build.log`, `root-node_modules`, empty scratch dirs, and throttle reports.
- `tmp/backups/main-postgres/wa_aas_main_postgres_20260603T164356Z.dump.json` says `retentionDays: 7`, `createdAt: 2026-06-03T16:43:58.011Z`, `sizeBytes: 3141094`, and SHA-256 `594ba40702664fdc7e50fafc9a4c7b1262f61b7bd5e9f955391286c1fcf60a0b`.
- `.gitignore` contains `tmp/`, so accidental Git tracking is not the main risk.

## Phase 2 - Promote Reusable Proof Tools

- [x] Promote the CRM UI verifier from `tmp/crm-ui-verify.cjs` into a repo-owned quality script.
- [x] Add a root script alias for CRM UI runtime proof.
- [x] Verify the promoted CRM script with syntax/help checks.
- [x] Run the promoted CRM script against a live authenticated local runtime and attach fresh proof.
- [x] Promote the public frontend screenshot/status audit into a repo-owned quality script.
- [x] Add a root script alias for public route screenshot audit.
- [x] Verify the promoted public route audit with syntax/help checks.
- [x] Run the promoted public route audit against the current public frontend runtime and attach passing fresh proof.

Phase 2 proof:

- CRM runtime proof script: `services/App-Shell/platform-ops/scripts/quality/check-crm-ui-runtime.mjs`
- CRM root alias: `bun run quality:crm-ui-runtime`
- Public route audit script: `services/App-Shell/platform-ops/scripts/quality/audit-public-routes.mjs`
- Public route root alias: `bun run quality:public-routes:audit`
- Script aliases mirrored in both `package.json` and `launch/package.json`.
- Syntax checks passed:
  - `node --check services/App-Shell/platform-ops/scripts/quality/check-crm-ui-runtime.mjs`
  - `node --check services/App-Shell/platform-ops/scripts/quality/audit-public-routes.mjs`
- Package JSON parse check passed for `package.json` and `launch/package.json`.
- Help checks passed:
  - `bun scripts/quality/check-crm-ui-runtime.mjs --help`
  - `bun scripts/quality/audit-public-routes.mjs --help`
- Root alias help checks passed:
  - `bun run quality:crm-ui-runtime --help`
  - `bun run quality:public-routes:audit --help`
- CRM proof hardening added: the promoted checker can now obtain a default local test session through `--backend-origin`, `--login-email`, and `--login-password` when `--session-token` is omitted.
- CRM authenticated runtime proof:
  - Backend fix: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/MailConfiguration.kt` now avoids a Kotlin default constructor value on an `@Value` parameter, matching the local Micronaut/KSP convention already documented in nearby configuration classes.
  - Targeted backend compile: `env GRADLE_USER_HOME=/tmp/wa-aas-gradle/chat-gateway GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-build/chat-gateway BACKEND_BIND_HOST=127.0.0.1 MICRONAUT_SERVER_HOST=127.0.0.1 ./gradlew --console=plain --warning-mode=all :app-shell:classes` passed with `BUILD SUCCESSFUL in 4s`.
  - Backend runtime: `bun run --cwd services/chat/chat-gateway start` started Micronaut on `http://localhost:8080` after gateway compile.
  - Auth endpoint proof: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/session/check` returned `HTTP/1.1 401 Unauthorized`, proving the session route no longer 500s.
  - Login proof: `curl --max-time 8 --include --silent --show-error -X POST http://127.0.0.1:8080/backend/auth/login -H 'Content-Type: application/json' -H 'User-Agent: wa-aas-crm-ui-runtime' --data '{"email":"test@test.com","password":"test"}'` returned `HTTP/1.1 200 OK` and set `wa_aas_session`.
  - CRM server: `bun run --cwd apps/crm-app/src/app dev:raw` started Next on `http://localhost:3002`; after the first route compile, `curl --max-time 20 --silent --show-error --include http://127.0.0.1:3002/crm/` returned `HTTP/1.1 200 OK`.
  - CRM proof command: `bun run quality:crm-ui-runtime -- --base-url http://127.0.0.1:3002 --backend-origin http://127.0.0.1:8080 --route /crm/ --wait-ms 5000 --json`
  - CRM proof result: `ok: true`, `authSource: backend-login`, `loginStatus: 200`, `status: 200`, `loading: false`, `unable: false`, `hasCrmRecords: true`, `failedRequests: []`.
  - CRM proof artifacts: `test-results/crm-ui-runtime/crm-ui-runtime.json` and `test-results/crm-ui-runtime/crm-ui-runtime.png`.
- Public frontend restoration proof:
  - The expected `apps/customer-success-app` public source path is a broken/missing bind entry in this checkout, so the accessible runtime was restored at `apps/front-end/src/app`.
  - Added the routed Next app source under `apps/front-end/src/app` and a root `apps/front-end/next.config.ts` project config for Next runtime discovery.
  - Updated `scripts/dev/dev-stack-config.mjs` so the `front-end` unit points at `front-end/src/app` and `apps/front-end`.
  - Normalized root-mounted manifest apps in `createSubAppNextConfig` so manifest base path `/` becomes Next base path `""`.
  - Verification passed:
    - `node -e "const loadConfig=require('./node_modules/.bun/next@16.2.4+a0e5491535050b6b/node_modules/next/dist/server/config.js').default; loadConfig('development', process.cwd()+'/apps/front-end').then(c=>console.log(JSON.stringify({pageExtensions:c.pageExtensions, basePath:c.basePath}, null, 2))).catch(e=>{console.error(e); process.exit(1);});"` returned `pageExtensions: ["next.tsx","next.ts","next.jsx","next.js"]` and `basePath: ""`.
    - `bun test libraries/platform/app-shell/src/next/createSubAppNextConfig.test.ts` passed with `12 pass`, including root base-path normalization.
    - `bun run --cwd apps/front-end/src/app check-types` passed.
- Public route audit proof:
  - Server: `bun run --cwd apps/front-end/src/app dev:raw` on `http://localhost:3013`.
  - Smoke checks returned `HTTP/1.1 200 OK` for `http://127.0.0.1:3013/` and `http://127.0.0.1:3013/pricing`.
  - Audit command: `bun run quality:public-routes:audit -- --base-url http://127.0.0.1:3013 --viewport all --json`
  - Report: `test-results/public-route-audit/results.json`
  - Result: `ok: true`; all declared public routes returned `200` across desktop and mobile, screenshots were written to `test-results/public-route-audit`, and `failures: []`.

## Phase 3 - Backup And Retention Closure

- [x] Confirm whether the expired Postgres dump has an off-host copy or is safe to remove.
- [x] Add or verify a retention-prune path for `tmp/backups/main-postgres`.
- [x] Remove the expired dump only after retention proof or explicit approval.
- [x] Record the cleanup command and result here.

Phase 3 proof:

- Existing scheduled backup script: `services/App-Shell/platform-ops/scripts/dev/scheduled-main-postgres-backup.mjs`
- Root aliases already present: `bun run backup:scheduled`, `bun run backup:scheduled:plan`, and `bun run backup:scheduled:verify`.
- The script defaults to `tmp/backups/main-postgres`, `MAIN_POSTGRES_BACKUP_RETENTION_DAYS` or 7 days, implements `pruneExpiredArtifacts(artifactDir, retentionDays)`, and calls it during backup execution.
- `bun run backup:scheduled:plan` passed and resolved `tmp/backups/main-postgres` with `Retention days: 7` without touching Docker.
- Cron entry exists at `launch/cron/main-postgres-backup.cron` and writes logs to `tmp/backups/main-postgres/scheduled-backup.log`.
- `bun scripts/dev/scheduled-main-postgres-backup.mjs --skip-compose-up` passed against the local Postgres container and created a fresh verified dump:
  - Artifact: `tmp/backups/main-postgres/wa_aas_main_postgres_20260617T152846Z.dump`
  - Size: `54800005`
  - SHA-256: `928ccb289ddab527028eeb0fdd4d55db902e11ad5b72c902561dd6b34ff7b887`
  - Manifest: `tmp/backups/main-postgres/wa_aas_main_postgres_20260617T152846Z.dump.json`
  - Restore verification passed with `table_count=411`, `flyway_count=166`, and `verified=yes`.
  - Retention prune result: `pruned=2`.
- `find tmp/backups/main-postgres -maxdepth 1 -type f -printf '%p %s\n'` now shows only the fresh dump and manifest.
- No off-host backup copy was proven in this pass; removal was justified by the repo-owned 7-day local retention policy plus fresh restore verification.

## Phase 4 - Dependency Mirror And Scratch Cleanup

- [x] Identify why `tmp/root-node_modules` was created and whether current scripts still reference it.
- [x] Move any required dependency-cache behavior to documented `/tmp/wa-aas-*` or Bun cache paths.
- [x] Remove `tmp/root-node_modules` after confirming the app-shell install path and runtime still work.
- [x] Remove empty scratch directories such as `tmp/node_modules-test` and `tmp/game-physics-compile-stubs` after confirming no active process references them.
- [x] Remove stale throttle test copies once canonical report generation is rechecked.

Phase 4 discovery proof:

- `git grep` found no tracked references to `root-node_modules`, `node_modules-test`, `game-physics-compile-stubs`, `throttle-test-reports`, or `tmp/root-build.log` outside `tmp/`.
- `find tmp/node_modules-test tmp/game-physics-compile-stubs -type f -print` returned no files; `tmp/game-physics-compile-stubs` contains only empty package-directory scaffolding.
- No required dependency-cache behavior needed to move: current backend/Gradle evidence uses `/tmp/wa-aas-gradle`, and `git grep` found no repo-owned consumer of the repo-local `tmp/root-node_modules` mirror.
- App-shell runtime proof before cleanup: `docker logs --tail 120 wa-aas-app-shell` showed `App Shell dev proxy listening on http://0.0.0.0:3000`, Next ready on port `4000`, and `GET /login 200`.
- Canonical throttle proof:
  - `node services/App-Shell/repo-markdown-ingestor/scripts/usage-throttle.test.js` passed with `Usage throttle tests passed.`
  - Canonical reports exist in `.agents/Scrolls/reports/`: `spark53-usage-throttle.{json,md}`, `codex55-usage-throttle.{json,md}`, and `claude-model-usage-throttle.{json,md}`.
- Cleanup command:
  - `rm -rf tmp/root-node_modules tmp/node_modules-test tmp/game-physics-compile-stubs tmp/throttle-test-reports tmp/codex55-reserve-test-state.json tmp/claude-model-reserve-test-state.json tmp/spark53-reserve-test-state.json tmp/next-helper-build tmp/crm-ui-verify.cjs tmp/root-build.log tmp/front-end-design-audit`

## Phase 5 - Build Debt Follow-Up

- [x] Recheck the `tmp/root-build.log` failures with current focused build scopes.
- [x] Decide whether the historical missing `packages/app-shell/artifacts/Niches` warning still applies.
- [x] Decide whether the historical `__ROOT_BUILD_EXIT__=137` chat-gateway failure is still reproducible.
- [x] Replace the stale log with current build evidence or remove it as obsolete scratch.

Phase 5 proof:

- Current focused CRM build logs replaced the stale `tmp/root-build.log` evidence:
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-profile-crm-crm-app-1781711868175.json`
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-profile-crm-chat-gateway-1781712082601.json`
  - `apps/app-shell-app/.turbo/runtime/logs/build-workspace-build-profile-crm-app-shell-app-1781711695082.json`
- `rg -n 'Niches|BUILD SUCCESSFUL|__ROOT_BUILD_EXIT__|exited with code 137|chat-gateway|crm-app' ...` found no current `Niches` warning and no current `__ROOT_BUILD_EXIT__=137`.
- CRM app build completed through route output in `build-workspace-build-profile-crm-crm-app-1781711868175.json`; the remaining warning was the mirrored `motion.tsx` dynamic dependency warning.
- Chat gateway/backend build completed with `BUILD SUCCESSFUL in 8m 20s` and `14 actionable tasks: 14 executed`.
- The managed CRM dev run later reached `✓ Ready in 14.1s` and then exited with code `143`; that is a dev-runtime termination, not the historical build `137` failure.
- Stale `tmp/root-build.log` was removed as obsolete scratch during Phase 4 cleanup.

## Required Completion Evidence

- [x] Checklist file path: `.agents/knowledge-base/Scrolls/checklists/tmp-folder-improvement-checklist-2026-06-17.md`.
- [x] CRM UI proof command and result.
- [x] Public route audit command and result.
- [x] Backup retention decision and cleanup evidence.
- [x] Dependency mirror cleanup evidence.
- [x] Final `find tmp -maxdepth 2` or equivalent summary showing no unexplained repo-local scratch remains.

Final `tmp/` summary:

- `find tmp -maxdepth 3 -mindepth 1 -printf '%y %p %s\n'`:
  - `d tmp/backups 512`
  - `d tmp/backups/main-postgres 512`
  - `f tmp/backups/main-postgres/wa_aas_main_postgres_20260617T152846Z.dump 54800005`
  - `f tmp/backups/main-postgres/wa_aas_main_postgres_20260617T152846Z.dump.json 370`

Closeout verification:

- `rg -n '^\- \[ \]' .agents/knowledge-base/Scrolls/checklists/tmp-folder-improvement-checklist-2026-06-17.md` returned no unchecked checklist rows.
- `find tmp -maxdepth 4 -type f | sort` shows only the retained fresh Postgres dump and manifest under `tmp/backups/main-postgres`.
