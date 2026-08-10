# Tools Completion Report — 2026-07-01

Repo-wide inventory of every "tool" surface in WA-AAS and how close each is to finished.
Scope: (A) the sandbox **Tools** micro-apps (docs under `apps/app-shell-app/tool/`, implementations in the merged Tools/Sandbox SPA at `apps/app-shell-app/src/sandbox/src/`), (B) repo-operational tools registered in `module-catalog.yml`, (C) tool-shaped checklist trackers in `.agents/Scrolls/checklists/`.

Verdict scale: **shipped** (real UI + real data wiring) · **functional-mock** (full UI, hardcoded/mock data) · **stub** (placeholder) · **spec-only** (manifest/docs, no component).

## TL;DR

- **28 user-facing tools** exist in the Tools surface. Roughly **5 are genuinely shipped**, **~16 are functional-mocks** (the UI is built — often 500–1200 lines — but data is hardcoded arrays with no backend), **1 is a stub**, **4 are spec-only or data-artifact dirs**, and **4–5 are legacy duplicates** superseded by creative-app studios.
- The systematic gap is **backend wiring, not UI**. Front-of-house is ~80–90% built; persistence/API integration is ~20% done.
- A second gap is **decision debt**: the redirect set (video-editor, voice-assistant, social-accounts, world-builder, direct-mail) needs an explicit retire-or-port call — the sandbox copies are dead code that still compiles.
- README frontmatter status is unreliable: almost everything says `active` regardless of implementation depth. Trust this report / the code, not the frontmatter.

## A. Sandbox Tools micro-apps

### Shipped / effectively done (5)

| Tool | Implementation | State |
| --- | --- | --- |
| workflow-builder | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (2,224 L) + `src/app/tools/workflow-builder/page.tsx` | **Shipped.** Real `fetchBackendApi` calls for automation versions/runs/save/publish/restore; SSR loads CRM automations. Remaining work is polish, not wiring. Legacy 1,245 L copy in `shell_pages/` could be deleted. |
| tokeneyesyou-com (page) | `pages/tools/TokenEyesYouPage.tsx` (876 L) | **Shipped (mostly).** Fetches the generated `/wcag/latest-report.json` artifact with loading/error states. Only `attachmentRows` is still static. |
| finance | `apps/finance-app/` (full subapp) | **Shipped as a subapp.** Sandbox `/finance*` routes redirect into it. App-level readiness tracked separately (finance-production-readiness checklist). |
| camera | `pages/tools/CameraPage.tsx` (1,501 L) | **Shipped client-only.** Real `getUserMedia`/`MediaRecorder`/canvas capture, zero mock markers. Missing: persisting captured media to a backend. |
| micro-app-template + dev | `MicroAppTemplatePage.tsx` (588 L), `DevPage.tsx` (812 L) | Template is the intentional scaffold (done by definition); Dev is a functional client-side utility page. |

Also functional but outside the SPA: **event-management** — `apps/app-shell-app/tool/event-management/` is a self-contained vanilla-JS operator tool (`serve.mjs` + 8 CRUD tables over on-disk JSON). Works today; would need manifest/port/DB wiring to become a registered subapp.

### Functional-mock — UI built, needs real data/backend (~16)

Each of these has a complete, routed UI whose data is hardcoded `useState`/const arrays. Finishing each = wire the named backend.

| Tool | Page (lines) | What's left |
| --- | --- | --- |
| screen-recording | ScreenRecordingPage (619) | Capture is real (`getDisplayMedia`); persist recordings library to backend. |
| short-key | ShortKeyPage (737) | Key capture real; back shortcuts with API + OS-level registration. |
| trigger-links | TriggerLinks (445) | Persist links; fire trigger actions server-side. |
| lead-scoring | LeadScoring (593) | Fetch real leads; persist scoring rules. |
| hiring-signal-monitor | HiringSignalMonitorPage (884) | Wire real Ashby/Workable/Lever fetches (company list is hardcoded; README honestly says `prototype`). Also has a style-contract offender flagged in the sandbox checklist. |
| macro-recorder | MacroRecorderPage (899) | Recording is **simulated** (timers + toasts) — needs real input capture/playback. |
| agent-builder | `pages/automation/AgenticWorkflowBuilderPage.tsx` (1,087) | Real UI, ~16 mock markers; wire agent execution backend. |
| crypto-analyzer | `apps/finance-app/.../CryptoMarketAnalyzerPage.tsx` (1,046) | Wire live market-data API. |
| currency-commodities | `apps/finance-app/.../CurrencyAndCommoditiesPage.tsx` (805) | Wire live FX/commodities API. |
| housing-analyzer | `apps/finance-app/.../HousingMarketAnalyzerPage.tsx` (1,257) | Wire live housing-market API. |
| ai-studio | AIStudioPage (1,173) | Mounted into creative as "Lab"; swap ~40 mock markers for real generation backend. |
| characters | CharactersPage (357) | Same — real asset backend. |
| creative-builder | CreativeBuilderPage (476) | Same — real asset backend. |
| metahuman-studio | MetaHumanStudioPage (357) | Same — real avatar backend. |
| ubuntu-server-access | UbuntuServerAccessPage (463) | Demo — command "execution" is local state; needs real SSH/agent backend (no doc dir exists for it). |
| utilities-status | UtilitiesStatusDemoPage (366) | Explicit demo; promote to real utility records or keep as demo. |

### Legacy / superseded — needs a retire-or-port decision (5)

Sandbox `/tools/*` routes for these now `CrossAppRedirect` to creative-app studios; the sandbox page files are dead code that still compiles:

- **video-editor** (980 L NLE mock) → `/creative/studios/clip-editor`
- **voice-assistant** (121 L static **stub**) → `/creative/studios/voice`
- **social-accounts** (1,070 L mock) → `/creative/studios/social-account-ops`
- **world-builder** (988 L mock) → `/creative/studios/world-builder`
- **direct-mail** (888 L) — **orphaned**: imported in App.tsx but never rendered; live surface is `/creative/direct-mail`.

### Spec-only / not really tools (5)

- **responsive-qa-lab** — `apps/tech-app/src/micro-apps/responsive-qa-lab/`: manifest + fixtures + README, **no .tsx** (`stage: prototype`, `marketReady: false`).
- **currency-commodities-desk** — `apps/tech-app/src/micro-apps/currency-commodities-desk/`: manifest + fixtures, no component.
- **tokeneyesyou-com micro-app dir** — spec/fixture scaffold; the running page (above) is the real thing.
- **airtable-crm-sync / airtable-intake** — Airtable export/mapping/SQL artifacts (agent output caches), not renderable tools; nothing to "ship".

### Catalog page note

`pages/tools/Tools.tsx` (766 L) is not a tool list — it's the **Micro-App Port Matrix** (sandbox-exit migration control surface, 9 migration groups). Its `tools-app` group lists 13 tool paths and deliberately omits the redirect set. It counts routes, not tools.

## B. Repo-operational tools (module-catalog.yml)

| Tool | Status | State |
| --- | --- | --- |
| memory-refresh (`services/project-management/memory-refresh`) | active | Done/operational — refreshes `.agents/MEMORY.md`. |
| checklist-refresh (`services/project-management/checklist-refresh`) | active | Done/operational — refreshes the RYG checklist index. |
| crm-tool (`apps/crm-app`) | promoted | Production surface; service-side completion tracked in COMPLETION_CHECKLIST.md (57 ✅ / 68 open). |
| chat-llm-plugin-tool / chat-communication-matrix-tool / chat-external-mcp-handler-tool | transitional | All three run via chat-gateway service-run routes; dry-run default. Need promotion evidence. |
| game-asset-pipeline (`libraries/game/asset-pipeline`) | experimental | Producer half (Blender → GLB/sprites) done; **R2 upload + catalog registration + CI are open follow-ups** (ADR 2026-06-15). |
| ui-kit generate/check-drift tooling | experimental | Tooling built (`generate-kit.mjs`, `check:drift`); **zero consumers**, feature tier fails isolated type-check — adoption pending. |
| sandbox-agents (`services/App-Shell/agent-evals-local`) | transitional | Local agent-eval harness. |

## C. Existing tool-completion trackers (open counts as of today)

| Checklist | Done / open |
| --- | --- |
| SANDBOX_APP_COMPLETION_CHECKLIST.md | 9 ✅ / 30 open (P0: build drift `game`/`sandbox` unknown filter, style-contract offenders, admin-access proof) |
| SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md | 57 ✅ / 11 open (built-profile start, `/sandbox/tools` re-verify, e2e, access proof) |
| COMPLETION_CHECKLIST.md (CRM Tool services) | 57 ✅ / 68 open |
| pa-driver-license-renewal-tool-checklist.md | 14 ✅ / 38 open (`/tools/driver-license-renewal` wizard; rule matrix done, most P1+ open) |

The graduation bar for any tool is defined by `creation-pipeline.md` / `creation-roadmap.md` (Frame → Prototype → Validate → Harden → Graduate): a tool isn't "finished" until it has one named workflow, a measurable success metric, and a known production home. By that bar, only **workflow-builder** and **finance** have graduated; **tokeneyesyou** and **camera** are at Harden.

## Recommended next actions (highest leverage first)

1. **Make the retire-or-port call** on the 5 legacy/orphaned pages (video-editor, voice-assistant, social-accounts, world-builder, direct-mail) — ~4,000 lines of dead-but-compiling code.
2. **Pick 2–3 mock tools to graduate** and wire real backends (best candidates by UI maturity: hiring-signal-monitor, lead-scoring, trigger-links — smallest wiring surface; or the finance trio if a market-data provider is chosen once and shared).
3. **Close the sandbox P0s** blocking everything: root `build` unknown-filter drift (`game`, `sandbox`) and admin-access proof (9/39 checklist).
4. **Finish the game-asset-pipeline consumer half** (R2 upload + catalog registration + CI) — it's blocking the pipeline from being usable at all.
5. **Fix README status frontmatter drift** — mark the mocks `prototype` and the legacy set `superseded` so the docs stop overstating completion.

## Checklist coverage (added 2026-07-01)

Every tool in this report now has a live execution checklist:
- Sandbox Tools micro-apps: `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/<name>/market-checklist.md` (22 created this pass + 2 pre-existing) and `checklists/micro-apps/tokeneyesyou-com/` (pre-existing).
- Repo-operational tools (game-asset-pipeline, ui-kit tooling, chat service-run tools, sandbox-agents): `.agents/Scrolls/checklists/repo-operational-tools-completion-checklist-2026-07-01.md` (RYG-indexed active lane).
- Already tracked elsewhere: crm-tool services (`COMPLETION_CHECKLIST.md`), finance app (Financescrolls), driver-license-renewal (`pa-driver-license-renewal-tool-checklist.md`).

---
*Sources: three parallel repo sweeps (sandbox pages A–M, N–Z + Tools.tsx, module-catalog + checklists + roadmap), 2026-07-01. Implementation paths verified against the working tree on branch `checklist/repo/git-checklist-agent-setup`.*
