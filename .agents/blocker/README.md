# Blocker Registry

One folder per surface. Each doc lists the open rows that **cannot be closed by an
agent at any fleet size** — they need a human decision, an external credential,
provider billing, a deployed host, or manual evidence.

Generated: 2026-08-01 · **62 surfaces** · **1153 candidate blockers**
(1034 machine-extracted across 61 surfaces, plus 119 hand-audited for App Shell)

**Start here: [HUMAN_BLOCKERS.md](HUMAN_BLOCKERS.md)** — all 1090 candidate rows
read end to end and consolidated into 12 themes / ~45 distinct human actions.
That is the actionable list; the per-surface docs below are the provenance.

## How to read this

- **These docs own no rows.** Every box restates a row that lives in a source
  checklist, cited beneath it. Close it *there*, not here. A box ticked in this
  tree is lost on the next regeneration.
- **App Shell is the hand-curated reference.** [apps/app-shell](apps/app-shell/HUMAN_SHELL_BLOCKERS.md)
  was audited row by row into an ordered B0–B13 plan with the env keys each
  blocker needs. Every other doc here is a **first-pass machine extraction** and
  has not had that audit.
- **Expect ~40% false positives in the un-audited docs.** The App Shell audit cut
  197 keyword hits to 119 real blockers once verification narrative and styling
  debt were pruned. Prune before planning against any count below.
- **Zero blockers is not proof of none.** It can equally mean the surface
  describes its work in different language, or has no checklists at all. Each doc
  states which case applies and lists exactly what it scanned.

## Method

Open rows (`- [ ]` at line start) matched against a human/provider keyword set and
a deploy/public-host set, then filtered for known false-positive shapes
(`Recheck verifier`, `Assess & close:`, `Verified/Confirmed …`). Three corrections
worth knowing, because each was a real defect caught while building this:

- Owner `decision is resolved` rows outrank deploy keywords, so they file as
  **human**, not as "needs a deployed host".
- Tools scan **tool-scoped sources only**. Matching a tool by bare name pulled in
  the *app* checklists of the same name — this inflated `finance` and `game`
  roughly 15× before it was caught.
- **`finance` and `game` are apps, not tools** (owner decision 2026-08-01). They
  were previously registered as both. Their `tools/` folders are gone and their
  tool-capsule sources are folded into the app surfaces, so no rows were lost —
  the 5 capsule rows are cited from the app docs. Their capsules still carry a
  `Promotion owning-app decision` row recording the old `pending`/`missing` state;
  that row *is* this decision and should be updated in the generated capsule.
- Relative markdown links inside a copied row are **defused to inline code**.
  They were written for the source file's location and break when restated here.

## Apps (14 surfaces, 1026 candidate blockers)

Product surfaces under `apps/`. App Shell is the audited reference; the rest are first-pass.

| Surface | Blockers | Checklists scanned | Doc |
| --- | ---: | ---: | --- |
| creative | 230 | 57 | [CREATIVE_BLOCKERS.md](apps/creative/CREATIVE_BLOCKERS.md) |
| crm | 186 | 47 | [CRM_BLOCKERS.md](apps/crm/CRM_BLOCKERS.md) |
| project-management | 153 | 42 | [PROJECT_MANAGEMENT_BLOCKERS.md](apps/project-management/PROJECT_MANAGEMENT_BLOCKERS.md) |
| **app-shell** _(audited)_ | 119 | 22 | [HUMAN_SHELL_BLOCKERS.md](apps/app-shell/HUMAN_SHELL_BLOCKERS.md) |
| chat | 80 | 28 | [CHAT_BLOCKERS.md](apps/chat/CHAT_BLOCKERS.md) |
| finance | 76 | 30 | [FINANCE_BLOCKERS.md](apps/finance/FINANCE_BLOCKERS.md) |
| product | 73 | 33 | [PRODUCT_BLOCKERS.md](apps/product/PRODUCT_BLOCKERS.md) |
| sandbox | 47 | 64 | [SANDBOX_BLOCKERS.md](apps/sandbox/SANDBOX_BLOCKERS.md) |
| game | 18 | 16 | [GAME_BLOCKERS.md](apps/game/GAME_BLOCKERS.md) |
| customer-success | 14 | 16 | [CUSTOMER_SUCCESS_BLOCKERS.md](apps/customer-success/CUSTOMER_SUCCESS_BLOCKERS.md) |
| legal | 14 | 12 | [LEGAL_BLOCKERS.md](apps/legal/LEGAL_BLOCKERS.md) |
| desktop | 13 | 2 | [DESKTOP_BLOCKERS.md](apps/desktop/DESKTOP_BLOCKERS.md) |
| tech | 3 | 11 | [TECH_BLOCKERS.md](apps/tech/TECH_BLOCKERS.md) |
| front-end | — | 1 | [FRONT_END_BLOCKERS.md](apps/front-end/FRONT_END_BLOCKERS.md) |

## Tools (40 surfaces, 88 candidate blockers)

Tool surfaces catalogued in `Toolsscrolls`. Most carry only their promotion/lifecycle owner decisions — a genuinely small human surface, not an extraction failure.

| Surface | Blockers | Checklists scanned | Doc |
| --- | ---: | ---: | --- |
| workflow-builder | 5 | 3 | [WORKFLOW_BUILDER_BLOCKERS.md](tools/workflow-builder/WORKFLOW_BUILDER_BLOCKERS.md) |
| crypto-analyzer | 4 | 2 | [CRYPTO_ANALYZER_BLOCKERS.md](tools/crypto-analyzer/CRYPTO_ANALYZER_BLOCKERS.md) |
| currency-commodities | 3 | 2 | [CURRENCY_COMMODITIES_BLOCKERS.md](tools/currency-commodities/CURRENCY_COMMODITIES_BLOCKERS.md) |
| social-accounts | 3 | 2 | [SOCIAL_ACCOUNTS_BLOCKERS.md](tools/social-accounts/SOCIAL_ACCOUNTS_BLOCKERS.md) |
| utilities-status | 3 | 2 | [UTILITIES_STATUS_BLOCKERS.md](tools/utilities-status/UTILITIES_STATUS_BLOCKERS.md) |
| agent-builder | 2 | 2 | [AGENT_BUILDER_BLOCKERS.md](tools/agent-builder/AGENT_BUILDER_BLOCKERS.md) |
| ai-studio | 2 | 2 | [AI_STUDIO_BLOCKERS.md](tools/ai-studio/AI_STUDIO_BLOCKERS.md) |
| airtable-crm-sync | 2 | 2 | [AIRTABLE_CRM_SYNC_BLOCKERS.md](tools/airtable-crm-sync/AIRTABLE_CRM_SYNC_BLOCKERS.md) |
| airtable-intake | 2 | 2 | [AIRTABLE_INTAKE_BLOCKERS.md](tools/airtable-intake/AIRTABLE_INTAKE_BLOCKERS.md) |
| camera | 2 | 2 | [CAMERA_BLOCKERS.md](tools/camera/CAMERA_BLOCKERS.md) |
| characters | 2 | 2 | [CHARACTERS_BLOCKERS.md](tools/characters/CHARACTERS_BLOCKERS.md) |
| creative-builder | 2 | 2 | [CREATIVE_BUILDER_BLOCKERS.md](tools/creative-builder/CREATIVE_BUILDER_BLOCKERS.md) |
| dev | 2 | 2 | [DEV_BLOCKERS.md](tools/dev/DEV_BLOCKERS.md) |
| direct-mail | 2 | 2 | [DIRECT_MAIL_BLOCKERS.md](tools/direct-mail/DIRECT_MAIL_BLOCKERS.md) |
| event-management | 2 | 2 | [EVENT_MANAGEMENT_BLOCKERS.md](tools/event-management/EVENT_MANAGEMENT_BLOCKERS.md) |
| front-end | 2 | 1 | [FRONT_END_BLOCKERS.md](tools/front-end/FRONT_END_BLOCKERS.md) |
| hiring-signal-monitor | 2 | 2 | [HIRING_SIGNAL_MONITOR_BLOCKERS.md](tools/hiring-signal-monitor/HIRING_SIGNAL_MONITOR_BLOCKERS.md) |
| hook-test | 2 | 1 | [HOOK_TEST_BLOCKERS.md](tools/hook-test/HOOK_TEST_BLOCKERS.md) |
| housing-analyzer | 2 | 2 | [HOUSING_ANALYZER_BLOCKERS.md](tools/housing-analyzer/HOUSING_ANALYZER_BLOCKERS.md) |
| lead-scoring | 2 | 2 | [LEAD_SCORING_BLOCKERS.md](tools/lead-scoring/LEAD_SCORING_BLOCKERS.md) |
| macro-recorder | 2 | 2 | [MACRO_RECORDER_BLOCKERS.md](tools/macro-recorder/MACRO_RECORDER_BLOCKERS.md) |
| metahuman-studio | 2 | 2 | [METAHUMAN_STUDIO_BLOCKERS.md](tools/metahuman-studio/METAHUMAN_STUDIO_BLOCKERS.md) |
| micro-app-template | 2 | 2 | [MICRO_APP_TEMPLATE_BLOCKERS.md](tools/micro-app-template/MICRO_APP_TEMPLATE_BLOCKERS.md) |
| personal-workbench | 2 | 1 | [PERSONAL_WORKBENCH_BLOCKERS.md](tools/personal-workbench/PERSONAL_WORKBENCH_BLOCKERS.md) |
| prototype-library | 2 | 1 | [PROTOTYPE_LIBRARY_BLOCKERS.md](tools/prototype-library/PROTOTYPE_LIBRARY_BLOCKERS.md) |
| prototype-previews | 2 | 1 | [PROTOTYPE_PREVIEWS_BLOCKERS.md](tools/prototype-previews/PROTOTYPE_PREVIEWS_BLOCKERS.md) |
| resolve-cli | 2 | 1 | [RESOLVE_CLI_BLOCKERS.md](tools/resolve-cli/RESOLVE_CLI_BLOCKERS.md) |
| roadmap | 2 | 2 | [ROADMAP_BLOCKERS.md](tools/roadmap/ROADMAP_BLOCKERS.md) |
| sandbox-apps | 2 | 1 | [SANDBOX_APPS_BLOCKERS.md](tools/sandbox-apps/SANDBOX_APPS_BLOCKERS.md) |
| screen-recording | 2 | 2 | [SCREEN_RECORDING_BLOCKERS.md](tools/screen-recording/SCREEN_RECORDING_BLOCKERS.md) |
| shell-apps | 2 | 1 | [SHELL_APPS_BLOCKERS.md](tools/shell-apps/SHELL_APPS_BLOCKERS.md) |
| short-key | 2 | 2 | [SHORT_KEY_BLOCKERS.md](tools/short-key/SHORT_KEY_BLOCKERS.md) |
| space-man | 2 | 1 | [SPACE_MAN_BLOCKERS.md](tools/space-man/SPACE_MAN_BLOCKERS.md) |
| tokeneyesyou-com | 2 | 1 | [TOKENEYESYOU_COM_BLOCKERS.md](tools/tokeneyesyou-com/TOKENEYESYOU_COM_BLOCKERS.md) |
| tool-workbench | 2 | 1 | [TOOL_WORKBENCH_BLOCKERS.md](tools/tool-workbench/TOOL_WORKBENCH_BLOCKERS.md) |
| trigger-links | 2 | 2 | [TRIGGER_LINKS_BLOCKERS.md](tools/trigger-links/TRIGGER_LINKS_BLOCKERS.md) |
| ubuntu-server-access | 2 | 2 | [UBUNTU_SERVER_ACCESS_BLOCKERS.md](tools/ubuntu-server-access/UBUNTU_SERVER_ACCESS_BLOCKERS.md) |
| video-editor | 2 | 2 | [VIDEO_EDITOR_BLOCKERS.md](tools/video-editor/VIDEO_EDITOR_BLOCKERS.md) |
| voice-assistant | 2 | 2 | [VOICE_ASSISTANT_BLOCKERS.md](tools/voice-assistant/VOICE_ASSISTANT_BLOCKERS.md) |
| world-builder | 2 | 2 | [WORLD_BUILDER_BLOCKERS.md](tools/world-builder/WORLD_BUILDER_BLOCKERS.md) |

## Sites (8 surfaces, 39 candidate blockers)

Standalone marketing sites under `sites/`.

| Surface | Blockers | Checklists scanned | Doc |
| --- | ---: | ---: | --- |
| leadcaravan | 34 | 47 | [LEADCARAVAN_BLOCKERS.md](sites/leadcaravan/LEADCARAVAN_BLOCKERS.md) |
| starter-template | 2 | 1 | [STARTER_TEMPLATE_BLOCKERS.md](sites/starter-template/STARTER_TEMPLATE_BLOCKERS.md) |
| keystroke-lock | 1 | 1 | [KEYSTROKE_LOCK_BLOCKERS.md](sites/keystroke-lock/KEYSTROKE_LOCK_BLOCKERS.md) |
| wa-aas | 1 | 1 | [WA_AAS_BLOCKERS.md](sites/wa-aas/WA_AAS_BLOCKERS.md) |
| yourhvacinfo | 1 | 2 | [YOURHVACINFO_BLOCKERS.md](sites/yourhvacinfo/YOURHVACINFO_BLOCKERS.md) |
| bookwithbenji | — | 2 | [BOOKWITHBENJI_BLOCKERS.md](sites/bookwithbenji/BOOKWITHBENJI_BLOCKERS.md) |
| oneandonlybenji | — | 3 | [ONEANDONLYBENJI_BLOCKERS.md](sites/oneandonlybenji/ONEANDONLYBENJI_BLOCKERS.md) |
| yoursolarinfo | — | 4 | [YOURSOLARINFO_BLOCKERS.md](sites/yoursolarinfo/YOURSOLARINFO_BLOCKERS.md) |

## Regenerating

```bash
bun .agents/blocker/_tooling/generate-blockers.mjs "$PWD" /tmp/blocker-summary.json
bun .agents/blocker/_tooling/generate-index.mjs /tmp/blocker-summary.json
# add --dry-run to the first command to preview counts without writing
```

Generated from checklist state, so these go stale as rows close. Not wired into a
repo script — regenerate deliberately. **Never hand-edit a doc to flip a box**:
flip it in the source checklist, then regenerate.

Related: `bun run checklists:refresh` is currently unusable (hangs past 600s on a
healthy host — see the App Shell refresh caveat), so counts elsewhere under
`.agents` may be staler than these.
