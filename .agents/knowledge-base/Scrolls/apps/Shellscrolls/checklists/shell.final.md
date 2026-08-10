# shell.final - App Shell App and Service Completion Checklist Master Index

Generated: 2026-07-26
Last refreshed: 2026-08-01 (scope + recount pass; counts re-derived by direct row
count, not `checklists:refresh` — see Refresh Caveat below)
Prior refresh: 2026-07-27 (multi-agent burn-down pass)
Owner lane: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/`
Frontend owner: `apps/app-shell-app`
Backend owner: `services/App-Shell/app-shell`

This is the App Shell app-and-service burn-down index. It does not replace the
source checklists; close implementation and proof rows in the owning checklist
first, then refresh this final when source state changes.

Derived priority routing for execution is tracked in
[APP_SHELL_COMPLETION_PRIORITY_CHECKLIST_2026-08-03.md](APP_SHELL_COMPLETION_PRIORITY_CHECKLIST_2026-08-03.md):
P0-P2 are agent/code-closeable work, while human/provider/deploy/manual rows are
grouped under P3.

Counts are checkbox rows only, matched at **line start** (`^- [ ]` / `^- [x]`) —
the same shape `checklists:refresh` counts. Indented and `*`-bulleted checkboxes
are deliberately not counted, so these totals stay comparable to a generated
recount (see Counting Convention below). They are source-file counts, not
intent-deduped counts, so generated mirrors and older duplicates stay visible
until their owner reconciles them.

## Snapshot

| Bucket | Files | Done/Total | Open | Notes |
| --- | ---: | ---: | ---: | --- |
| Primary Shellscrolls | 27 | 609/1040 | 431 | App Shell app/service source, v0.1, loading, onboarding, components, environment, builders, and profile rows; older duplicate data copy excluded. +3 files 2026-08-01 (auto-meet tool, launchpad sites section, tool-shell DS migration) |
| Global App Shell named | 39 | 328/1042 | 714 | Global generated/report, backend-hydration, route, platform, navigation, and cross-app App Shell rows. +3 files 2026-08-01 (motion, experience-service move, tool shell-apps) |
| Generated design/by-source mirrors | 5 | 368/615 | 247 | Design-system and agent-source mirrors, **plus one tool-owned inventory** (landing-page DS inventory) that is generated but not by-source; reconcile rather than hand-copy |
| Report-shaped structure | 10 | 197/202 | 5 | App Shell structure P0-P7 reports plus shell-app/tool separation drafts |
| Shellscrolls reference/cross-app | 14 | 80/218 | 138 | Current-source duplicates, workflow-builder and auto-meet tool lanes, and Projects URL cross-app checklist. +10 files 2026-08-01 (auto-meet shards 01-10) |
| **Total matched App Shell checklists** | **95** | **1582/3117** | **1535** | Active/report lanes only; legacy folders, the superseded Shellscrolls data duplicate, and `.previous` snapshots are excluded from burn-down totals |

### Movement 2026-08-01 → 2026-08-03 (22-lane swarm burn-down)

Full detail, including every defect found and every open risk, lives in
[APP_SHELL_COMPLETION_PRIORITY_CHECKLIST_2026-08-03.md](APP_SHELL_COMPLETION_PRIORITY_CHECKLIST_2026-08-03.md)
under "2026-08-03 Swarm Burn-Down Results". Summary of what changed here:

- **Roughly 410 rows flipped with cited evidence** across ~25 source checklists,
  plus ~31 retired, each flip carrying a `file:line`, command output, or passing
  test name. (An earlier draft of this section said "roughly 300" — that was an
  undercount taken before the P1-06 lane's result landed.)
  Per-file contributions, summed: profile +33, loading +30,
  chat-intent-and-tool-routing +32, Auto-Meet +53, data-gap +14,
  production-feature +11, v0.1 +6, onboarding +6, finish-working +2,
  next-working +4, app-shell-next +2, toolshell +2, builders +4, motion +7,
  experience-move +3, components/DS +3, and P1-06's sweep +198 (of which **181
  are the single `app-shell-components.md` file**, 189/370 → 370/370).
  Largest movers by open-count: `user-profile-page-benchmark` 37 → **4**,
  `APP_LOADING_EXPERIENCE` 59 → **29**, `chat-intent-and-tool-routing` 113 → **86**,
  Auto-Meet (parent + 10 shards) 103 → **50**.
  **Read the 181 with care.** They were not 181 units of work — they were 181
  rows that a broken relative-path verifier had wrongly marked "Missing" after
  the file was relocated without updating its `../` prefixes. Confirming they
  already existed is a real and valuable correction, but counting them as
  burn-down velocity would badly misrepresent the pass.
- **The counting machinery is fixed** (P0-01). `checklists:refresh:dry-run` went
  from a 600s hang (exit 124) to **exit 0 in 128s** — root cause was one
  full-repo `grep -r` per search term in `verify.js`, triggered because no real
  `rg` binary exists on this host. A deterministic `checklists:count` script now
  exists and cross-checks against the generator exactly.
  **The Refresh Caveat below is therefore resolved** — but note refresh now runs
  counts-only on this host (no `rg`), so it will not auto-archive or auto-demote.
- **Fresh totals via `checklists:count`:** Shellscrolls lane **841/1785 done
  (47%), 944 open across 55 files**; table-cell rows 33/43 (excluded from the
  counted total, and now marked machine-readably in their files).
  Do **not** subtract this from the 27-file "Primary Shellscrolls" bucket above —
  `checklists:count` walks 55 files including `tools/` and `cross-app/`, so the
  two measure different sets.
- **Counting-tool bug found and fixed mid-pass — earlier figures in this section
  were overstated.** An intermediate reading of **908/1952, 1044 open** was
  published before the fix. `count.js` classified *any* non-`[x]` marker as open,
  so `[RETIRED]` and `[N/A]` rows counted as outstanding work — directly
  contradicting this file's own convention that retired rows are "retired out of
  counting" and that "retiring a row is not completing it." Fixed by excluding
  retirement markers from the counted total entirely (they are now reported
  separately, neither done nor open). Demonstrated on the three App Shell
  hydration shards, which read **35/35 done, 0 open** once their 22 retired rows
  stop being counted as outstanding.
  **Attribution caveat, stated because it cannot be cleanly separated:** the
  908→841 / 1044→944 movement mixes this tooling fix with real lane edits landing
  between the two measurements. Do not read the whole delta as the bug's
  magnitude. Within the Shellscrolls lane alone the bug's direct effect is small
  (single-digit rows); it is much larger in files that lean on retirement
  annotations, where the P1-06 lane measured claimed-vs-actual gaps of 0/10 → 0/15
  and 0/26 → 0/47.
  **Known gap:** `count.js` has no dedicated unit test; this change was verified
  by targeted before/after recounts, not by a regression test. Worth adding.
- **Rows also moved backwards, on purpose.** Five rows in
  `APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` were **reopened**
  because their cited evidence is now disproven (notably a `[x]` row asserting
  `legal.enabled: false`, which `apps.yml:216` contradicts), and one row in
  `APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` was un-flipped by its own lane after
  it realised it had run only the files it touched rather than the suite. A
  burn-down that only ever decreases is not measuring honestly.
- **Denominators moved** where lanes added genuinely new rows:
  `chat-intent-and-tool-routing` 188 → **193**, production-feature 78 → **81**.

### Movement 2026-07-27 → 2026-08-01

Two different things moved, and they are reported separately on purpose — folding
scope growth into a burn-down number would make the trend read backwards.

- **Source-row movement: net zero.** The 78 files counted on 2026-07-27 still
  total **1526/2833, open 1307** — unchanged. Two files drifted and happened to
  cancel out: `APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` 53/100 →
  **53/99** (one row removed) and `app-shell-navigation-classification-checklist-2026-07-16.md`
  17/17 → **17/18** (one row added, re-opening a file that was fully green). No
  rows were flipped to `[x]` in this pass.
- **Scope movement: +16 files, +43/+206 rows** that were never previously
  counted — new App Shell checklists created 2026-07-29 → 07-31, plus
  `TOOL_SHELL_APPS_CHECKLIST` whose sibling was already counted. Combined:
  **1526/2833 → 1569/3039**, open **1307 → 1470**.

The open count rising by 163 is scope discovery, not regression.

For reference, the prior pass's movement was 2026-07-27: 1473/2865 → 1526/2833,
open 1392 → 1307 — **+53 rows verified and flipped**, **32 rows retired out of
counting** (retired rows are marked `[RETIRED]`/`[N/A]`, never `[x]` — retiring a
row is not completing it, and the markers are checked against the
`checklists:refresh` regex so they cannot inflate the done count).

## Refresh Caveat (2026-08-01) — one reason resolved, one now stronger

These counts were again re-derived by direct line-start row counting, **not** by
`bun run checklists:refresh`. Status of the two 2026-07-27 reasons:

1. **Host memory — RESOLVED.** The host is healthy (62Gi total, ~11Gi free, swap
   ~36Mi used vs ~100% full on 07-27). The OOM/truncation risk that blocked the
   last pass no longer applies.
2. **Generator hang — CONFIRMED AND WORSE.** `bun run checklists:refresh:dry-run`
   was run on this healthy host and **hung until killed at 600s** (exit 124, no
   output past the command echo). That removes the ambiguity in the previous
   caveat: the hang is *not* explained by host memory pressure, so
   `APP_LOADING_EXPERIENCE_CHECKLIST.md:129-130` is corroborated and this file's
   own claim of a clean 2026-07-26 run is the entry to distrust.

**Do not treat "re-run the generator" as the fix for this file any more.** The
generator is itself a defect to be fixed —
`services/project-management/project-mangement-service/checklist-refresh/src/index.js`
hangs on a healthy host with ample memory. Until it is diagnosed, direct row
counting is the *only* method that has actually produced numbers here, and it
must stay strictly line-start-matched to remain comparable.

### Counting Convention

Line-start matching (`^- [x]`) is authoritative here. A looser match that also
accepts indented and `*` bullets yields **1527/2837** across the original 78
files — a +1/+4 delta concentrated entirely in one file
(`APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md`, loose 54/103 vs strict
53/99). Every other counted file is identical under both conventions. This is
separate from, and smaller than, the table-cell row-shape defect below.

## Completion Burn-down

- [x] Close the App Shell app/service hygiene tail from the 2026-07-22 checklist: regenerated the app-service boundary baseline and proved no stale `sandbox-apps` missing-path entries remain. Evidence 2026-07-26: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-app-and-service-improvement-checklist-2026-07-22.md` has 22 checked rows, 0 open rows, and 22 verified rows; direct guard passed with `status=pass`, `unapprovedViolationCount=0`; `apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json` scan found `sandboxAppsHits=0`.
- [x] Reconcile duplicate App Shell data checklists and treat the global `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` as the runtime-proof source where it is newer than the Shellscrolls copy. Evidence 2026-07-26: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` now records itself as provenance-only; active rollup totals exclude that duplicate; `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` remains in the active table as the runtime-proof source and keeps its open runtime/provider gaps.
- [ ] Close v0.1 production-user gates: visible app scope, auth and session behavior, onboarding, entitlement, degraded-state, manual smoke, deploy, and rollback proof.
- [ ] Close human/provider/runtime blockers only with the matching proof lane: deployed shell, HTTPS host, secrets store, provider billing, observability, security, accessibility, and manual first-user evidence.
- [ ] Close App Shell loading experience rows with both source review and browser/runtime proof for protected routes, denied states, throttled loading, retries, and terminal states.
- [ ] Close onboarding/profile/account rows across frontend and backend: progress persistence, invite prefill, activation hooks, security, sessions, MFA, org/workspace role context, integrations, and billing.
- [ ] Close App Shell component/design rows by reconciling Shellscrolls checklists with generated design-system mirrors before flipping duplicated component/tokenization rows.
- [ ] Close backend-hydration shard rows by proving real backend data, object/API denial, registry visibility, proxy/cookie/CSRF behavior, and app-shell:sandbox-tools route state.
- [ ] Close global generated report/index checklists by re-reading their source reports, updating reality, and marking obsolete rows retired rather than burning down stale report text.
- [ ] Close App Shell platform/navigation/registry rows with `quality:shell`, app registry checks, route-contract/proxy tests, and focused app-local checks.
- [ ] Keep app/service proof boundaries explicit: source review, app-local type, test, and build proof, Kotlin/backend compile and test proof, local runtime, browser, public host, provider, and control-plane proof are not interchangeable.
- [ ] Refresh this final after source checklist state changes. **Still open 2026-08-01**: refreshed by direct row count (94 files, 1569/3039, open 1470); `checklists:refresh` remains unusable — the dry-run hung to a 600s timeout on a healthy host, so the "run the generator" half of this row is now blocked on a generator defect, not on host state. See Refresh Caveat above. Prior evidence 2026-07-26: `bun run checklists:refresh` updated `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` and `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json`; that clean-run claim is now doubted.
- [ ] Diagnose the `checklists:refresh` hang in `services/project-management/project-mangement-service/checklist-refresh/src/index.js`. Three independent passes (07-26 ×2 per `APP_LOADING_EXPERIENCE_CHECKLIST.md:129-130`, 08-01 ×1) failed to complete; the 08-01 run had no memory pressure to blame. Until fixed, every RYG index this generator writes is of unknown freshness.

## P0 - Current Owner Checklists

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [app-shell-app-and-service-improvement-checklist-2026-07-22.md](app-shell-app-and-service-improvement-checklist-2026-07-22.md) | 22/22 | 0 | Shellscrolls |
| [APP_SHELL_COMPANY_RUNTIME_ENV_FILES_CHECKLIST_2026-07-24.md](APP_SHELL_COMPANY_RUNTIME_ENV_FILES_CHECKLIST_2026-07-24.md) | 3/3 | 0 | Shellscrolls |
| [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md) | 53/99 | 46 | global runtime copy (one row removed since 07-27; +1/+4 more under loose matching) |
| [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md) | 38/62 | 24 | Shellscrolls |
| [APP_SHELL_NEXT_WORKING_CHECKLIST.md](APP_SHELL_NEXT_WORKING_CHECKLIST.md) | 14/22 | 8 | Shellscrolls |
| [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md) | 48/107 | 59 | Shellscrolls |
| [APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_HUMAN_BLOCKERS_CHECKLIST.md) | 5/13 | 8 | Shellscrolls |
| [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md) | 19/78 | 59 | Shellscrolls |
| [APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md](APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md) | 6/51 | 45 | Shellscrolls |
| [onboarding-completeness-checklist-2026-06-03.md](onboarding-completeness-checklist-2026-06-03.md) | 55/80 | 25 | Shellscrolls |
| [user-profile-page-benchmark-checklist.md](user-profile-page-benchmark-checklist.md) | 0/37 | 37 | Shellscrolls |
| [LAUNCHPAD_CORE_APP_LAUNCH_CHECKLIST_2026-07-01.md](LAUNCHPAD_CORE_APP_LAUNCH_CHECKLIST_2026-07-01.md) | 8/8 | 0 | Shellscrolls |
| [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md) | **13/78** | **65** | Shellscrolls — **transferred in from PMscrolls 2026-08-01** (see note below) |
| [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md) | 17/30 | 13 | Shellscrolls (newly linked 2026-08-01; parent of the auto-meet shard lane in P2) |
| [launchpad-sites-section-checklist-2026-07-30.md](launchpad-sites-section-checklist-2026-07-30.md) | 5/5 | 0 | Shellscrolls (newly linked 2026-08-01) |


### Transferred in from PMscrolls — 2026-08-01

`APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` (**13/78, 65 open**) moved from
`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/` into this lane by `git mv`.

**Why:** every row in it is App Shell's by the ownership boundary PM's own index states —
auth, session claims, onboarding, checkout, billing, entitlement, and the webhook boundary.
PM could not close any of it, and a 2026-08-01 burn-down triage classified all 65 open rows as
"not PM's work". Carrying it in the PM lane inflated PM's P0 denominator by 78 rows and made the
PM burn-down look 65 rows further from done than it was.

**Counting impact here:** Primary Shellscrolls 26 → 27 files, 596/962 → 609/1040; total matched
94 → 95 files, 1569/3039 → 1582/3117 (open 1470 → 1535). **This is scope transfer, not
regression** — the rows already existed and were already open; they are now counted against the
lane that can actually close them. PM's index records the mirror-image adjustment.

## P1 - Shell Components, Design, Builders, and App Scope

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [app-shell-components.md](app-shell-components.md) | 169/173 | 4 | Shellscrolls |
| [app-shell-next.md](app-shell-next.md) | 15/20 | 5 | Shellscrolls |
| [APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md](APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md) | 2/10 | 8 | Shellscrolls |
| [COMPONENT_STATE_COVERAGE_CHECKLIST.md](COMPONENT_STATE_COVERAGE_CHECKLIST.md) | 26/35 | 9 | Shellscrolls |
| [app-shell-builders-workflows-checklist-2026-07-10.md](app-shell-builders-workflows-checklist-2026-07-10.md) | 0/14 | 14 | Shellscrolls |
| [front-end-components.md](front-end-components.md) | 6/6 | 0 | Shellscrolls |
| [front-end.md](front-end.md) | 19/20 | 1 | Shellscrolls |
| [game.md](game.md) | 19/20 | 1 | Shellscrolls |
| [MOBILE_APP_REGISTRY_WIRING_CHECKLIST.md](MOBILE_APP_REGISTRY_WIRING_CHECKLIST.md) | 11/11 | 0 | Shellscrolls |
| [mobile-components.md](mobile-components.md) | 6/6 | 0 | Shellscrolls |
| [sandbox-components.md](sandbox-components.md) | 53/57 | 4 | Shellscrolls |
| [sandbox.md](sandbox.md) | 15/20 | 5 | Shellscrolls |
| [tool-shell-design-system-migration-2026-07-30.md](tool-shell-design-system-migration-2026-07-30.md) | 15/52 | 37 | Shellscrolls (newly linked 2026-08-01) |

## P1 - Global App Shell Named Checklists

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [APP_SHELL_APP_AND_SERVICE_INDEX_2026_07_22_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_APP_AND_SERVICE_INDEX_2026_07_22_REPORT_CHECKLIST_2026-07-23.md) | 0/9 | 9 | generated/global |
| [APP_SHELL_APP_MULTI_AGENT_REVIEW_2026_06_15_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_APP_MULTI_AGENT_REVIEW_2026_06_15_CHECKLIST_2026-07-23.md) | 1/58 | 57 | generated/global |
| [APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY_CHECKLIST_2026-07-23.md) | 0/3 | 3 | generated/global (6 rows retired 2026-07-27) |
| [APP_SHELL_APP_STRUCTURE_PLAN_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_APP_STRUCTURE_PLAN_CHECKLIST_2026-07-23.md) | 0/49 | 49 | generated/global |
| [APP_SHELL_CLEANUP_STRATEGY_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_CLEANUP_STRATEGY_CHECKLIST_2026-07-23.md) | 0/10 | 10 | generated/global (5 rows retired 2026-07-27; 10 confirmed STILL-LIVE) |
| [APP_SHELL_COLOR_TOKEN_CLEANUP_CHECKLIST_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_COLOR_TOKEN_CLEANUP_CHECKLIST_CHECKLIST_2026-07-23.md) | 0/31 | 31 | generated/global |
| [APP_SHELL_COMPONENTS_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_COMPONENTS_CHECKLIST_2026-07-23.md) | 0/16 | 16 | generated/global |
| [APP_SHELL_CORE_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md) | 0/24 | 24 | generated/global |
| [APP_SHELL_DRIFT_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_DRIFT_REPORT_CHECKLIST_2026-07-23.md) | 0/26 | 26 | generated/global (21 rows retired 2026-07-27; 22 confirmed STILL-LIVE — NOT a wholesale retire) |
| [APP_SHELL_NEXT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_NEXT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md) | 0/13 | 13 | generated/global |
| [APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md) | 2/14 | 12 | generated/global |
| [APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md) | 1/11 | 10 | generated/global |
| [APP_SHELL_SHELL_UI_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/APP_SHELL_SHELL_UI_CHECKLIST_2026-07-23.md) | 0/33 | 33 | generated/global |
| [app-shell-launchpad-observability-admin-logs-2026-07-21.md](../../../../../Scrolls/checklists/app-shell-launchpad-observability-admin-logs-2026-07-21.md) | 17/21 | 4 | global |
| [app-shell-navigation-classification-checklist-2026-07-16.md](../../../../../Scrolls/checklists/app-shell-navigation-classification-checklist-2026-07-16.md) | 17/18 | 1 | global (**re-opened** — a row was added since 07-27; was fully green) |
| [chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md](../../../../../Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md) | 75/188 | 113 | global cross-app |
| [app-shell-motion-implementation-checklist-2026-07-31.md](../../../../../Scrolls/checklists/app-shell-motion-implementation-checklist-2026-07-31.md) | 0/14 | 14 | global (newly linked 2026-08-01; created 07-31, no rows started) |
| [experience-service-app-shell-move-2026-07-30.md](../../../../../Scrolls/checklists/experience-service-app-shell-move-2026-07-30.md) | 6/9 | 3 | global (newly linked 2026-08-01) |
| [TOOL_SHELL_APPS_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/TOOL_SHELL_APPS_CHECKLIST_2026-07-23.md) | 0/6 | 6 | generated/global (newly linked 2026-08-01; sibling of the already-counted `shell-app-tool-separation/tools/shell-apps.md`) |

## P1 - Backend Hydration and Runtime Shards

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [backend-hydration-port-app-shell-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-port-app-shell-2026-07-21.md) | 1/5 | 4 | global |
| [backend-hydration-shard-01-app-shell-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-01-app-shell-2026-07-21.md) | 5/19 | 14 | global |
| [backend-hydration-shard-02-app-shell-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-02-app-shell-2026-07-21.md) | 16/19 | 3 | global |
| [backend-hydration-shard-03-app-shell-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-03-app-shell-2026-07-21.md) | 14/19 | 5 | global |
| [backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md) | 13/22 | 9 | global |
| [backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md) | 8/22 | 14 | global |
| [backend-hydration-shard-08-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-08-app-shell-sandbox-tools-2026-07-21.md) | 22/23 | 1 | global |
| [backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md) | 4/22 | 18 | global |
| [backend-hydration-shard-10-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-10-app-shell-sandbox-tools-2026-07-21.md) | 8/22 | 14 | global |
| [backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md) | 8/22 | 14 | global |
| [backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md) | 9/22 | 13 | global |
| [backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md) | 3/22 | 19 | global |
| [backend-hydration-shard-14-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-14-app-shell-sandbox-tools-2026-07-21.md) | 0/22 | 22 | global |
| [backend-hydration-shard-15-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-15-app-shell-sandbox-tools-2026-07-21.md) | 4/22 | 18 | global |
| [backend-hydration-shard-16-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-16-app-shell-sandbox-tools-2026-07-21.md) | 0/22 | 22 | global |
| [backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md) | 11/22 | 11 | global |
| [backend-hydration-shard-18-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-18-app-shell-sandbox-tools-2026-07-21.md) | 18/22 | 4 | global |
| [backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md) | 5/22 | 17 | global |
| [backend-hydration-shard-20-app-shell-sandbox-tools-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-shard-20-app-shell-sandbox-tools-2026-07-21.md) | 7/19 | 12 | global |

## P2 - Generated, Report-Shaped, and Reference Rows

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [APP_SHELL_FRONTEND_HUB_CHECKLIST.md](../../../../../Scrolls/checklists/by-source/.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md) | 3/46 | 43 | by-source |
| [app-shell-components.md](../../../../../Scrolls/checklists/by-source/design_system/base/checklists/app-components/app-shell-components.md) | 169/173 | 4 | by-source design-system |
| [app-shell-next.md](../../../../../../tool/landing-page-design-system-inventory/checklists/app-pages/apps/app-shell-next.md) | 5/6 | 1 | tool-owned inventory |
| [app-shell-next.md](../../../../../Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/app-shell-next.md) | 2/20 | 18 | by-source design-system |
| [app-shell-components.md](../../../../../Scrolls/checklists/DS-checklists/app-components/app-shell-components.md) | 189/370 | 181 | generated design-system |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md) | 44/44 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md) | 34/34 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md) | 38/38 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md) | 17/17 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md) | 12/12 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md) | 14/14 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md) | 16/16 | 0 | report-shaped |
| [APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md](../../../../../reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md) | 22/22 | 0 | report-shaped |
| [shell.md](../../../../../reports/checklists/shell-app-tool-separation/shell.md) | 0/4 | 4 | report-shaped |
| [shell-apps.md](../../../../../reports/checklists/shell-app-tool-separation/tools/shell-apps.md) | 0/1 | 1 | report-shaped |
| [projects-url-gap-checklist-2026-06-03.md](cross-app/projects-url-gap-checklist-2026-06-03.md) | 13/18 | 5 | Shellscrolls cross-app |
| [APP_SHELL_NEXT_WORKING_CHECKLIST.md](current-source/APP_SHELL_NEXT_WORKING_CHECKLIST.md) | 14/22 | 8 | Shellscrolls current-source copy |
| [APP_SHELL_NEXT_WORKING_CHECKLIST.md](src/app/APP_SHELL_NEXT_WORKING_CHECKLIST.md) | 14/22 | 8 | Shellscrolls source copy |
| [canvas-stack-implementation-checklist.md](tools/workflow-builder/canvas-stack-implementation-checklist.md) | 39/66 | 27 | Shellscrolls tool lane |
| [01-geocoding-crm-locations-checklist-2026-07-30.md](tools/auto-meet/01-geocoding-crm-locations-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [02-calendar-aware-scheduling-checklist-2026-07-30.md](tools/auto-meet/02-calendar-aware-scheduling-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [03-crm-writeback-checklist-2026-07-30.md](tools/auto-meet/03-crm-writeback-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [04-contact-matching-checklist-2026-07-30.md](tools/auto-meet/04-contact-matching-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [05-priority-scoring-checklist-2026-07-30.md](tools/auto-meet/05-priority-scoring-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [06-route-day-builder-checklist-2026-07-30.md](tools/auto-meet/06-route-day-builder-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [07-consent-compliance-checks-checklist-2026-07-30.md](tools/auto-meet/07-consent-compliance-checks-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [08-one-click-outreach-drafts-checklist-2026-07-30.md](tools/auto-meet/08-one-click-outreach-drafts-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [09-map-list-split-view-checklist-2026-07-30.md](tools/auto-meet/09-map-list-split-view-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |
| [10-post-meeting-workflow-checklist-2026-07-30.md](tools/auto-meet/10-post-meeting-workflow-checklist-2026-07-30.md) | 0/9 | 9 | Shellscrolls tool lane (auto-meet, newly linked 2026-08-01) |

All ten auto-meet shards are **0/9** — the lane was spec'd on 2026-07-30 and no
shard has been started. Its parent `AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md` sits
at 17/30 in P0, so the parent is well ahead of its own shards; treat the parent's
progress as scoping/design work, not shard delivery.

## Scope Rule (what this final counts)

A checklist is counted when it is (a) in the Shellscrolls owner lane, or (b) in an
active global/generated/report lane **and App-Shell-named** (`app-shell` /
`APP_SHELL` in the filename), or (c) a generated mirror or report of App Shell
source. The 2026-08-01 additions were selected under that rule, with one
deliberate exception: `TOOL_SHELL_APPS_CHECKLIST_2026-07-23.md` is not
App-Shell-named but its sibling `shell-app-tool-separation/tools/shell-apps.md`
was already counted, so counting one and not the other was incoherent.

### Considered and excluded (reversible — recorded so the decision is visible)

| Candidate | Rows | Why excluded |
| --- | ---: | --- |
| `.agents/Scrolls/checklists/SERVICE_APP_SHELL.final.md` | — | Peer **index**, not a source checklist. Counting it would double-count its own linked rows. |
| [`.agents/blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md`](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) | 56 boxes | **Derived registry, never count it.** Its 56 boxes restate the 119 human-blocked rows that already live in their source checklists (v0.1, human-blockers, auto-meet, loading, platform). Counting it would double-count them and inflate the total by ~2%. Close rows in the *source* checklist; this doc is a routing view for the human side. It lives outside the Scrolls lanes (in `.agents/blocker/`) partly so a lane-wide sweep cannot pick it up by accident. |
| `.agents/Scrolls/checklists/launchpad-header-cleanup-2026-07-31.md` | 4/8 | Launchpad-named, not App-Shell-named. Pull in if the shell claims launchpad header ownership. |
| `.agents/Scrolls/checklists/SHELL_PAGES_REDISTRIBUTION_STRATEGY_CHECKLIST_2026-07-23.md` | 0/26 | Shell-named but cross-app redistribution strategy; owner unresolved. |
| `.agents/Scrolls/checklists/local-container-shell-chrome-repair-2026-07-20.md` | 4/9 | Local container/runtime repair, not App Shell app/service source. |
| `.agents/Scrolls/checklists/server-launcher-shell-ux-checklist-2026-06-21.md` | — | Server-launcher tool, a different surface. |
| `.../Shellscrolls/checklists/current-source/APP_SHELL_NEXT_WORKING_CHECKLIST.previous.md` | 8/22 | Stale point-in-time snapshot, different in kind from the live `current-source`/`src/app` mirrors. See Legacy Exclusions. |
| `CRM_SHELL_UX_REVIEW_*`, `leadcaravan-*`, `*_30_DAY_TOOLTIP_ONBOARDING_*` | — | Owned by CRM / Leadcaravan / per-app tooltip lanes. |

Excluding these keeps the rule consistent with the 2026-07-27 pass. If the rule
should widen, widen it explicitly and re-baseline the totals in one pass rather
than absorbing files quietly.

## 2026-07-27 Multi-Agent Burn-down Pass

15 implementer agents across 3 waves, then 5 independent verifiers. Implementers
were forbidden from flipping their own boxes; only the verifier wave flipped, and
only after independently re-checking each citation against the repo.

**Result: +53 rows flipped, 32 rows retired, 5 proposed flips rejected.**

Rejections were: `user-profile-page-benchmark` rows 46/47/49 (partial fix against
whole-page row wording), `onboarding:55` (workspace parity — `OnboardingWorkspace.kt`
and an adjacent `ProfileService.kt` edit are **uncompiled** in this working tree, so
a runtime-honors claim is unproven), and `V0_1:79` (spans every v0.1 app; `tech-app`
independently confirmed to still have zero activation hooks).

### Generated-mirror incident (2026-07-27) — risk verdict LOW, closed

A wave-3 agent hand-patched the generated mirror
`design_system/base/mirrored-components/apps/app-shell-app/src/app/components/OnboardingPage.tsx`
after `generate-kit.mjs` OOM'd mid-run; `src/app/onboarding/page.tsx:5` imports the
mirror, so the wiring would otherwise be inert. Independent audit found the patch
**byte-verified generator-equivalent** (only the two claimed import rewrites; zero
leftover `@wa-aas/ui-kit/apps/app-shell-app/` specifiers) and matching the real
rewrite logic in `generate-kit.mjs`. The 7 files restored after the OOM are clean —
5 match HEAD exactly, 2 carry small legitimate import-only diffs from other agents'
in-flight work, no truncation, no 0-byte files remaining.

Two caveats: `generate-kit.mjs` is itself uncommitted-modified, so equivalence is
proven against the working tree and not HEAD; and `check:ui-drift` will fail
regardless because of 57 pre-existing dirty mirror entries from unrelated work — do
not misattribute that failure to this incident.

### Code shipped (verified)

- `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts` — HIGH: an
  unauthenticated proxy forwarding `RESEND_API_KEY`. Now admin-gated via
  `getAdminAccessContext()`, fails closed (503), resource+method allowlist,
  traversal rejected. Its old catch returned `error.message` verbatim while
  `getResendApiKey()` throws *inside* that try, leaking the env-var name; all
  error paths now return fixed literals. `route.test.ts` previously imported
  `createResendProxyHandler`, a symbol `git log --all -S` proves was never in the
  tree — the test could never load, which is why this shipped. 8 real tests now.
- `apps/app-shell-app/src/app/proxy.ts` — `x-forwarded-host` reached
  `buildAppRewrite("live")` and skipped the session gate. Now honored only when
  the direct `Host` is loopback AND the local-dev affordance is enabled. Inbound
  `x-wa-aas-*` stripping added (was absent). `?lab=true` and the client-writable
  `wa_aas_operating_mode` cookie were never covered by the `WA_AAS_ALLOW_LOCAL_*`
  pinning that `launch/compose.yaml:325-334` claims protects the public
  container. Proven by baseline swap: 9 new tests fail before, pass after.
- Four admin routes (`feature_flags`, `permissions`, `webhooks_retry`,
  `workflow_rerun`) moved `mode:"audit"` → `"enforce"`.
- Onboarding progress persistence wired end-to-end; `/backend/profile/onboarding/progress`
  had zero frontend callers. SUCCESS/PRODUCT/LEGAL/TECH/GAME added to
  `OnboardingWorkspace.kt`.
- `activateOnboarding` hooks added to finance, customer-success, legal, product.
- `WorkflowBuilderRuntimePage.tsx` — real `nodeTypes`/`edgeTypes` with `Handle`s,
  wired into `<ReactFlow>` at `:1890-1891`; delete/duplicate hotkeys.
- ProfilePage inline-validation a11y for 3 fields (see rejected flips below).
- Last raw CSS value in the app tokenized; `apps/app-shell-app` now `rawUnits: 0`
  across 161 CSS files.
- `scripts/testing/e2e-server-guard.ts` — new Playwright `globalSetup` that hard
  fails on a stale build id. See "False-green traps" below.

### Open defects found, NOT yet fixed

- **`/backend/marketing/*` all return HTTP 500.** Root cause: Kotlin
  companion-object `<clinit>` ordering in `MarketingContentRegistry.kt` —
  `BLOG_POSTS` (line 125) calls `blogPost(...)` which reads `CATEGORY_LABELS`,
  declared below it at line 141, so the static is still null. The JVM then marks
  the class erroneous permanently and Micronaut can never construct
  `MarketingContentController`. Fix is a one-line move. **The real defect:**
  `MarketingContentControllerTest` already asserts response bodies and WOULD have
  caught this — it is wired into no script and never runs.
- ~~5 admin routes export mutation verbs with **no** protection wrapper at all
  (worse than audit mode)~~ — **RETRACTED 2026-08-01, this finding was wrong.**
  All five are admin-gated, and were already gated when the claim was written:
  `webhook_retry_policy_route.ts`, `workflow_triggers_route.ts`,
  `webhook_destinations_route.ts`, `workflow_runs_route.ts` each call
  `getAdminAccessContext()` at the top of every exported verb and return
  `authentication_required` 401 / `onboarding_required` 403 /
  `admin_access_required` 403 — present at HEAD, and `workflow_runs_route.ts` has
  not been touched since 2026-06-24 (`c76f526c4`), i.e. a month *before* the
  finding. `cloudflare_route.ts` mutation handlers
  (`POST_SITE_DOMAIN_DNS:335`, `PUT_SITE_DOMAIN:389`, `DELETE_SITE_DOMAIN:468`,
  `POST_DNS_RECORD:524`, `PATCH_DNS_RECORD:545`, `DELETE_DNS_RECORD:574`) all
  enter through `getCloudflareContext()`, which calls `requireAdmin()` at `:251`
  and returns 403 before any Cloudflare client is constructed.
  **The real, much smaller gap:** these five use *inline* gating rather than the
  audited `mode:"audit"|"enforce"` wrapper used by `permissions_route.ts`,
  `feature_flags_route.ts`, `workflow_rerun_route.ts`, `webhooks_retry_route.ts`,
  `view-as/route.ts`, and `checkoutProxy.ts`. So they authenticate but are not
  audit-logged or enforce-mode policed. That is worth closing — it is not an
  unauthenticated-mutation hole, and describing it as one sent readers hunting a
  vulnerability that does not exist.
- `isLocalDevelopmentSubAppRuntimeRequest` serves `/crm/src/**` and
  `/crm/node_modules/**` outside the new proxy gate — plausible source
  disclosure, unproven either way.
- `/api/app-route-state` accepts equivalent `__wa_aas_proxy_*` query params
  unguarded, and `route-contract.ts` lists it in `appShellPublicReadyPaths`.
- `apps/app-shell-app/src/app/components/LaunchpadToolsSection.{module.css,tsx}`
  are **untracked in git**. Rows certifying that work as complete now exist, but
  the code has no commit history and a `git clean` would erase it.
  **Re-verified 2026-08-01: still untracked** — `git ls-files` returns nothing for
  either path while both exist on disk. Five days and one commit (`77f943ddc`)
  have passed without picking them up. This is the cheapest open item in the file
  and the only one where the loss is irreversible; commit it before the next swarm
  runs, because worktree-isolated agents branch from committed state and will not
  see these files at all.

### False-green traps closed

- `playwright.app-shell.config.ts` had `reuseExistingServer = !CI`, so a local
  e2e run silently attached to the prebuilt container on :3000 and reported
  green. `wa-aas-app-shell` serves a `.next` built 2026-07-26 10:52Z from named
  volume `wa-aas_app_shell_next`, and **26 shell source files are newer**,
  including `proxy.ts` and `route-contract.ts`. Guard now hard-fails on that
  build id; verified in 3 cases.
- `launch/turbo.json` was stripping port-override env vars, so redirecting e2e to
  a fresh server silently fell back to the stale one. Added to
  `globalPassThroughEnv`.
- **Caveat:** a container rebuild changes the BUILD_ID and disarms the guard;
  `WA_AAS_E2E_FORBIDDEN_BUILD_IDS` must be re-captured. The guard is
  negative-only and covers only the app-shell config — 17 other Playwright
  configs remain unguarded.

### Corrections to prior analysis (read before trusting a triage summary)

- The claim that containers ran a **different checkout** was FALSE. `stat -c '%d:%i'`
  returns the identical inode for all mount paths; Docker Desktop registers one
  directory under several content-addressed hashes. The real problem is build
  staleness, not checkout drift.
- `APP_SHELL_DRIFT_REPORT_CHECKLIST` was assessed as "retire wholesale — every
  cited artifact gone". Row-by-row verification found **22 of 47 rows still
  live**. The error: reading the `apps/app-shell-next` → `apps/app-shell-app`
  **rename as a removal**. Retiring on that basis would have buried 22 real
  problems permanently. Verify every retirement against the filesystem.
- Six further triage claims were refuted by the agents sent to act on them
  (duplicate hotkeys, rename support, `/backend/user-settings` "no GET anywhere",
  and others).

### Rejected flips (work real, rows correctly left open)

`user-profile-page-benchmark-checklist.md` rows 46/47/49 — the ARIA work on New
Password (`:3857`), TOTP (`:3977`) and Danger Zone (`:4244`) is real and correct,
but each row's wording demands full-page coverage ("**All** mutable fields",
provenance detail, org-policy gating) and ~15 other mutable fields have no
validation logic to attach to. Three checked boxes would have recorded a
5,938-line component as accessibility-complete.

### Row-shape defect (rows the generator cannot see)

`app-shell-next.md` has **36** items and `sandbox.md` **4** recorded as `| [ ] |`
inside table cells rather than line-start bullets. The RYG generator cannot count
them, so they are invisible to every total in this file. Fix the row shape before
trusting either file's completion percentage.

**Re-verified 2026-08-01: unchanged.** `app-shell-next.md` still carries 36
table-cell checkboxes (27 `[x]`, 9 `[ ]`) and `sandbox.md` still carries 4
(3 `[x]`, 1 `[ ]`). So this file's visible `15/20` for `app-shell-next.md` is
really 42/56 once the hidden rows are included, and `sandbox.md`'s `15/20` is
really 18/24. **40 rows repo-wide are uncounted in every total above** — the
real open count is ~1480, not 1470. Converting these two files to line-start
bullets is a mechanical fix and should precede the next recount.

## Swarm Capacity Plan (2026-08-01) — agents, models, tokens, wall-clock

Sizing to finish the App Shell against the 1470 open rows above. Every input is
either measured in this repo or taken from this file's own history; the
assumptions are named so they can be argued with.

### The headline: fleet size is not the binding constraint

**~197 of the 1470 open rows cannot be closed by any number of agents.** They need
credentials, provider billing, a deployed HTTPS host, an owner decision, or a
human first-user session. This is the same lesson the Creative index recorded
after its 25-agent run: *"fleet size was never the binding constraint."* Size the
swarm to the ~1273 agent-closable rows and hand the rest to a person.

> **Refined 2026-08-01 — the 197 is a keyword upper bound.** A row-by-row audit
> (see **[.agents/blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md)**) found **119**
> genuinely human-blocked rows, not 197. The 78-row difference is 72 false
> positives (verification narrative matching "confirmed…deployed", Tailwind
> colour debt matching "production", hydration-shard `PORT-CANDIDATE` rows
> matching "provider") plus 6 mirror duplicates of
> `APP_SHELL_NEXT_WORKING_CHECKLIST.md`. **The sizing below is therefore
> conservative** — true agent-closable is ~1351, not ~1273. The bespoke lane
> grows by ~78 rows (~22 dispatches, ~2M tokens); the wall-clock estimate is
> unaffected because the critical path is the serialized runtime lane, not the
> source lane. `HUMAN_SHELL_BLOCKERS.md` is the ordered work-list for the human
> side, including the env keys each blocker needs.

### Row composition (measured over all 1470 open rows)

| Class | Rows | Cost per row | Parallelizable? |
| --- | ---: | --- | --- |
| Mechanical re-verify (`Recheck verifier … for line N`) | 290 | very low | yes — 181 sit in `app-shell-components.md` alone |
| Hydration shard page rows (`*.tsx … current:`) | 227 | high | **no** — serialized on the runtime lane |
| Generated triage (`Assess & close:`) | 156 | low-medium | yes |
| Re-read-a-report rows | 12 | low | yes |
| Bespoke source/feature/test work | 785 | medium-high | yes, if file-disjoint |

Overlaid gate analysis (keyword heuristic, first-match): 152 human/provider, 45
deployed/public, 89 runtime/browser, 24 backend/Kotlin, 29 generated-mirror, 52
test/verify. **The heuristic over-reports "source-tractable"** — spot-checking 24
sampled rows showed hydration-shard and "verify keyboard/forced-colors/reduced-
motion" rows landing there despite genuinely needing runtime proof. Treat the
1079 source-tractable figure as an upper bound; ~1273 agent-closable is the
working number.

### Throughput anchor (measured, not assumed)

The 2026-07-27 pass on **this index** is the only real datapoint: 20 agents
(15 implementers in 3 waves + 5 verifiers) resolved 85 rows — 53 accepted flips
plus 32 retirements — with 5 proposed flips rejected.

> **4.25 rows resolved per agent dispatch; 3.5 accepted flips per implementer;
> ~9% of proposed flips were wrong and caught by verification.**

### Fleet sizing

Sizing stays inside the **row-class** partition so the column reconciles to the
1273 agent-closable rows. The 197 human/provider rows are subtracted from the
bespoke class (that is where they live — the mechanical, triage and hydration
classes are all code-shaped).

| Lane | Rows | Rows/dispatch | Implementer dispatches |
| --- | ---: | ---: | ---: |
| Mechanical re-verify | 290 | ~25 | 12 |
| Generated triage | 156 | ~12 | 13 |
| Re-read-a-report | 12 | ~12 | 1 |
| Bespoke source (785 − 197 human) | 588 | ~3.5 (measured) | 168 |
| Hydration shards | 227 | ~5 | 45 |
| **Implementers** | **1273** | | **~239** |
| **Verifiers** (at the 07-27 1:3 ratio) | | | **~80** |
| **Total dispatches** | | | **~319** (range 240–430) |

The **89 runtime/browser rows are not a sixth lane** — they are an overlay across
the classes above, marking which dispatches must wait for the serialized runtime
lane. Counting them separately would double-count rows already inside the bespoke
and hydration classes.

"Dispatch" is one agent doing one scoped unit of work, not a concurrent seat.
Concurrency here is capped at **16** (`min(16, nproc-2)`, 32 cores).

**Which way this is biased:** the measured 3.5 flips/implementer came from a pass
that deliberately went after the tractable rows first. The remaining tail is
harder by construction, so **3.5 is optimistic for what is left** — treat the
upper end of every range below as the more likely outcome, not the pessimistic
case.

### Model split — do not run this uniformly

| Model | Where | Why |
| --- | --- | --- |
| **Haiku 4.5** | the 290 mechanical re-verify rows | Existence/link checks against cited paths. High volume, low judgement. |
| **Sonnet 5** | bespoke source work, generated triage (~187 dispatches) | The bulk implementation tier. |
| **Opus 5** | all ~89 verifiers, plus hydration/runtime diagnosis | Verification is where this index has historically been saved. The 07-27 pass rejected 5 wrong flips **and** caught a proposed wholesale retirement of `APP_SHELL_DRIFT_REPORT_CHECKLIST` that would have buried 22 live problems permanently. Cheap verifiers would have shipped that error. |

### Token budget

Using this repo's own tiers (implementer ≈ a "Moderate" 30–150k unit):

| Line | Dispatches | ~tokens each | Subtotal |
| --- | ---: | ---: | ---: |
| Implementers | 239 | 80k | 19.1M |
| Verifiers | 80 | 45k | 3.6M |
| Orchestration, recounts, index refresh | — | ~10% | 2.3M |
| **Total** | | | **≈ 25M tokens** (range **16M–40M**) |

The range is wide because the 785 bespoke rows are not uniform — the color-token
cleanup row alone cites *16,410 color findings across 593 files*, which is a body
of work hiding behind one checkbox.

### Wall-clock

| Lane | Work | Estimate |
| --- | --- | --- |
| Parallel source lane | ~265 dispatches, ~12 min each, ~10 effective concurrent (disjoint partitioning never achieves the full 16) | **~5–6 h** |
| **Serialized runtime lane** | ~67 dispatches batched into ~32 container cycles; each needs a Next rebuild (~2.5 min) and the backend cold build is ~16 min | **~8 h — this is the critical path** |
| Human/provider rows | 197 rows | unbounded by agents |

**≈ 12–16 hours of agent wall-clock ≈ 3 working days** with supervision, for the
agent-closable ~1273 rows. The runtime lane, not the fleet, sets the schedule:
one shared `.next` volume and a build lock mean runtime proof cannot be fanned out.

### Blockers to clear BEFORE launching a swarm (all measured today)

1. **Worktree isolation is unusable here.** Measured on the Creative run:
   `git worktree add --detach` runs at ~950 files/min against a 17,400-file tree
   — **~18 min per worktree** on this Docker Desktop bind mount. A 25-agent fleet
   got half-populated checkouts, changed nothing, and every worktree was
   auto-removed as "unchanged": **zero rows closed in ~2 hours.** Run in the main
   checkout with strictly disjoint file partitions, or clone to native ext4.
2. **Base-ref selection.** Those worktrees were cut from `origin/main`, not the
   working branch. Verify `git -C <tree> log --oneline -1` before trusting any
   agent result.
3. **Commit `LaunchpadToolsSection.{tsx,module.css}`** — still untracked. Any
   isolated agent branches from committed state and will not see them.
4. **Rebuild the shell before any runtime row.** Verified today: the container
   *does* serve this checkout (identical inode `118:562949953764858`, and a
   write-probe here is visible at `/workspace` — so the old "different checkout"
   theory stays retracted), containers are up, and `GET :3000/` returns **200**.
   But `.next` was built 2026-08-01 09:02Z while shell source has been edited as
   recently as 11:52Z — **the served build is ~3h stale.** Runtime evidence taken
   against it is false-green.
5. **`checklists:refresh` is broken** — hangs past 600s on a healthy host. Budget
   the recount as manual row counting, and fix the row-shape defect (40 hidden
   table-cell rows) first or the final number will be wrong again.

### Recommended shape

Three sequential campaigns rather than one mega-fleet:

1. **Cheap-closers — script first, agents second (~1 h, ~2M tokens).** The 290
   mechanical rows all read `Recheck verifier Missing for line N: [file.tsx](path)`.
   **The existence half of that is deterministic — sweep all 290 with a script, not
   with agents.** Resolving a cited path is ~20 lines of JS (the recount script
   used for this refresh is the proof). Dispatch ~3 Haiku agents plus 2 Opus
   verifiers only for the residue where the row needs judgement beyond "does the
   path resolve." Highest rows-per-token in the index, and it shrinks the open
   count by ~20% before any expensive work starts.
2. **Source burn-down (~5 h, ~17M tokens, ~182 Sonnet + ~61 Opus verifiers).**
   Bespoke + triage + re-read rows, main checkout, file-disjoint partitions,
   commit early.
3. **Runtime lane (~8 h, ~5M tokens, ~45 dispatches + ~15 verifiers).** Serialized,
   after a clean rebuild. Hydration shards and browser proof.

Then hand the ~197 human/provider/deployed rows to an owner — no fleet closes them.

Legacy folders under `Shellscrolls/checklists/legacy/**` are intentionally kept
out of the active burn-down total. Reopen one only by moving or copying a current
owner-approved checklist row into an active Shellscrolls or global Scrolls lane.

`current-source/APP_SHELL_NEXT_WORKING_CHECKLIST.previous.md` (8/22) is excluded
as of 2026-08-01. It is a stale point-in-time snapshot of a file already counted
twice (the `current-source/` and `src/app/` mirrors are both live and both at
14/22); counting the `.previous` snapshot would be a third copy of the same intent
frozen at an older state.

The Shellscrolls copy of
`APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` is also excluded from
the active total as of 2026-07-26. It is retained for provenance only; the
newer global `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md`
is the runtime-proof source of truth.

## Proof Rules

- App Shell frontend source proof lives under `apps/app-shell-app`, especially `src/app`, `src/app/proxy.ts`, `route-contract.ts`, `platform`, `platform-ops`, and `shell_components`.
- App Shell backend proof lives under `services/App-Shell/app-shell` and may require the chat-gateway Gradle runtime because `:app-shell` is compiled into that backend.
- Source review does not close runtime, browser, public-host, provider, or control-plane rows.
- Static guards such as `quality:shell` and app-local `check-types` do not prove authenticated data or cross-tenant denial without runtime/API evidence.
- Generated mirrors and report-shaped checklists must be regenerated or reconciled through their owner scripts/reports; do not hand-edit generated inventories just to flip boxes.
