# Legal Cross-App Agreement Intake - 2026-08-03

Scope: ingest pasted agreement details into the Legal app and sync agreement-derived records to Projects, Finance, CRM, and Creative without exposing sensitive clause text in checklist notes.

- [x] Confirm owning modules for Legal, Projects, Finance, CRM, and Creative.
- [x] Check current worktree scope for pre-existing app and contract edits.
- [x] Parse pasted agreements into structured records: parties, effective dates, deliverables, revenue, relationship/account context, campaign/creative needs, and legal clauses.
- [x] Add or write Legal agreement records through the existing Legal contract surface.
- [x] Sync deliverables and milestones to the Projects app.
- [x] Sync agreement revenue to the Finance app.
- [x] Sync counterparty and relationship context to the CRM app.
- [x] Sync campaign creative requirements/assets to the Creative app.
- [x] Run focused validation for changed data/contracts and report proof without quoting sensitive agreement text.
  - Passed: five focused app-local sync tests for Legal, Projects, Finance, CRM, and Creative.
  - Passed: `bun run check-types` in Legal, Finance, and Creative.
  - Caveat: Projects `check-types` fails on pre-existing workflow/probe/design-system import errors outside this sync.
  - Caveat: CRM `check-types` was stopped after running silently for several polling intervals; the CRM focused sync test passed.
  - Passed: touched-file `git diff --check`.

## Intake 2 - Keystroke Lock revenue-share agreement

Scope: ingest the pasted Keystroke Lock partnership marketing and revenue-share agreement into the same cross-app surfaces, preserving the existing `project-keystroke-lock` identity from the Project Management app evidence.

- [x] Confirm existing Keystroke Lock identity and avoid duplicate project/client keys.
- [x] Add Legal agreement records for parties, clauses, missing signature details, and approval gates.
- [x] Sync agreement deliverables and launch tasks to the Projects app under `project-keystroke-lock`.
- [x] Sync revenue-share tracking to Finance without recognizing unreported sales.
- [x] Sync Keystroke Lock company, source, offer, niche, agreement, and channel context to CRM.
- [x] Sync campaign creative requirements/assets to the Creative app.
- [x] Run focused validation for the Keystroke Lock sync and update verification notes.
  - Passed: focused app-local sync tests for Legal, Projects, Finance, CRM, and Creative, now covering both Quantum Matrix and Keystroke Lock agreement records.
  - Passed: `bun run check-types` in Legal, Finance, and Creative.
  - Caveat: Projects `check-types` was stopped after running silently for multiple polling intervals; the Projects focused sync test passed.
  - Caveat: CRM `check-types` timed out after 60 seconds with no diagnostics; the CRM focused sync test passed.
  - Passed: tracked-file `git diff --check`.

## Intake 3 - Reusable `bun run doc entry` command

Scope: turn the cross-app agreement intake process into a repeatable root command that creates a Legal-owned checklist and machine-readable intake manifest before app seed/offline data is patched.

- [x] Add a root `doc` command with an `entry` subcommand.
- [x] Generate a dry-run preview by default and write checklist/manifest files only with `--write`.
- [x] Store generated checklist Markdown and intake JSON in Legal Scrolls-owned paths.
- [x] Document the command in the repo tooling docs and Legal Scrolls README.
- [x] Add tests for argument parsing, dry-run output, write output, and root command dispatch.
- [x] Run focused validation and update verification notes.
  - Passed: `bun test scripts/tools/doc.test.mjs`.
  - Passed: `bun run doc entry --slug smoke-doc-entry --client "Smoke Client" --title "Smoke Agreement" --revenue-summary "10% of reported sales" --json`.
  - Passed: `bun run doc entry -- --slug smoke-doc-entry-dash --client "Smoke Client" --title "Smoke Agreement" --json`.
  - Passed: JSON parse check for `package.json` and `scripts/script-metadata.json`.
  - Passed: touched-file `git diff --check`.
  - Caveat: `bun run quality:scripts:inventory:check` and `bun run check:repo-structure` were stopped after running silently for multiple polling intervals.

## Intake 4 - Stearns and Oak referral fee agreement

Scope: ingest the pasted Stearns and Oak referral fee agreement through the repeatable doc-entry path, then sync the agreement-derived records into Legal, Projects, Finance, CRM, and Creative.

- [x] Generate the `doc-entry-stearns-oak-referral-fee` checklist and JSON manifest with `bun run doc entry --write`.
- [x] Add Legal agreement records for company/finder parties, referral-fee clauses, missing Finder fields, and approval gates.
- [x] Sync finder deliverables, introduction tracking, prior-relationship notice gate, and payout ledger to Projects.
- [x] Sync referral-fee revenue tracking to Finance without recognizing unclosed/unreceived proceeds.
- [x] Sync Stearns and Oak company, signer contact, source, offer, niche, agreement, and referral channels to CRM.
- [x] Sync referral introduction creative requirements/assets to Creative.
- [x] Run focused validation and update verification notes.

Validation notes:
- PASS: `bun test legal-cross-app-agreement-sync.test.ts` from `apps/legal-app/src/app`.
- PASS: `bun test agreement-deliverables-sync.test.ts` from `apps/project-management-app/src/app`.
- PASS: `bun test data/agreement-revenue-sync.test.ts` from `apps/finance-app/src/app`.
- PASS: `bun test ../features/crm-core/offline-data-agreement-sync.test.ts` from `apps/crm-app/src/app`.
- PASS: `bun test data/agreement-campaign-sync.test.ts` from `apps/creative-app/src/app`.
- PASS: `bun run check-types` from Legal, Finance, and Creative.
- PASS: `bun -e "JSON.parse(await Bun.file('.agents/knowledge-base/Scrolls/apps/Legalscrolls/tools/doc-entry/stearns-oak-referral-fee.json').text())"`.
- PASS: `git diff --check` for touched files.
- CAVEAT: `timeout 120 bun run check-types` from `apps/project-management-app/src/app` and `apps/crm-app/src/app` timed out with SIGTERM before returning a typecheck result.
- CAVEAT: Package-level typecheck attempts expanded to the broader workspace and surfaced unrelated existing failures in shared packages plus a sandbox-blocked Gradle download, so they were stopped and were not used as agreement-sync proof.
