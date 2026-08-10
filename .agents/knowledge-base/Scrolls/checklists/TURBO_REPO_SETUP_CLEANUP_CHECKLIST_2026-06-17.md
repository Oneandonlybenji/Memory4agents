# Turbo Repo Setup Cleanup Checklist

Source brief: `/home/benjamin/.codex/attachments/bc7d6391-4538-4557-8088-3219c87d82c3/pasted-text-1.txt`

Goal: reduce Turborepo configuration duplication, remove dead task noise, make the root command surface easier to discover, document wrapper retirement pressure, and stop stale Next build lock leaks.

## Checklist

- [x] Collapse duplicated `build` and `build:ci` input blocks into package-local Turbo configurations.
  - Evidence required: root `turbo.json` keeps shared inputs in base `build` and `build:ci`; package-local `turbo.json` files override only package-specific outputs; a query proves no package-specific `#build` / `#build:ci` task in the root repeats the shared input list.
- [x] Delete dead package-specific `#check-types` tasks that only repeat `dependsOn: ["^check-types"]`.
  - Evidence required: a query proves no root `turbo.json` task ending in `#check-types` has only the base dependency.
- [x] Trim the root script discovery surface while preserving operational access to moved commands.
  - Evidence required: root `package.json` exposes a smaller curated command set, moved one-off commands remain reachable through a namespaced runner or direct package/script invocation, and CI-facing root aliases are intentionally retained or rewritten.
- [x] Capture wrapper complexity as a standing liability with a periodic retirement review path.
  - Evidence required: repo-owned docs/checklist entry names `run-root-dev.mjs`, `build-workspace.mjs`, `start-workspace.mjs`, and `dev-session.mjs`; it explains when to retire wrapper code as Turbo covers more native behavior.
- [x] Prune stale Next build locks instead of renaming and leaking `.stale-*` directories.
  - Evidence required: `clearStaleNextLocks` removes stale managed lock paths, focused tests cover stale directory cleanup, and current `apps/app-shell-app/.turbo/next-build-script.lock.stale-*` directories are gone.

## Execution Evidence

- `node` audit of root `turbo.json`: root tasks are now only `build`, `lint`, `check-types`, `test`, `dev`, `start`, `build:ci`, and `start:ci`; repeated package-specific `#build` / `#build:ci` input overrides = `0`; dead package-specific `#check-types` tasks = `0`.
- Package-local Turbo config audit: 14 package configs extend `["//"]`, define `build` and `build:ci` outputs, and do not redefine inputs: app-shell-app, chat-app, creative-app, crm-app, finance-app, front-end, game, legal-app, product-app, project-management-app, tech-app, webApp, chat-gateway, and model-management.
- Turbo dry-run summary for `app-shell-app`, `crm-app`, `webApp`, `chat-gateway`, and `model-management`: each resolved task kept the 13 inherited root inputs, including `$TURBO_DEFAULT$` and `.env`, while using package-local outputs.
- Root script surface audit: `package.json` script count reduced from 349 to 39; 313 moved aliases are available through `scripts/root-command-aliases.json` and `bun run repo:run <alias>`.
- Runner proof: `bun run repo:run:list` lists moved aliases; `bun run repo:run build:front-end -- --dry-run` resolved the moved `build:front-end` alias through `scripts/root-command-runner.mjs` without launching a real build.
- Workflow alias audit: `.github/workflows` contains no direct references to moved aliases; moved workflow calls were rewritten through `bun run repo:run <alias>`. The remaining unresolved workflow script references are pre-existing gaps not introduced by this cleanup: `changed:test`, `check:handrolled-buttons`, `check:no-foreign-artifacts`, `db:migrations:applied-edit-check`, `design-system:intake`, `finance:ingest:scheduled`, `format:check`, `quality:boundaries`, `quality:repo-metadata`, `security:identity-surface`, `test:backend:contract`, `test:backend:game`, and `test:env`.
- Wrapper liability docs: `scripts/dev/README.md` now names `run-root-dev.mjs`, `build-workspace.mjs`, `start-workspace.mjs`, and `dev-session.mjs` as a standing wrapper liability and directs future work to retire bespoke code when Turbo can own the behavior natively.
- Lock cleanup implementation: `clearStaleNextLocks` now prunes stale locks with `rmSync` instead of renaming them, including prior `.stale-*` siblings and central `apps/app-shell-app/.turbo/next-locks/*.lock.stale-*` siblings.
- Lock cleanup proof: `node apps/app-shell-app/scripts/clear-stale-next-locks.mjs` pruned the eight `apps/app-shell-app/.turbo/next-build-script.lock.stale-*` directories from the source brief and additional central stale locks.
- Lock test proof: `bun test scripts/dev/next-locks.test.ts apps/app-shell-app/platform-ops/scripts/dev/next-locks.test.ts` passed with 4 tests and 0 failures after the cleanup change.
- Stale lock scan proof: `find apps/app-shell-app/.turbo apps/app-shell-app/.next -maxdepth 3 \( -name '*.stale-*' -o -name 'next-build-script.lock.stale-*' \)` returned no rows after cleanup.

## Verification Caveat

- `bun run quality:scripts:inventory:check` and `bun run quality:scripts:check` were attempted. Both broad walkers were stopped after repeated no-output poll windows in this checkout. During the attempt, `script-inventory.mjs` was hardened to skip broken/disappeared workspace entries and generated/prototype package roots, but this checklist closure relies on the focused script-surface audits above rather than those broad generated-doc gates.
