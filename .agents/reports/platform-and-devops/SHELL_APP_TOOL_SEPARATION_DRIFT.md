# Shell, App, and Tool Separation Drift Report

Status: generated source/configuration snapshot
Contract: `launch/shell-app-tool-boundaries.json` (version 1)
Generator: `services/App-Shell/scripts/tools/shell-app-tool-drift.mjs`
Strategy: `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`

This report keeps shell hosting, product-app ownership, and bounded tool
lifecycles separate. It is source/configuration proof, not runtime or browser
proof.

## Summary

| Surfaces | Apps | Tools | Errors | Warnings | Review |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 56 | 13 | 42 | 0 | 41 | 69 |

Boundary debt inputs: 460 exact cross-app baseline entry/entries (1 point to missing source files) and 3 layer allowlist entry/entries. New violations remain enforced by the focused boundary guards.

## Responsibility contract

| Surface | Owns | Must not own |
| --- | --- | --- |
| Shell | global navigation and chrome<br>authentication and session entry<br>onboarding and entitlement gates<br>workspace route registration and proxying<br>cross-app command discovery<br>shared loading, error, and accessibility policy | app-domain workflow implementations<br>app-domain persistence or business rules<br>tool-specific mutable product data<br>direct imports of service implementation code |
| App | domain routes and user workflows<br>domain presentation and app-local state<br>domain API adapters and generated contract consumption<br>app-specific readiness and lifecycle policy | global shell chrome or authentication<br>another app's source tree<br>service implementation imports<br>unreviewed cross-app persistence |
| Tool | one bounded operator or end-user task<br>its launch, runtime, and promotion metadata<br>local-only state when explicitly declared<br>handoff to the owning app or backend contract | global shell policy<br>an undeclared domain database<br>copied app or service implementations<br>a second canonical route or catalog |

## Allowed interactions

| From → to | Allowed | Forbidden |
| --- | --- | --- |
| `site` → `brand-profile-and-shell` | validated brand-profile authoring<br>generated standalone CSS and JSON projections<br>public auth, checkout, and onboarding handoff | runtime imports from apps or services<br>frontend-only account entitlement mutation<br>copied per-app niche catalogs |
| `account-brand-profile` → `shell-app-tool` | allowlisted semantic token overrides<br>approved asset and typography references<br>versioned voice and presentation metadata | raw arbitrary CSS injection<br>component implementation replacement<br>app-local copies of account brand truth |
| `shell` → `app` | registry metadata<br>manifest-derived routes<br>proxy/readiness contracts<br>public shell SDK or UI packages | domain component imports<br>domain persistence ownership |
| `app` → `shell` | published shell SDKs<br>generated contracts<br>registry declarations<br>HTTP route handoff | app-shell source-path imports<br>global authentication reimplementation |
| `app` → `app` | shared libraries or contracts<br>backend APIs<br>events<br>shell commands or route handoff | direct sibling-app imports<br>shared mutable app-local state |
| `shell-or-app` → `tool` | catalog or route launch<br>explicit embedding contract<br>typed input and result handoff | silent ownership transfer<br>tool-local secrets in browser code |
| `tool` → `app-or-service` | generated contracts<br>authenticated backend APIs<br>reviewable artifacts<br>documented promotion | direct app or service implementation imports<br>undeclared writes to product data |

## Surface drift

| Surface | Source | Errors | Warnings | Review | Checklist draft |
| --- | --- | ---: | ---: | ---: | --- |
| `shell:shell` | `apps/app-shell-app` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/shell.md` |
| `app:chat` | `apps/chat-app` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/chat.md` |
| `app:creative` | `apps/creative-app` | 0 | 0 | 2 | `.agents/reports/checklists/shell-app-tool-separation/apps/creative.md` |
| `app:crm` | `apps/crm-app` | 0 | 0 | 0 | `.agents/reports/checklists/shell-app-tool-separation/apps/crm.md` |
| `app:desktop-media-organizer` | `apps/desktop` | 0 | 0 | 0 | `.agents/reports/checklists/shell-app-tool-separation/apps/desktop-media-organizer.md` |
| `app:finance` | `apps/finance-app` | 0 | 0 | 3 | `.agents/reports/checklists/shell-app-tool-separation/apps/finance.md` |
| `app:front-end` | `apps/front-end` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/front-end.md` |
| `app:game` | `apps/game-app` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/game.md` |
| `app:legal` | `apps/legal-app` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/legal.md` |
| `app:mobile-app` | `apps/app-shell-app/mobile-app` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/mobile-app.md` |
| `app:product` | `apps/product-app` | 0 | 0 | 1 | `.agents/reports/checklists/shell-app-tool-separation/apps/product.md` |
| `app:projects` | `apps/project-management-app` | 0 | 0 | 0 | `.agents/reports/checklists/shell-app-tool-separation/apps/projects.md` |
| `app:success` | `apps/customer-success-app` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/apps/success.md` |
| `app:tech` | `apps/tech-app` | 0 | 0 | 3 | `.agents/reports/checklists/shell-app-tool-separation/apps/tech.md` |
| `tool:agent-builder` | `tool/agent-builder` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/agent-builder.md` |
| `tool:ai-studio` | `tool/ai-studio` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/ai-studio.md` |
| `tool:airtable-crm-sync` | `tool/airtable-crm-sync` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/airtable-crm-sync.md` |
| `tool:airtable-intake` | `tool/airtable-intake` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/airtable-intake.md` |
| `tool:camera` | `tool/camera` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/camera.md` |
| `tool:characters` | `tool/characters` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/characters.md` |
| `tool:creative-builder` | `tool/creative-builder` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/creative-builder.md` |
| `tool:crypto-analyzer` | `tool/crypto-analyzer` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/crypto-analyzer.md` |
| `tool:currency-commodities` | `tool/currency-commodities` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/currency-commodities.md` |
| `tool:dev` | `tool/dev` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/dev.md` |
| `tool:direct-mail` | `tool/direct-mail` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/direct-mail.md` |
| `tool:event-management` | `tool/event-management` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/event-management.md` |
| `tool:finance` | `tool/finance` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/finance.md` |
| `tool:front-end` | `tool/front-end` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/front-end.md` |
| `tool:game` | `tool/game` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/game.md` |
| `tool:hiring-signal-monitor` | `tool/hiring-signal-monitor` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/hiring-signal-monitor.md` |
| `tool:hook-test` | `tool/hook-test` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/hook-test.md` |
| `tool:housing-analyzer` | `tool/housing-analyzer` | 0 | 1 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/housing-analyzer.md` |
| `tool:lead-scoring` | `tool/lead-scoring` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/lead-scoring.md` |
| `tool:macro-recorder` | `tool/macro-recorder` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/macro-recorder.md` |
| `tool:metahuman-studio` | `tool/metahuman-studio` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/metahuman-studio.md` |
| `tool:micro-app-template` | `tool/micro-app-template` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/micro-app-template.md` |
| `tool:personal-workbench` | `tool/personal-workbench` | 0 | 0 | 3 | `.agents/reports/checklists/shell-app-tool-separation/tools/personal-workbench.md` |
| `tool:prototype-library` | `tool/prototype-library` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/prototype-library.md` |
| `tool:prototype-previews` | `tool/prototype-previews` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/prototype-previews.md` |
| `tool:resolve-cli` | `tool/resolve-cli` | 0 | 1 | 0 | `.agents/mcp/davinci/backlog/from-reports/shell-app-tool-separation-resolve-cli.md` |
| `tool:roadmap` | `tool/roadmap` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/roadmap.md` |
| `tool:sandbox-apps` | `tool/sandbox-apps` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/sandbox-apps.md` |
| `tool:screen-recording` | `tool/screen-recording` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/screen-recording.md` |
| `tool:shell-apps` | `tool/shell-apps` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/shell-apps.md` |
| `tool:short-key` | `tool/short-key` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/short-key.md` |
| `tool:social-accounts` | `tool/social-accounts` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/social-accounts.md` |
| `tool:space-man` | `tool/space-man` | 0 | 0 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/space-man.md` |
| `tool:tokeneyesyou-com` | `tool/tokeneyesyou-com` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/tokeneyesyou-com.md` |
| `tool:tool-workbench` | `tool/tool-workbench` | 0 | 0 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/tool-workbench.md` |
| `tool:trigger-links` | `tool/trigger-links` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/trigger-links.md` |
| `tool:ubuntu-server-access` | `tool/ubuntu-server-access` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/ubuntu-server-access.md` |
| `tool:utilities-status` | `tool/utilities-status` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/utilities-status.md` |
| `tool:video-editor` | `tool/video-editor` | 0 | 1 | 0 | `.agents/mcp/davinci/backlog/from-reports/shell-app-tool-separation-video-editor.md` |
| `tool:voice-assistant` | `tool/voice-assistant` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/voice-assistant.md` |
| `tool:workflow-builder` | `tool/workflow-builder` | 0 | 1 | 2 | `.agents/reports/checklists/shell-app-tool-separation/tools/workflow-builder.md` |
| `tool:world-builder` | `tool/world-builder` | 0 | 1 | 0 | `.agents/reports/checklists/shell-app-tool-separation/tools/world-builder.md` |

## Cleanup workflow

1. Regenerate this snapshot with `bun run architecture:surface-drift`.
2. Review the per-surface draft; copy accepted rows to the canonical active checklist lane.
3. Change the authoritative registry/source, not this generated report.
4. Run the focused shell/boundary/tool checks and attach exact proof to the active checklist.
5. Rerun `bun run architecture:surface-drift:check` to confirm the generated snapshot is current.

Generated checklist drafts intentionally do not preserve checked state.

