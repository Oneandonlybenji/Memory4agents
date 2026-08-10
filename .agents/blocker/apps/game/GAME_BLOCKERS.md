# Game — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/game-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

> **Scope note.** Registered as an **app**, not a tool (owner decision 2026-08-01). Its former `tools/` capsule sources are folded in here so no rows were lost. The capsule's own `Promotion owning-app decision` row *is* this decision — update it in the generated capsule rather than ticking it here.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 9 |
| Needs a deployed or public host | 9 |
| **Total candidate blockers** | **18** |
| Checklists scanned | 16 |

## Needs a human, credential, or provider (9)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Author one complete title in `game_titles`: `GameDefinition` + `GameRules` + an asset bundle + a resolving manifest. — ⏸ needs a DB. Land it as a seed script or migration so it is verifiable as code rather than as manual data entry.
      <sub>`.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md:83`</sub>
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/game.final.md:43`</sub>
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/game.final.md:44`</sub>
- [ ] The game has a monetization policy review for ads, IAP, subscriptions, DLC, loot boxes/random rewards, battle passes, refunds, regional pricing, and consumer disclosures.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:143`</sub>
- [ ] Generated TODOs clearly split engine work, content work, platform work, and legal review work.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:176`</sub>
- [ ] Web direct launch includes domain, hosting, CDN/cache policy, privacy policy, terms, support contact, analytics consent, and takedown/abuse contact.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:200`</sub>
- [ ] Mature, violent, sexual, gambling-like, drug/alcohol, user-generated, online interaction, and purchase features are explicitly listed.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:206`</sub>
- [ ] Support triage labels exist for crash, purchase, progression blocker, save loss, account, matchmaking, harassment, and accessibility.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:275`</sub>
- [ ] Script validates that monetization prompts add store billing, ad/IAP, refund, disclosure, and dark-pattern checks.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:289`</sub>

## Needs a deployed or public host (9)

Cannot be proven from local code — needs a real deployment.

- [ ] Prove partial-rollback: force a failure mid-`inTransaction` on bid and on buyout, assert wallet + inventory + auction all revert together.
      <sub>`.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md:60`</sub>
- [ ] The launch owner can roll back builds, hotfix, communicate issues, and answer support tickets after release.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:148`</sub>
- [ ] Save/checkpoint rules are defined before content production.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:158`</sub>
- [ ] Steam coming-soon page is live for at least 2 weeks before final release.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:183`</sub>
- [ ] Google Play pre-launch/open testing is run before production release.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:194`</sub>
- [ ] Release candidate is signed/notarized/certified where the platform requires it.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:255`</sub>
- [ ] Press kit includes logo, screenshots, trailer, fact sheet, studio contact, rating info, and embargo/release date.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:263`</sub>
- [ ] Launch calendar includes store review, rating review, trailer delivery, announcement beats, embargo, release, and first patch.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:266`</sub>
- [ ] Rollback or previous-build branch is available where platform supports it.
      <sub>`.agents/Scrolls/checklists/game-spawn-launch-checklist.md:272`</sub>

## Checklists scanned (16)

- `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md`
- `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_PROJECT_TEMPLATE_LINKAGE_CHECKLIST_2026-07-30.md`
- `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/game.final.md`
- `.agents/Scrolls/checklists/ADR_2026_06_15_BLENDER_GAME_ASSET_PIPELINE_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/APPS_GAME_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CONTROLLER_GAME_LINK_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/game-gameplay-state-commands-rng-checklist.md`
- `.agents/Scrolls/checklists/game-live-multiplayer-content-persistence-checklist.md`
- `.agents/Scrolls/checklists/game-spawn-launch-checklist.md`
- `.agents/Scrolls/checklists/game-title-studio-catalog-checklist.md`
- `.agents/Scrolls/checklists/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026_07_20_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_GAME.final.md`
- `.agents/Scrolls/checklists/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/TOOL_GAME_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
