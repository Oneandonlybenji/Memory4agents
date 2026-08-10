# Yellow 1 Closeout Audit - 2026-07-22

Status: complete read-only scout; apply work not started

Audit checklist: [yellow-1-closeout-audit-2026-07-22.md](../../Scrolls/checklists/yellow-1-closeout-audit-2026-07-22.md)

Completion strategy: [YELLOW_1_COMPLETION_STRATEGY_2026-07-22.md](../../knowledge-base/Scrolls/strategies/YELLOW_1_COMPLETION_STRATEGY_2026-07-22.md)

Live completion checklist: [YELLOW_1_COMPLETION_EXECUTION_CHECKLIST_2026-07-22.md](../../Scrolls/checklists/YELLOW_1_COMPLETION_EXECUTION_CHECKLIST_2026-07-22.md)

## Scope and method

The canonical Codex RYG runner resolved the complete `Yellow 1 - active` snapshot:

```bash
bun run --cwd launch checklists:codex:yellow -- --target 1 --json
```

The snapshot contains 117 checklists. Every path was inspected read-only. Auditors read line-start non-complete markers, generated `Verification Follow-Up - Yellow Still` blocks, nearby proof notes, explicit blockers, and overlapping parent/child ownership. No source checklist checkbox was changed during this scout.

The runner snapshot is generated state, not a lock. During the audit, two source files moved ahead of the index:

- `AGENTS_DOCS_REORG_PHASE_5.md`: runner `12 done / 16 open`; live `23 done / 5 open`.
- `app-page-hydration-index-checklist-2026-07-21.md`: runner `5 done / 1 open`; live `6 done / 0 open`.

The runner snapshot totals remain the comparison baseline below. Current-source totals at the audit boundary were 2,477 done and 3,533 open.

## Executive finding

Yellow 1 should not be executed as a 117-checklist implementation swarm. The fastest honest closeout starts by repairing evidence verification, then dispositioning overlaps, then running focused implementation and runtime batches.

| Metric | Snapshot |
| --- | ---: |
| Yellow 1 checklists | 117 |
| Done rows | 2,465 |
| Open rows | 3,545 |
| Completion | 41.0% |
| Estimated Codex tokens | 30,913,000 |
| Estimated total model tokens | 46,758,000 |

| Ease | Checklists | Done | Open | Share of Yellow 1 open |
| ---: | ---: | ---: | ---: | ---: |
| 5 | 25 | 272 | 60 | 1.7% |
| 4 | 24 | 252 | 151 | 4.3% |
| 3 | 28 | 446 | 444 | 12.5% |
| 2 | 22 | 621 | 663 | 18.7% |
| 1 | 18 | 874 | 2,227 | 62.8% |

The 40 ease-1/2 checklists carry 2,890 open rows, or 81.5% of Yellow 1. The 49 ease-4/5 checklists carry only 211 open rows, but many of those are runtime blockers or deliberate ownership dispositions rather than easy implementation.

## Highest-leverage problem: verifier-generated yellow work

The refresh added 1,226 `Verification Follow-Up - Yellow Still` rows across 88 checklists. Those rows are 34.6% of all Yellow 1 open work.

| Verification shape | Checklists | Index-open rows | Generated recheck rows | Other open rows observed |
| --- | ---: | ---: | ---: | ---: |
| Follow-up only | 36 | 316 | 316 | 0 |
| Mixed follow-up and real backlog | 52 | 2,405 | 910 | 1,490 |
| No generated follow-up | 29 | 824 | 0 | 812 |

Thirty-six checklists are yellow only because the verifier could not mechanically validate already-checked rows. Another 21 mixed checklists have five or fewer substantive rows after generated follow-ups are separated; together, these 57 checklists have only 52 substantive rows beyond the evidence-recheck layer.

The mechanical cause is narrow evidence context:

- `verify.js` reads only the checkbox row text into each verification item; it does not attach indented evidence or proof immediately below the row.
- Checked rows such as “run focused verification and record evidence” therefore become `Unknown` even when the next bullets contain exact commands, paths, and passing output.
- The `launch` wrapper has a second path-proof defect: `launch/` contains its own `repo.manifest.json` and `module-catalog.yml`, so verifier root discovery stops there. Root `.agents/...` evidence is then reported `Missing`; `--code-root ..` changes term-search scope but not path-evidence resolution.
- `index.js` treats checked `Missing` or `Unknown` results as unresolved and writes a new open follow-up block.
- Checking a generated follow-up by itself is not durable because the next refresh ignores the generated block, re-evaluates the original row, and can recreate the follow-up.

Recommended P0 correction:

1. Extend checklist parsing to attach bounded indented evidence/proof lines to the owning checkbox item.
2. Make wrapper/root resolution explicit so the launch alias verifies paths against the outer repository root, or add a dedicated `--repo-root` argument used by both checklist and evidence resolution.
3. Preserve a strict rule: nested text is useful verification context, not automatic success. Existing paths and exact successful command evidence can yield `verified` or `probable`; vague prose remains `unknown`.
4. Add regression fixtures for a checked row with an existing root `.agents` path through the launch wrapper, a checked row with a passing command/evidence child, a vague checked row, and a generated follow-up block.
5. Dry-run the verifier against the 36 follow-up-only files, apply only evidence-backed fixes, and refresh after the batch.

If all 1,226 rechecks are eventually proved or correctly dispositioned, Yellow 1 open count falls from 3,545 to 2,319 without pretending that the remaining implementation/runtime work is complete.

## Closeout lane assignment

| Primary lane | Checklists | Meaning |
| --- | ---: | --- |
| Verify-only | 40 | Implementation is recorded complete or nearly complete; rerun exact proof and make evidence verifier-readable. |
| Bounded local implementation | 3 | A small, local source/docs fix remains before proof. |
| Large local implementation | 18 | Genuine feature, backend, migration, or fleet-wide implementation remains. |
| Runtime or external blocked | 29 | Needs mounted runtime, browser, provider, secret, DNS, deploy, device, or approval proof. |
| Security or data proof | 4 | Needs restricted-role, cross-tenant, RLS, DB, or retention/decision proof. |
| Superseded or overlap | 23 | Parent/child duplication, declined ownership, dead mirrors, or an umbrella that should close through focused owners. |

## Recommended execution order

### Wave 0 - stabilize evidence and the live index

1. Fix or augment verifier evidence association before mass checkbox edits.
2. Reconcile the two live/index drifted files.
3. Convert informational markers such as `[i]` to prose and explicitly disposition stale `[~]` blockers when evidence proves they are obsolete.
4. Do not refresh repeatedly while concurrent checklist edits are still landing.

### Wave 1 - verification-first closures

Run one checklist at a time:

```bash
bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/verify.js --checklist .agents/Scrolls/checklists/<file>.md --path-only
```

Run that command from the repository root until Phase 0 repairs the launch-wrapper root-resolution defect.

Then run the checklist's focused tests/build/runtime command, add exact evidence to the originating checked row, and allow the checklist manager to apply only verified edits. Highest-return starting points:

- `all-apps-tools-data-model-improvement-checklist-2026-07-17.md`: 113 generated rechecks; checklist declares the program complete.
- `bun-build-all-scope-drift-elimination-checklist-2026-06-30.md`: 27 generated rechecks and no genuine open implementation row.
- `tool-folder-launchpad-integration-checklist-2026-07-04.md`: 42 generated rechecks plus one unrelated broad typecheck baseline.
- `starter-template-backport-checklist-2026-07-21.md`: 24 generated rechecks.
- `design-system-consumption-drift-spark-checklist-2026-07-21.md`: 17 generated rechecks.
- `windows-desktop-media-organizer-checklist-2026-07-15.md`: 11 generated rechecks.
- Lead Caravan popup, smart-fields, survey-experience, motion, messaging, asset, and page-index checklists: focused site tests/builds and exact artifact paths already exist.
- Route, navigation, notification, hotkey, page, and site indexes: rerun the owner generator/check command and verify artifact counts/links.

### Wave 2 - disposition overlap before implementation

- Finish `AGENTS_DOCS_REORG_PHASE_5.md`; close Phase 4 as superseded/folded after the five live Phase 5 rows pass.
- Treat `backend-hydration-conversion-checklist-2026-07-21.md` as the parent campaign, not another per-page implementation queue.
- Start hydration disposition with shard 15 (all 18 rows are native-app port candidates), then shards 01 and 08 (dead/duplicate mirrors), followed by shards 10 and 12 (mostly native-owner redirects).
- Resolve deliberately `DECLINED` Product, Chat, CRM, Creative, and Projects port rows through owner transfer or explicit no-op disposition. Do not create unrelated APIs just to check them.
- Keep `repo-wide-improvement`, `REPO_ROUTING_COMPLETION`, shared-primitives, RBAC/RLS, and CTO checklists as umbrella acceptance surfaces; implementation should close in their focused owner lanes.

### Wave 3 - bounded local fixes

- `AGENTS_DOCS_REORG_PHASE_5.md`: merge residual `.agents/apps` lanes, update references, regenerate the index and memory.
- `crm-competitor-research-enrichment-2026-07-16.md`: fix the Drizzle company mirror and current `module-catalog.yml` path, then compile and prove a live round-trip.
- `PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md`: execute one approval/OAuth/SLA/email-in feature at a time with contracts and build proof.

### Wave 4 - focused implementation programs

Do not mix these into a quick-close worker:

- CRM Account Play/MEDDPICC, pipeline, and deferred-route programs.
- Backend hydration pages that genuinely lack an owning backend contract.
- Notifications, pixel/event instrumentation, loading experience, Chat intent/tool routing, game title studio, and the Windows desktop seven-phase roadmap.
- Project Management Kotlin test generation and strict quality/coverage gates.

Each requires a selected checklist, Git lane/worktree, model budget, owner-specific implementation, and local proof before checkbox changes.

### Wave 5 - runtime, provider, and security proof

Keep these open until the exact lane is available:

- Square keys/webhooks/Apple Pay/real-device charges and refunds.
- Figma PAT/OAuth secret-store provisioning.
- SOPS recovery ownership, branch protection, DR restore, RTO/RPO, and recurring drills.
- Cross-tenant and wrong-owner API/DB/browser matrices for RBAC/RLS.
- Public host/share-token/DNS/Lighthouse/Search Console/Bing evidence.
- Exact Docker bind-mount and rebuilt-container proof for app/site runtime claims.
- Production promotion, telemetry, provider configuration, and approved synthetic/customer data.

## Work-family concentration

| Family | Checklists | Done | Open | Completion |
| --- | ---: | ---: | ---: | ---: |
| Backend hydration | 23 | 349 | 684 | 33.8% |
| CRM | 5 | 182 | 610 | 23.0% |
| Other/cross-cutting | 13 | 396 | 382 | 50.9% |
| Platform and shell | 16 | 355 | 329 | 51.9% |
| Lead Caravan and sites | 23 | 427 | 325 | 56.8% |
| Desktop organizer | 2 | 73 | 307 | 19.2% |
| Projects, game, and experience | 7 | 113 | 245 | 31.6% |
| Observability, events, and notifications | 3 | 102 | 231 | 30.6% |
| Creative and design system | 8 | 180 | 159 | 53.1% |
| Security, RBAC, RLS, and DR | 5 | 152 | 155 | 49.5% |
| Indexes, routing, and docs | 12 | 136 | 118 | 53.5% |

## Complete 117-checklist coverage

Each runner-resolved path appears exactly once below.

### Verify-only - 40

- `.agents/Scrolls/checklists/leadcaravan-design-reference-improvements-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-popup-designs-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-smart-fields-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-survey-experience-variation-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcarvan-home-redesign-motion-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcarvan-niche-pages-improvement-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/CREATIVE_APP_GENERATED_CODE_USABILITY_AUDIT_2026-07-21.md`
- `.agents/Scrolls/checklists/leadcarvan-page-index-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-site-asset-generation-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-site-asset-audit-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-high-traffic-messaging-2026-07-21.md`
- `.agents/Scrolls/checklists/index-site-command-2026-07-21.md`
- `.agents/Scrolls/checklists/creative-menu-sidebar-layout-fix-2026-07-21.md`
- `.agents/Scrolls/checklists/standalone-sites-routing-index-2026-07-16.md`
- `.agents/Scrolls/checklists/success-product-legal-tech-game-page-index-2026-07-16.md`
- `.agents/Scrolls/checklists/route-index-master-refresh-2026-07-16.md`
- `.agents/Scrolls/checklists/pixel-and-event-instrumentation-index-audit-2026-07-17.md`
- `.agents/Scrolls/checklists/notifications-apps-tools-index-2026-07-16.md`
- `.agents/Scrolls/checklists/app-hotkey-index-2026-07-16.md`
- `.agents/Scrolls/checklists/all-apps-tools-data-model-index-2026-07-16.md`
- `.agents/Scrolls/checklists/chat-crm-projects-finance-creative-page-index-2026-07-16.md`
- `.agents/Scrolls/checklists/sandbox-to-app-page-index-2026-07-16.md`
- `.agents/Scrolls/checklists/app-shell-navigation-classification-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/site-breakdown-figma-output-checklist-2026-07-16.md`
- `.agents/mcp/figma/backlog/figma/checklists/creative-competitive-ads-to-figma-tool-2026-07-16.md`
- `.agents/Scrolls/checklists/roadmap-script-status-checklist-2026-07-15.md`
- `.agents/Scrolls/checklists/bun-start-backend-mapping-checklist-2026-07-03.md`
- `.agents/Scrolls/checklists/tool-launch-scaffold-execution-checklist-2026-07-20.md`
- `.agents/Scrolls/checklists/docker-tools-sites-up-checklist-2026-07-19.md`
- `.agents/Scrolls/checklists/landing-page-builder-ds-gap-closure-2026-07-11.md`
- `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/windows-desktop-media-organizer-checklist-2026-07-15.md`
- `.agents/Scrolls/checklists/design-system-consumption-drift-spark-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md`
- `.agents/Scrolls/checklists/workspace-frame-capability-adoption-checklist-2026-07-20.md`
- `.agents/Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md`
- `.agents/Scrolls/checklists/all-apps-tools-data-model-improvement-checklist-2026-07-17.md`
- `.agents/Scrolls/checklists/bun-build-all-scope-drift-elimination-checklist-2026-06-30.md`
- `.agents/Scrolls/checklists/tool-folder-launchpad-integration-checklist-2026-07-04.md`
- `.agents/mcp/figma/backlog/figma/checklists/projects-figma-comments-integration-checklist-2026-07-12.md`

### Bounded local implementation - 3

- `.agents/Scrolls/checklists/PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md`
- `.agents/Scrolls/checklists/crm-competitor-research-enrichment-2026-07-16.md`
- `.agents/Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_5.md`

### Large local implementation - 18

- `.agents/Scrolls/checklists/game-title-studio-catalog-checklist.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-app-shell-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-20-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md`
- `.agents/Scrolls/checklists/mirrored-components-finalization-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md`
- `.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md`
- `.agents/Scrolls/checklists/project-management-kotlin-generation-checklist-2026-07-22.md`
- `.agents/Scrolls/checklists/pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md`
- `.agents/Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md`
- `.agents/Scrolls/checklists/notifications-improvement-execution-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md`
- `.agents/Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md`
- `.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/windows-desktop-media-organizer-full-7-phase-checklist-2026-07-16.md`

### Runtime or external blocked - 29

- `.agents/Scrolls/checklists/local-container-shell-chrome-repair-2026-07-20.md`
- `.agents/Scrolls/checklists/leadcaravan-animations-gallery-upgrade-2026-07-20.md`
- `.agents/Scrolls/checklists/leadcarvan-survey-field-tiers-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/postgres-only-app-table-data-sources-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-03-app-shell-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-18-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-02-app-shell-2026-07-21.md`
- `.agents/Scrolls/checklists/sites-animation-improvements-2026-07-11.md`
- `.agents/Scrolls/checklists/sandbox-route-runtime-verification-2026-07-16.md`
- `.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md`
- `.agents/Scrolls/checklists/yoursolarinfo-six-upgrades-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/chat-projects-membership-gate-checklist-2026-07-18.md`
- `.agents/Scrolls/checklists/leadcarvan-surveys-improvement-2026-07-18.md`
- `.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md`
- `.agents/Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md`
- `.agents/Scrolls/checklists/EXPERIENCE_INTELLIGENCE_PLATFORM_PHASE_2.md`
- `.agents/Scrolls/checklists/EXPERIENCE_INTELLIGENCE_PLATFORM_PHASE_1.md`
- `.agents/Scrolls/checklists/careers-hiring-and-pm-reporting-checklist-2026-07-18.md`
- `.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md`
- `.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md`
- `.agents/Scrolls/checklists/SQUARE_SDK_COMPLETION_CHECKLIST_2026-07-07.md`
- `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md`
- `.agents/Scrolls/checklists/cto-move-3-protection-drills-checklist.md`
- `.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md`
- `.agents/Scrolls/checklists/wa-aas-public-page-best-practices-completion-checklist.md`
- `.agents/Scrolls/checklists/app-shell-launchpad-observability-admin-logs-2026-07-21.md`
- `.agents/Scrolls/checklists/cto-move-1-live-serving-topology-checklist.md`
- `.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md`

### Security or data proof - 4

- `.agents/Scrolls/checklists/snapshot-consumption-hardening-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/rbac-apps-tools-remediation-checklist-2026-07-17.md`
- `.agents/Scrolls/checklists/security-improvement-checklist-2026-06-06.md`
- `.agents/Scrolls/checklists/rbac-rls-resource-ownership-checklist.md`

### Superseded or overlap - 23

- `.agents/Scrolls/checklists/app-page-hydration-index-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-crm-app-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-product-app-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-project-management-app-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-creative-app-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-port-chat-app-2026-07-21.md`
- `.agents/Scrolls/checklists/tools-page-ownership-index-2026-07-16.md`
- `.agents/Scrolls/checklists/leadcarvan-creative-builder-index-matrix-2026-07-21.md`
- `.agents/Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_4.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-01-app-shell-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-10-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-08-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/SHARED_APP_PRIMITIVES_GAP_CHECKLIST_2026-07-20.md`
- `.agents/Scrolls/checklists/backend-hydration-conversion-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-15-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/REPO_ROUTING_COMPLETION_CHECKLIST_2026-07-17.md`
- `.agents/Scrolls/checklists/leadcarvan-seo-guides-checklist-2026-07-21.md`
- `.agents/Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md`

## Completion gate for an apply batch

A checklist leaves Yellow 1 only when its owning proof lane is complete:

1. Current source or implementation exists in the exact checkout.
2. Focused tests/type/build checks pass, or the residual failure is owned elsewhere and does not gate the checklist's stated acceptance criteria.
3. Runtime/browser/API/DB/provider/deployed proof is collected when the row requires it.
4. Original checklist rows contain verifier-readable evidence; generated follow-up rows are not blindly checked.
5. Declined/superseded/optional work has an explicit owner or accepted no-op disposition.
6. `bun run checklists:refresh` completes and the regenerated Markdown/JSON classify the file correctly.

## Recommended next action

Authorize a focused Yellow 1 apply batch for the verification-first lane, beginning with the smallest P0 files and the verifier evidence-context regression. Keep runtime/provider/security work and large implementation programs in separate Git lanes with their own proof budgets.
