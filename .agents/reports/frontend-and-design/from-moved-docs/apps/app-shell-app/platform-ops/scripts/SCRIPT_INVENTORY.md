# Script Inventory

Generated: 2026-04-30T12:51:02.556Z

This inventory is the command catalog for repo-authored scripts in platform-ops scope. For failure handling, use the
[TROUBLESHOOTING_CHECKLIST.md](./TROUBLESHOOTING_CHECKLIST.md).

## Root Package Commands

## Repo Script Files

### [scripts/config](config/README.md)

- [README.md](config/README.md)
- [browser-mutation.test.ts](config/browser-mutation.test.ts)
- [browser-mutation.ts](config/browser-mutation.ts)
- [offline-mode.spec.ts](config/offline-mode.spec.ts)
- [offline-runtime.test.ts](config/offline-runtime.test.ts)
- [offline-runtime.ts](config/offline-runtime.ts)
- [ports.mjs](config/ports.mjs)
- [ports.test.ts](config/ports.test.ts)

### [scripts/db](db/README.md)

- [README.md](db/README.md)
- [apply-local-data-targets.mjs](db/apply-local-data-targets.mjs)
- [crm-schema-smoke.mjs](db/crm-schema-smoke.mjs)
- [generate-schema-packs.mjs](db/generate-schema-packs.mjs)
- [migration-doctor.mjs](db/migration-doctor.mjs)
- [sync-schema-packs.mjs](db/sync-schema-packs.mjs)

### [scripts/deploy](deploy/README.md)

- [README.md](deploy/README.md)
- [SECRET_ROTATION.md](deploy/SECRET_ROTATION.md)
- [deploy-all.sh](deploy/deploy-all.sh)
- [deploy.js](deploy/deploy.js)
- [deploy.local.example.sh](deploy/deploy.local.example.sh)
- [deploy.local.sh](deploy/deploy.local.sh)
- [migrate-postgres-to-linode.sh](deploy/migrate-postgres-to-linode.sh)
- [provision-vps.sh](deploy/provision-vps.sh)
- [rsync-excludes.txt](deploy/rsync-excludes.txt)
- [user-testing-runbook.md](deploy/user-testing-runbook.md)

### [scripts/dev](dev/README.md)

- [README.md](dev/README.md)
- [backup-cold-data.mjs](dev/backup-cold-data.mjs)
- [cache-clean.mjs](dev/cache-clean.mjs)
- [check-local-runtime.mjs](dev/check-local-runtime.mjs)
- [clean-all-projects.sh](dev/clean-all-projects.sh)
- [clear-dev-ports.mjs](dev/clear-dev-ports.mjs)
- [dev-stack-config.mjs](dev/dev-stack-config.mjs)
- [dev-with-linode-db.mjs](dev/dev-with-linode-db.mjs)
- [doctor-machine.mjs](dev/doctor-machine.mjs)
- [focus-workspace.mjs](dev/focus-workspace.mjs)
- [port-guard.mjs](dev/port-guard.mjs)
- [ports.mjs](dev/ports.mjs)
- [print-urls.mjs](dev/print-urls.mjs)
- [qa-frontend-stack.mjs](dev/qa-frontend-stack.mjs)
- [run-dev-stack.mjs](dev/run-dev-stack.mjs)
- [run-static-server.mjs](dev/run-static-server.mjs)
- [send-test-email.mjs](dev/send-test-email.mjs)
- [send-warmup-email.mjs](dev/send-warmup-email.mjs)
- [setup-local-machine.sh](dev/setup-local-machine.sh)
- [smoke-runtime.mjs](dev/smoke-runtime.mjs)
- [start-frontend-stack.mjs](dev/start-frontend-stack.mjs)
- [start-redpanda.mjs](dev/start-redpanda.mjs)
- [tail-shell-stack-logs.mjs](dev/tail-shell-stack-logs.mjs)
- [wsl-optimizer.mjs](dev/wsl-optimizer.mjs)

### [scripts/e2e](e2e/README.md)

- [README.md](e2e/README.md)
- [app-shell-master.spec.ts](e2e/app-shell-master.spec.ts)
- [calendar-integration-smoke.spec.ts](e2e/calendar-integration-smoke.spec.ts)
- [chat-smoke.spec.ts](e2e/chat-smoke.spec.ts)
- [creative-create.spec.ts](e2e/creative-create.spec.ts)
- [creative-smoke.spec.ts](e2e/creative-smoke.spec.ts)
- [crm-launch.spec.ts](e2e/crm-launch.spec.ts)
- [finance-smoke.spec.ts](e2e/finance-smoke.spec.ts)
- [offline-mode.spec.ts](e2e/offline-mode.spec.ts)
- [project-management-smoke.spec.ts](e2e/project-management-smoke.spec.ts)
- [sandbox-smoke.spec.ts](e2e/sandbox-smoke.spec.ts)

### [scripts/import](import/README.md)

- [README.md](import/README.md)
- [run-import-packs.mjs](import/run-import-packs.mjs)

### [scripts/quality](quality/README.md)

- [README.md](quality/README.md)
- [agent-hardening-check.cjs](quality/agent-hardening-check.cjs)
- [check-accessible-tokens.mjs](quality/check-accessible-tokens.mjs)
- [check-backend-sitemap.mjs](quality/check-backend-sitemap.mjs)
- [check-content-schemas.mjs](quality/check-content-schemas.mjs)
- [check-crm-launch-readiness.mjs](quality/check-crm-launch-readiness.mjs)
- [check-device-surfaces.mjs](quality/check-device-surfaces.mjs)
- [check-memory.mjs](quality/check-memory.mjs)
- [check-objects.mjs](quality/check-objects.mjs)
- [check-readme-links.mjs](quality/check-readme-links.mjs)
- [check-repo-structure.mjs](quality/check-repo-structure.mjs)
- [check-scripts.mjs](quality/check-scripts.mjs)
- [check-secret-hygiene.mjs](quality/check-secret-hygiene.mjs)
- [content-schema-changelog.mjs](quality/content-schema-changelog.mjs)
- [generate-niche-client-optimization-report.mjs](quality/generate-niche-client-optimization-report.mjs)
- [run-app-qa.mjs](quality/run-app-qa.mjs)
- [run-qa-fast.mjs](quality/run-qa-fast.mjs)
- [run-qa.mjs](quality/run-qa.mjs)
- [run-wcag-audit.mjs](quality/run-wcag-audit.mjs)
- [script-inventory.mjs](quality/script-inventory.mjs)
- [smoke-subapp-responsive.mjs](quality/smoke-subapp-responsive.mjs)
- [smoke-workspace-routes.mjs](quality/smoke-workspace-routes.mjs)
- [sync-tool-readmes.mjs](quality/sync-tool-readmes.mjs)
- [validate-chat-webhook-contract.mjs](quality/validate-chat-webhook-contract.mjs)

### [scripts/shared](shared/README.md)

- [README.md](shared/README.md)
- [page-view-helpers.mjs](shared/page-view-helpers.mjs)
- [process-utils.mjs](shared/process-utils.mjs)
- [script-descriptions.mjs](shared/script-descriptions.mjs)
- [workspace-map.mjs](shared/workspace-map.mjs)

### [scripts/testing](testing/README.md)

- [README.md](testing/README.md)
- [playwright.app-shell.config.ts](testing/playwright.app-shell.config.ts)
- [playwright.calendar.config.ts](testing/playwright.calendar.config.ts)
- [playwright.chat.config.ts](testing/playwright.chat.config.ts)
- [playwright.creative-create.config.ts](testing/playwright.creative-create.config.ts)
- [playwright.creative.config.ts](testing/playwright.creative.config.ts)
- [playwright.crm.config.ts](testing/playwright.crm.config.ts)
- [playwright.finance.config.ts](testing/playwright.finance.config.ts)
- [playwright.offline.config.ts](testing/playwright.offline.config.ts)
- [playwright.projects.config.ts](testing/playwright.projects.config.ts)
- [playwright.sandbox.config.ts](testing/playwright.sandbox.config.ts)
- [run-e2e-all.mjs](testing/run-e2e-all.mjs)
- [test-changed.mjs](testing/test-changed.mjs)

## Workspace Package Scripts

## Local Script Directories
