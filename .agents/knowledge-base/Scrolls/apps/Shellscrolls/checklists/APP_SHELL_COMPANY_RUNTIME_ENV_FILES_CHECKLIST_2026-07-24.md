# App Shell Company Runtime Env Files Checklist - 2026-07-24

Scope: make every committed runtime env template bucket enterable from the App Shell Company menu, while keeping saved values masked and server-side.

## Rows

- [x] Backend storage and API are org-scoped, permission-gated, encrypted on write, masked on read, and covered by RLS.
- [x] Company Settings exposes Runtime Env Files for `env/dev.env.example`, `env/prod.env.example`, `/etc/wa-aas/backend.env`, `/etc/wa-aas/frontend.env`, and `deploy.local.sh`.
- [x] Env-file field definitions match the committed source templates.
- [~] Shell/API type checks and focused tests pass.

## Evidence

- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanyRuntimeEnv{Controller,Service,Repository,Models}.kt` adds `/backend/company-settings/runtime-env-files` list/save/clear endpoints, requires `organization:update` or `membership:manage`, encrypts values with `IntegrationSecretCipher`, and only returns masked saved status.
- `services/chat/chat-gateway/src/main/resources/db/migration/platform/V307__create_company_runtime_env_values.sql` creates the org-scoped runtime env value table with allowed file IDs, encrypted-value storage, indexes, update trigger, and RLS select/insert/update/delete policies.
- `apps/app-shell-app/src/app/components/backend/CompanySettingsPanel.tsx` adds the Company Settings Runtime Env Files editor with file picker, search, masked saved-state badges, per-variable value fields, save entered values, refresh, reset, and clear-file actions.
- `apps/app-shell-app/src/app/data/runtime-env-files.ts` exposes all five committed env-file buckets; `bun test apps/app-shell-app/src/app/data/runtime-env-files.test.ts` passed with 1 test and 5 source-template parity assertions.
- `node_modules/.bin/biome check apps/app-shell-app/src/app/data/runtime-env-files.ts apps/app-shell-app/src/app/data/runtime-env-files.test.ts apps/app-shell-app/src/app-shell/settings/features/company/api.ts apps/app-shell-app/platform/app-shell/src/settings/features/company/api.ts` passed.
- `./gradlew --no-daemon --no-build-cache -Dorg.gradle.parallel=false -Dkotlin.compiler.execution.strategy=in-process -Dkotlin.incremental=false -Dksp.incremental=false :app-shell:compileKotlin` passed from `services/chat/chat-gateway`.
- `bun run security:secrets` passed: high-confidence secret scan passed.
- `bun run quality:shell-routes` and `bun run quality:shell-manifest` passed.
- Broad checks still have unrelated baseline failures: `bun run --cwd apps/app-shell-app/src/app check-types`, `bun run --cwd libraries/platform/app-shell check-types`, and `bun run --cwd apps/app-shell-app/platform/app-shell check-types` fail on existing missing packages/aliases and unrelated app-shell/sandbox errors; `bun run check:repo-structure` fails on existing `.turbo` generated artifacts and tracked whitespace paths; `bun run quality:shell-boundaries` fails on existing generated `apps/project-management-app/public/scrolls-task-index.json` source-path violations.
