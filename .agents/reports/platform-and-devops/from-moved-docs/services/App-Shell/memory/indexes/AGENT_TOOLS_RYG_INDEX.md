# Agent Tools RYG Index

Created: 2026-06-15

Canonical target: `.agents/Scrolls/indexes/AGENT_TOOLS_RYG_INDEX.md`

Writable mirror: `services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md`

Placement note: `.agents` was read-only in this workspace during this pass, so this file is the writable mirror of the intended agent-side index.

## Scope

This pass indexes tool documentation found under:

- `.agents/apps/Sandboxscrolls/tools`
- `.agents/apps/Financescrolls/tools`
- `.agents/apps/Shellscrolls/analysis/tools`
- `.agents/apps/Shellscrolls/checklists/tools`

Source inventory: 24 Markdown files, grouped into 23 tool/source groups.

## RYG Rules

- Green: complete enough to call done from current repo evidence, with current command/runtime proof for the claimed behavior.
- Yellow: substantive implementation or docs exist, but current verification, stale references, or acceptance gates remain open.
- Red: stub-only, missing canonical docs, broken target links, or no current proof of implementation.

## Rollup

| Status | Tool/source groups | Meaning in this pass |
| --- | ---: | --- |
| Green | 0 | No agent tool had complete current proof across docs, implementation, and runtime/browser/backend gates. |
| Yellow | 2 | Finance ingestion and Shell workflow-builder have real substance, but still have open verification or stale-reference blockers. |
| Red | 21 | All Sandbox tool docs are five-line compatibility stubs with broken canonical documentation targets. |

## Yellow Tool Groups

| Status | Tool/source group | Agent sources | Current evidence | Open completion gates |
| --- | --- | --- | --- | --- |
| Yellow | Finance Ingestion | `.agents/apps/Financescrolls/tools/finance-ingestion.md` | Adapter and ingestion docs exist; root scripts exist at `scripts/finance/adapt-raw-export.ts` and `scripts/finance/ingest-snapshot.ts`; canonical service-owned scripts also exist under `services/finance/personal-db/scripts/finance`; `bun scripts/finance/adapt-raw-export.ts --file scripts/finance/raw-export.sample.json --out /tmp/finance.snapshot.json` exited 0. | Agent doc has a stale default payload path, `services/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`; current script default uses `services/chat/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`. No token-authenticated `PUT /backend/finance/snapshot` or authenticated UI status proof was run in this pass. |
| Yellow | Shell Workflow Builder | `.agents/apps/Shellscrolls/analysis/tools/workflow-builder.md`; `.agents/apps/Shellscrolls/checklists/tools/workflow-builder/canvas-stack-implementation-checklist.md` | Substantive architecture proposal and implementation checklist exist. Checklist records prior type/test/build/backend evidence from 2026-06-05 and 2026-06-06, including workflow graph schemas, graph-to-steps tests, App Shell route output, and CRM automation backend persistence assertions. | The checklist still has open React Flow/ELK/Zustand adoption, catalog reuse, browser Playwright proof, restore rehydration verification, and live backend save/publish/restore/run-history proof. Its declared canonical finish-out reference, `apps/creative-app/scrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md`, is missing in this checkout. |

## Red Sandbox Stub Tools

All rows in this section are Red for the same reason:

- The source file is a five-line compatibility stub.
- The canonical documentation link resolves to a missing `.agents/apps/tool/<slug>/README.md` target.
- There is no current command, browser, backend, or data proof in the agent tool doc itself.

| Status | Tool | Agent source | Missing canonical target |
| --- | --- | --- | --- |
| Red | Agent Builder | `.agents/apps/Sandboxscrolls/tools/agent-builder.md` | `.agents/apps/tool/agent-builder/README.md` |
| Red | AI Studio | `.agents/apps/Sandboxscrolls/tools/ai-studio.md` | `.agents/apps/tool/ai-studio/README.md` |
| Red | Camera | `.agents/apps/Sandboxscrolls/tools/camera.md` | `.agents/apps/tool/camera/README.md` |
| Red | Characters | `.agents/apps/Sandboxscrolls/tools/characters.md` | `.agents/apps/tool/characters/README.md` |
| Red | Creative Builder | `.agents/apps/Sandboxscrolls/tools/creative-builder.md` | `.agents/apps/tool/creative-builder/README.md` |
| Red | Crypto Analyzer | `.agents/apps/Sandboxscrolls/tools/crypto-analyzer.md` | `.agents/apps/tool/crypto-analyzer/README.md` |
| Red | Currency Commodities | `.agents/apps/Sandboxscrolls/tools/currency-commodities.md` | `.agents/apps/tool/currency-commodities/README.md` |
| Red | Dev | `.agents/apps/Sandboxscrolls/tools/dev.md` | `.agents/apps/tool/dev/README.md` |
| Red | Housing Analyzer | `.agents/apps/Sandboxscrolls/tools/housing-analyzer.md` | `.agents/apps/tool/housing-analyzer/README.md` |
| Red | Lead Scoring | `.agents/apps/Sandboxscrolls/tools/lead-scoring.md` | `.agents/apps/tool/lead-scoring/README.md` |
| Red | Macro Recorder | `.agents/apps/Sandboxscrolls/tools/macro-recorder.md` | `.agents/apps/tool/macro-recorder/README.md` |
| Red | MetaHuman Studio | `.agents/apps/Sandboxscrolls/tools/metahuman-studio.md` | `.agents/apps/tool/metahuman-studio/README.md` |
| Red | Screen Recording | `.agents/apps/Sandboxscrolls/tools/screen-recording.md` | `.agents/apps/tool/screen-recording/README.md` |
| Red | Short Key | `.agents/apps/Sandboxscrolls/tools/short-key.md` | `.agents/apps/tool/short-key/README.md` |
| Red | Social Accounts | `.agents/apps/Sandboxscrolls/tools/social-accounts.md` | `.agents/apps/tool/social-accounts/README.md` |
| Red | Trigger Links | `.agents/apps/Sandboxscrolls/tools/trigger-links.md` | `.agents/apps/tool/trigger-links/README.md` |
| Red | Utilities Status | `.agents/apps/Sandboxscrolls/tools/utilities-status.md` | `.agents/apps/tool/utilities-status/README.md` |
| Red | Video Editor | `.agents/apps/Sandboxscrolls/tools/video-editor.md` | `.agents/apps/tool/video-editor/README.md` |
| Red | Voice Assistant | `.agents/apps/Sandboxscrolls/tools/voice-assistant.md` | `.agents/apps/tool/voice-assistant/README.md` |
| Red | Workflow Builder, Sandbox Stub | `.agents/apps/Sandboxscrolls/tools/workflow-builder.md` | `.agents/apps/tool/workflow-builder/README.md` |
| Red | World Builder | `.agents/apps/Sandboxscrolls/tools/world-builder.md` | `.agents/apps/tool/world-builder/README.md` |

## Green Gates

To move a Sandbox stub from Red to Yellow:

- Create or repair its canonical README target.
- Name the owning app or service boundary.
- Link the production route or explicitly mark it as lab-only.
- Add expected commands for typecheck, tests, and runtime smoke.

To move a tool from Yellow to Green:

- Run the current commands listed in the tool doc and record exact command exits.
- Prove the user-facing route in browser where the tool has UI.
- Prove live backend/data behavior where the tool claims persistence, ingestion, publishing, or automation execution.
- Close stale or missing cross-reference paths.

## Evidence From This Pass

- `.agents` writeability check returned `agents-not-writable`.
- Source file count: `find .agents/apps/Sandboxscrolls/tools .agents/apps/Financescrolls/tools .agents/apps/Shellscrolls/analysis/tools .agents/apps/Shellscrolls/checklists/tools -type f | sort | wc -l` returned `24`.
- Sandbox stub count: `find .agents/apps/Sandboxscrolls/tools -type f -name '*.md' -print0 | xargs -0 wc -l` returned `105 total`, which is 21 files at 5 lines each.
- Sandbox link check found 21 missing canonical targets at `.agents/apps/tool/<slug>/README.md`.
- Finance path check found current scripts and `scripts/finance/raw-export.sample.json`; it also found the current default sample at `services/chat/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`.
- Finance smoke: `bun scripts/finance/adapt-raw-export.ts --file scripts/finance/raw-export.sample.json --out /tmp/finance.snapshot.json` exited 0.
- Shell workflow checklist path check found missing `apps/creative-app/scrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md`.
