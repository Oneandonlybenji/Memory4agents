# CREATIVE.final — Creative App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Creative-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** A paying customer cannot safely sign up, pay, and use Creative in production until these close. Production-runtime + billing + live-proof + AI safety/publishing gates live here.
- **P1 — Core capability & experience.** Makes Creative genuinely good and differentiated — the builder, video editor, image/animation generation, live streaming, projects. Not release-gating for a first paid surface, but the reason to build Creative at all.
- **P2 — Hygiene, polish, mechanical, closed & superseded.** Tokenization, component/table inventory, data-sync tooling, design-pipeline plugin, and already-complete or consolidated-away checklists kept for the record.

Refreshed **2026-07-27** from live checklist state (previous generation 2026-07-11). All links
are relative to this `checklists/` directory. Counts are `done/total` over checkbox rows only
(`^\s*[-*] \[.\]`; done = `[x]`/`[X]`); refresh by re-running the grep in each file. `legacy/**`
and this file are excluded from the totals.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md](./CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md) | 387/424 | 37 open — browser/staging/billing/domain proof |
| **P0** | [PRODUCTION_SAAS_CHECKLIST.md](./PRODUCTION_SAAS_CHECKLIST.md) | 71/309 | 238 open — largest queue; URL/checkout/billing/tenant |
| **P0** | [CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md](./CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md) | 13/122 | 109 open — staging/prod/browser/walkthrough proof |
| **P0** | [CREATIVE_AI_RED_TEAM_CHECKLIST.md](./CREATIVE_AI_RED_TEAM_CHECKLIST.md) | 3/84 | 81 open — AI/publish/asset safety release gate |
| **P1** | [CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md](./CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md) | 124/131 | 🆕 7 open — release-gated only; no engineering work left |
| **P1** | [LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md](./LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md) | 148/255 | 107 open — per-platform live API integration |
| **P1** | [VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md](./VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md) | 21/198 | 177 open — NLE-parity video workflow (greenfield-heavy) |
| **P1** | [CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md](./CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md) | 57/79 | 22 open — builder + automation canvas finish-out |
| **P1** | [CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md](./CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md) | 10/50 | 40 open — import/preview/edit/publish `projects/` sites |
| **P1** | [CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md](./CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md) | 28/30 | 🆕 2 open — both the same in-flight gateway compile |
| **P1** | [CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md](./CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md) | 31/39 | ⬆ 8 open (was 12) — live-provider gate + human proof |
| **P1** | [ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md](./ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md) | 4/21 | 17 open — Astro inventory → editable landing pages |
| **P1** | [CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md](./CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md) | 8/15 | 7 open — published-lander pixel/conversion wiring |
| **P1** | [creative-animation-generation-checklist-2026-07-10.md](./creative-animation-generation-checklist-2026-07-10.md) | 3/30 | 27 open — animation gen (blocked on provider decision) |
| **P1** | [visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md](./visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md) | 1/85 | 84 open — consent-forward educational lander (feature) |
| **P1** | [LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md](./LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md) | n/a | uses `[done]`/`[verify]`/`[todo]` markers — not checkbox-counted |
| **P2** | [creative-shell-crm-depth-parity-checklist-2026-07-20.md](./creative-shell-crm-depth-parity-checklist-2026-07-20.md) | 27/31 | 🆕 4 open — all deferred/decision notes, not queued work |
| **P2** | [AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md](./AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md) | 21/24 | ⬆ grew 13→24 rows; 3 open — PAT rotation + parity proof |
| **P2** | [CREATIVE_ALL_TABLES_UI_CHECKLIST.md](./CREATIVE_ALL_TABLES_UI_CHECKLIST.md) | 20/24 | 4 open — 18 Airtable tables → bespoke UI pages |
| **P2** | [CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md](./CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md) | 11/53 | 42 open — bounded Spark wire-up/proof slices |
| **P2** | [creative-builders-workflows-checklist-2026-07-10.md](./creative-builders-workflows-checklist-2026-07-10.md) | 0/9 | 9 open — shared workflow-contract adoption/hardening |
| **P2** | [figma-creative-assets-checklist.md](./figma-creative-assets-checklist.md) | 48/76 | 28 open — design-pipeline Figma plugin local test |
| **P2** | [creative-components.md](./creative-components.md) | 160/161 | 1 open — component inventory / DS coverage |
| **P2** | [creative-app.md](./creative-app.md) | 18/20 | 2 open — CSS tokenization hygiene |
| **P2** | [CREATIVE_DS_GAP_CLOSURE_2026-07-11.md](./CREATIVE_DS_GAP_CLOSURE_2026-07-11.md) | 2/9 | 🆕 7 open — token/inline-style debt (largest DS bucket) |
| **P2** | [CREATIVE_APP_FINISH_OUT_CHECKLIST.md](./CREATIVE_APP_FINISH_OUT_CHECKLIST.md) | 0/97 | superseded by COMPLETION_EXECUTION (0 progress) |
| **P2** | [CREATIVE_APP_USER_READINESS_CHECKLIST.md](./CREATIVE_APP_USER_READINESS_CHECKLIST.md) | 0/81 | superseded by COMPLETION_EXECUTION (0 progress) |
| **P2** | [davinci/davinci-resolve-node-tree-checklist-2026-07-27.md](./davinci/davinci-resolve-node-tree-checklist-2026-07-27.md) | 21/21 | 🆕 ✅ closed |
| **P2** | [ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md](./ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md) | 6/6 | ✅ closed |
| **P2** | [CREATIVE_CHECKLIST_SCOUT_TRIAGE_2026-06-20.md](./CREATIVE_CHECKLIST_SCOUT_TRIAGE_2026-06-20.md) | 0/1 | triage record, not a burn-down list |
| **P2** | [LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md](./LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md) | n/a | plan doc, no checkboxes |
| **P2** | [PROJECTS_DIRECTORY_DESIGN_2026-06-20.md](./PROJECTS_DIRECTORY_DESIGN_2026-06-20.md) | n/a | design+contracts doc, no checkboxes |

Totals across active checklists: **1243 done / 2485 tracked** (~1242 open) — up from
1026/2252 on 2026-07-11. Reconciliation: +222 newly-tracked rows from five checklists added to
this index since (`ROUTING_OWNERSHIP` 131, `KOTLIN_GENERATION` 30, `shell-crm-depth-parity` 31,
`DS_GAP_CLOSURE` 9, `davinci` 21) plus 11 rows `AIRTABLE_TO_CREATIVE_SYNC` grew; +217 done.
Three files (`LANDING_PAGE_BUILDER_FINISH_PLAN`, `LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST`,
`PROJECTS_DIRECTORY_DESIGN`) carry no standard `- [ ]` checkbox rows and contribute 0 to the totals.
No P0 count moved this cycle — all 2026-07-11→07-27 progress landed in P1/P2 lanes.

---

## P0 — Ship-blockers

Nothing about Creative is "shippable to a paying customer" until these close. The app is still
**excluded from the default build** — `module-catalog.yml` has `creative-app` at
`status: transitional`, "Excluded from optimized default build/start until promoted; use
`profile:creative` or `profile:all-apps`" (re-verified 2026-07-27) — so the common thread is
production runtime + billing + live browser proof + AI-safety before any public publish.

**No P0 row moved between 2026-07-11 and 2026-07-27.** All four counts are unchanged; the
cycle's progress went to routing-ownership, Kotlin generation, image generation, shell parity,
and the Resolve/video lanes.

### [CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md](./CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md) — 387/424
The canonical "finish the app to a credible production-ready state" gate and the most-advanced P0. Source/test/type/CI rows are green; the 37 open rows concentrate in **browser-level Playwright flows, production/staging environment proof, public custom-hostname rendering, asset privacy, domain lifecycle, and tenant/billing/permission walkthroughs**. Step 0 (prerequisite, not a counted row): replace the untracked build stub with a tracked fix and prove the app builds under `profile:creative` — until that lands nothing else can deploy. Do not treat prior source/test rows as production proof until live backend + browser gates are rerun.

### [PRODUCTION_SAAS_CHECKLIST.md](./PRODUCTION_SAAS_CHECKLIST.md) — 71/309
The largest open queue (238 rows): launch Creative as a production SaaS on a public URL with authenticated access, **paid checkout, billing records, tenant-scoped Creative data, and operational verification**. Split between source-controlled readiness (evidenced) and production operations (needs credentials/infra/DNS/provider state). Before broad execution: freeze the GA route scope, decide whether billing/checkout is in scope, hide non-launch lab/preview surfaces, and refresh real `/backend/creative/status|overview` + browser builder/publish/domain/asset/staging proof.

### [CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md](./CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md) — 13/122
The dedicated proof-gate lane derived from the two checklists above plus the Cloudflare-for-SaaS staging runbook: turn the remaining launch gaps into **staging, production, browser, and walkthrough proof**. 109 open rows — this is the evidence layer the other P0s depend on; no amount of green unit tests substitutes for a live run.

### [CREATIVE_AI_RED_TEAM_CHECKLIST.md](./CREATIVE_AI_RED_TEAM_CHECKLIST.md) — 3/84
Makes Creative red-team work a **release gate for model integration, asset generation, public publishing, and AI-assisted workflows**. Barely started (3/84) but genuinely gating: covers every Creative route plus backend surfaces owning runtime truth, authorization, asset download/upload, publish state, and future AI job execution. Public publishing + model output cannot go live to paying tenants until this passes — hence P0 despite low progress.

---

## P1 — Core capability & experience

The reason to build Creative: builders, a pro-grade video editor, generative image/animation,
live streaming, and a projects/landing surface. Not first-paid gating, but where the product
value lives.

### [CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md](./CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md) — 124/131 🆕
Executes the ownership decisions from the Creative Routing Ownership Audit across the **104
contracted Creative routes**. Implementation and pre-release proof are **complete**; the 7 open
rows are **blocked at the compatibility-removal release gate**, awaiting the first qualifying
normal release plus its 30-day / two-release observation evidence. Nothing to engineer here —
don't schedule it as work, and don't burn agent time trying to close the rows early. Feeds the
GA-route-scope freeze that `PRODUCTION_SAAS_CHECKLIST` asks for before broad execution.

### [CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md](./CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md) — 28/30 🆕
Execution tracker for the Creative Kotlin generation strategy — the backend-side generated
models/services that Creative's runtime data depends on. 28/30 with **both open rows being the
same in-flight quiescent chat-gateway compile** (Phase 0 gate + the module-group batch compile).
The checklist records the full diagnosis chain for prior failures (stale KSP output, daemon OOM,
a concurrent `gradlew --stop`, and a Windows-bind-mount `MAX_PATH` overflow on Micronaut KSP
generated filenames) and the working command with build dirs relocated to native ext4. Shares
blockers with `.agents/Scrolls/checklists/backend-hydration-*.md` shards 11/13/17/19/20 — check
items off in both places when a blocker clears.

### [LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md](./LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md) — 148/255
Turns the live-streaming platform integration plan into phase-by-phase execution **without overstating which platforms have true public live APIs** (uses `[~]` for scaffold-only). 107 open rows across per-platform ingest/broadcast integration and proof.

### [VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md](./VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md) — 21/198
The biggest capability bet: bring the video editor to the core job categories of Final Cut / Premiere / Avid / Resolve on a **web-first rollout path** — ingest, organize, timeline edit, captions/assisted edits, accurate preview, reliable render, and tenant/quota/billing/safety/asset-governance enforcement. Greenfield-heavy (21/198); sequence after the P0 gate is within reach.

### [CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md](./CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md) — 57/79
Canonical goal-mode finish-out for the production Creative landing-page builder, the App Shell automation canvas, and the CRM workflow runtime — **without turning App Shell into a second landing-page builder**. 72% done; 22 rows left to harden the builder/publish surface and keep the ownership boundary clean.

### [CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md](./CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md) — 10/50
Discover, import, preview, edit, and publish site projects that live under the repo-level `projects/` directory (distinct from the builder-backed landing-page project list). Partially superseded on three points by the design doc [`PROJECTS_DIRECTORY_DESIGN_2026-06-20.md`](./PROJECTS_DIRECTORY_DESIGN_2026-06-20.md) — reconcile against it before executing the 40 open rows.

### [CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md](./CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md) — 31/39 ⬆
Execution tracker for the image-generation strategy across **SEO · ads · direct-response landing pages · emails · product pages**. Lane B + Lane C built and verified app-locally against `local-dev` (check-types clean, 12/12 tests). Advanced 27→31 this cycle; the remaining 8 rows are now almost entirely **live-provider and human-runtime proof**, not build work: set a real `CREATIVE_AI_REPLICATE_API_TOKEN` in the backend env, run one live Flux-Schnell job end-to-end and persist a real (non-SVG) image, capture the proof artifact, decide whether a second provider is needed, and confirm the Generate buttons in a browser. **Hard gate carried in the checklist: at least one real image must be verified before any user-facing "Generate" button ships** — the buttons exist today but emit `local-dev` placeholders.

### [ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md](./ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md) — 4/21
Drives the Astro-inventory → Creative-app landing-page strategy to done. Track A (hygiene: repoint import to canonical `sites/*`) is essentially complete; the completed first slice is the ✅ [`ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md`](./ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md) sub-checklist. 17 open rows convert the remaining Astro inventory into editable landing pages.

### [CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md](./CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md) — 8/15
Source-tractable slice: wire the existing first-party lander pixel pipeline into **published pages** (conversion/analytics) plus cleanup debt. Infra/payment items are explicitly owner-action-blocked and out of scope here. 7 open rows.

### [creative-animation-generation-checklist-2026-07-10.md](./creative-animation-generation-checklist-2026-07-10.md) — 3/30
Execution checklist for the animation-generation strategy. **Blocked at Phase 0 step 1** on a live external video/motion provider (vendor + credentials + per-generation cost — owner decision); the five channels form a strict dependency chain so it cannot be parallel-fanned until that lands. The Phase 1 export layer + parts of Phase 2 can proceed against the `local-dev-video` placeholder. Do file-mutating work in git worktrees (a concurrent Codex agent in this checkout runs `git reset --hard HEAD`).

### [visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md](./visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md) — 1/85
A Creative-owned interactive lander that teaches what a site can learn from a URL visit, using **transparent, consent-forward, local-first demos** instead of covert tracking. A single differentiated content feature; 84 rows open (barely started).

### [LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md](./LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md) — not checkbox-counted
Production checklist for the flagship landing-page builder (project persistence, runtime templates, asset records, publish state, Cloudflare-backed domain provisioning, public custom-host render path). Uses `[done]`/`[verify]`/`[todo]` **multi-char status markers**, so it does not register on the `- [ ]` checkbox count — read the `[verify]`/`[todo]` rows directly. Its production-proof rows overlap the P0 lanes above; treat those as owned there.

---

## P2 — Hygiene, polish, mechanical, closed & superseded

Keep Creative healthy and keep the record straight; none of these block ship or headline capability
— **with one exception: the Airtable PAT rotation in `AIRTABLE_TO_CREATIVE_SYNC` is live credential
hygiene and should not wait for a P2 sweep** (see burn-down step 0).

### Open
- **[creative-shell-crm-depth-parity-checklist-2026-07-20.md](./creative-shell-crm-depth-parity-checklist-2026-07-20.md) — 27/31.** 🆕 Bring Creative's page shells, chrome, and surfaces up to the depth CRM set, via shared workspace surface enrichment plus a Creative-scoped rhythm layer. The survey found **loading screens already at parity** (all three apps build on `@wa-aas/app-shell` route-loading panels + `WorkspaceThemeBootstrapScript`), so no work was needed there. Effectively done: the 4 open rows are a deferred separate work item (systemic local app-shell chrome/sidebar layout), an unobserved dashboard hover-lift, a cross-app adoption decision for finance/projects/chat, and one known no-op. Don't treat 27/31 as queued work.
- **[CREATIVE_ALL_TABLES_UI_CHECKLIST.md](./CREATIVE_ALL_TABLES_UI_CHECKLIST.md) — 20/24.** Map all 18 Airtable tables (base `app0dfB94VfFzmnh7`) into `creative_*` targets and give each a bespoke page with search/sort/filter/pagination controls. Foundations + mapping done; 4 rows left.
- **[AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md](./AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md) — 21/24.** ⬆ A re-runnable agent/script that pulls every Airtable table/field, reconciles against schema, and populates the app with live data (live key + `--snapshot-json` fallback). Grew 13→24 rows and closed 11 this cycle. 3 rows left: **rotate the Airtable PAT (it was shared in chat — treat as a live credential-hygiene item, not hygiene-lane deferrable)**, extend `TARGET_MAP`/migrations only where fields need first-class Creative behavior, and prove parity (row counts, field-drift report, scoped table counts, backend compile/tests, runtime readback) before retiring Airtable.
- **[CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md](./CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md) — 11/53.** Bounded Spark execution slices for wire-up, verification, smoke/guard coverage, and proof capture — explicitly **not** for open-ended product architecture or launch decisions (those route up to the P0 canonical checklists).
- **[creative-builders-workflows-checklist-2026-07-10.md](./creative-builders-workflows-checklist-2026-07-10.md) — 0/9.** Evaluate expressing the Creative Builder graph as a specialization of `@wa-aas/workflow-contract` (model only, keep the `@xyflow/react` canvas) and harden the builder surfaces. Consolidation/refactor lane; not started.
- **[figma-creative-assets-checklist.md](./figma-creative-assets-checklist.md) — 48/76.** Get the WA-AAS Creative design-pipeline Figma plugin (`services/creative/design-pipeline`) to a locally testable state. Design-pipeline tooling; 28 rows left.
- **[creative-components.md](./creative-components.md) — 160/161.** App-owned component/UI inventory for DS coverage, migration, and QA scoping (150 component files, 6 source roots). 1 row left.
- **[creative-app.md](./creative-app.md) — 18/20.** Strict CSS tokenization for `apps/creative-app` (9 CSS files, 639 app custom-property declarations). 2 rows left (raw motion-timing values in the reduced-motion block + a build/type gate).
- **[CREATIVE_DS_GAP_CLOSURE_2026-07-11.md](./CREATIVE_DS_GAP_CLOSURE_2026-07-11.md) — 2/9.** 🆕 The real design-system debt lane — **Creative and Product are the two largest token-debt buckets in the repo**, and this is much bigger than the 2-rows-left `creative-app.md` tokenization file suggests. Measured baseline: **721 hand-rolled `<button>`s** (ratcheted), ~796 inline `fontSize` sites, 427 `--creative-*` vars and 113 `--app-css-creative-app-*` staging vars (239 refs) to migrate to DS tokens, plus a raw-Tailwind-palette sweep in the Figma/plugin mirror tabs. Rule: **tokenize promoted runtime routes before generated/Figma-mirror folders.** One open row is a classification decision (keep mirror imports in the production debt gate or move them to a documented cleanup path — don't hide promoted runtime surfaces either way). Gates: `bun run check:handrolled-buttons` no increase, `bun run quality:design-tokens` creative bucket = 0. Reconcile with `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`; don't duplicate.

### Superseded (retained for the record, not in `legacy/`)
- **[CREATIVE_APP_FINISH_OUT_CHECKLIST.md](./CREATIVE_APP_FINISH_OUT_CHECKLIST.md) — 0/97.** Early (2026-06-02) consolidation of the older Creative checklists + DS/runtime audits into one finish-out list. Its content was folded into [`CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md`](./CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md); the 0/97 reflects that it was never burned down here. Do not execute — use the canonical completion checklist.
- **[CREATIVE_APP_USER_READINESS_CHECKLIST.md](./CREATIVE_APP_USER_READINESS_CHECKLIST.md) — 0/81.** Companion 2026-06-02 "safe/usable for real users across routes/components/mutations/permissions" list, likewise consolidated into the completion checklist. Retained for provenance; 0 progress.
- **[CREATIVE_CHECKLIST_SCOUT_TRIAGE_2026-06-20.md](./CREATIVE_CHECKLIST_SCOUT_TRIAGE_2026-06-20.md) — 0/1.** A read-only scout-swarm triage record reclassifying open items across 6 Creative checklists (already-done drift / mechanical / needs-decision / infra-blocked). Reference, not a burn-down list.
- **[LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md](./LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md) — no checkboxes.** Prose finish plan for the landing-page builder; feeds `LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`. Reference doc.
- **[PROJECTS_DIRECTORY_DESIGN_2026-06-20.md](./PROJECTS_DIRECTORY_DESIGN_2026-06-20.md) — no checkboxes.** Design + contracts only (no backend/UI/publish code); a human checkpoint gates any build past Phase 1. Supersedes parts of `CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md`.

### Closed (retained for evidence)
- **[davinci/davinci-resolve-node-tree-checklist-2026-07-27.md](./davinci/davinci-resolve-node-tree-checklist-2026-07-27.md) — 21/21 ✅.** 🆕 Exposed a compact, repo-owned DaVinci Resolve color node tree surface through the existing Codex MCP bridge, across the source / tests / mcp-stdio / live-Resolve-status-probe proof lanes — explicitly **without** claiming the unavailable live-Resolve project proof passed. Front matter `status: complete`. First entry in the new `davinci/` subdirectory.
- **[ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md](./ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md) — 6/6 ✅.** Repointed the creative-app site-import pipeline from the stale `apps/customer-success-app/Active/*` tree to canonical `sites/*` and re-imported yoursolarinfo; verified by `htmlToBuilder.test.ts`.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded by the active checklists above.
- [legacy/PRODUCTION_READINESS_CHECKLIST.md](./legacy/PRODUCTION_READINESS_CHECKLIST.md) — early (2026-05-25) transitional→production readiness list for the Creative app/packages/services; superseded by the P0 lanes.
- [legacy/design-pipeline/figma-creative-assets-checklist.md](./legacy/design-pipeline/figma-creative-assets-checklist.md) — older Figma-plugin/token-connect list pointing at the renamed `services/creative-app/design-pipeline` path; superseded by the active [figma-creative-assets-checklist.md](./figma-creative-assets-checklist.md).

Related lanes outside this directory (Creative-adjacent, owned elsewhere). **These are not in the
priority table and do not enter the totals** — links above are relative to this directory — but as
of 2026-07-27 the main `.agents/Scrolls/checklists/` lane holds real, actively-moving Creative
work that this index previously didn't mention at all:

| Checklist (in `.agents/Scrolls/checklists/`) | Done/Total | What it is |
| --- | --- | --- |
| `creative-resolve-video-finishing-implementation-checklist-2026-07-27.md` | 64/76 | Resolve/Fusion video-finishing implementation; the most active Creative lane right now |
| `creative-figma-library-sync-checklist-2026-07-24.md` | 26/42 | Figma published library → `creative_marketing_assets` via design-pipeline → R2, ledgered by `creative_sync_runs` |
| `backend-hydration-port-creative-app-2026-07-21.md` | 25/32 | Creative's shard of the backend-hydration campaign (single-agent-owned file) |
| `creative-finance-backend-data-speed-completion-checklist-2026-07-25.md` | 24/33 | Remove fixture/seed masking from promoted paths; route-level perf proof |
| `CREATIVE_APP_GENERATED_CODE_USABILITY_AUDIT_2026-07-21.md` | 11/17 | Which generated-code lanes must be refreshed/tracked for the builder to be usable |
| `creative-competitive-ads-to-figma-tool-2026-07-16.md` | 8/9 | URL → normalized public ad records → Figma evidence board |
| `creative-video-swarm-agent-docs-2026-07-27.md` | 6/10 | Docs for `.agents/mcp/davinci/backlog/video-swarm` |
| `creative-menu-sidebar-layout-fix-2026-07-21.md` | 5/6 | Sidebar layout fix (front matter `status: complete`) |
| `creative-resolve-video-improvement-audit-2026-07-27.md` | 4/6 | Audit feeding the Resolve finishing checklist above |
| `creative-finance-data-model-speed-audit-2026-07-25.md` | 5/5 ✅ | Backend-backed vs fixture/local/snapshot audit |
| `leadcarvan-creative-builder-index-matrix-2026-07-21.md` | 5/5 ✅ | Lead Caravan → builder site-index fields + testing matrix |

**Ignore the generated mirror lane when scoping work.** Several `*_CHECKLIST_2026-07-23.md` files
in that same directory are report→checklist mirrors emitted by `report-queue-checklists.mjs`
(front matter carries `generator:` and `source-report:`), all sitting at 0 done, and four are
name-twins of checklists tracked here — `CREATIVE_ROUTING_OWNERSHIP_AUDIT_…` 0/95 vs
`CREATIVE_ROUTING_OWNERSHIP_EXECUTION_…` 124/131, `ASTRO_TO_CREATIVE_LANDING_STRATEGY_CHECKLIST_…`
0/29 vs `…_EXECUTION_2026-06-25` 4/21, `CREATIVE_COMPONENTS_CHECKLIST_…` 0/14 vs
`creative-components.md` 160/161, and `SERVICE_CREATIVE.final.md` 0/8 vs this file. Counting them
as live Creative work overstates the open queue by roughly 250 rows.

- Design-system by-source (tracked in `CHECKLIST_RYG_INDEX.md`): `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/creative-components.md`, `.../app-pages/apps/creative-app.md`, `.../app-tokenization/apps/creative-app.md`.
- Companion strategies/reports/runbooks: `../strategies/`, `../reports/`, `../runbooks/` (e.g. the image-generation strategy/survey, animation strategy/inventory, Kotlin-generation strategy + gap report, Resolve video-finishing strategy, Cloudflare-for-SaaS staging-proof runbook).

---

## Suggested burn-down order

0. **Cheap closers first** (new this refresh — hours, not weeks, and they unblock others): finish the single in-flight chat-gateway compile that closes `CREATIVE_KOTLIN_GENERATION` (2 rows, both the same run) and **rotate the Airtable PAT that was shared in chat** (`AIRTABLE_TO_CREATIVE_SYNC`) — that one is credential hygiene wearing a P2 badge, so don't let the "fold P2 into whatever you're touching" rule defer it.
1. **P0 build unblock** — land the tracked `profile:creative` build fix (COMPLETION_EXECUTION Step 0); nothing deploys while `creative-app` is `status: transitional` and excluded from the default build. Still true as of 2026-07-27.
2. **P0 proof spine** — `CREATIVE_REMAINING_PRODUCTION_PROOF` staging/browser/walkthrough proof → closes the live gates in `CREATIVE_APP_COMPLETION_EXECUTION` → `PRODUCTION_SAAS` URL/checkout/billing/tenant + operational verification. **This is where the last two weeks produced no movement** — all four P0 counts are unchanged since 2026-07-11 while P1/P2 advanced. If the goal is ship, the next cycle has to spend here.
3. **P0 AI safety** — `CREATIVE_AI_RED_TEAM` before any public publish / model output reaches paying tenants.
4. **P1 capability** — sequence once the P0 gate is within reach: `CREATIVE_WORKFLOW_BUILDER` + `LANDING_PAGE_BUILDER_PRODUCTION` finish-out (flagship surface), then `CREATIVE_IMAGE_GENERATION` (now 8 rows, mostly one live Replicate run + human browser confirmation — cheapest remaining P1 win) / `creative-animation-generation` (unblock the provider decision first), `LIVE_STREAMING`, `VIDEO_EDITOR_PRO_PARITY`, and the `projects/` + Astro-landing lanes. The Resolve/video work is currently running in the main Scrolls lane (see the related-lanes table), not here.
5. **P2** — fold tokenization/component/table/sync/plugin hygiene into whatever surface you're already touching; don't schedule standalone. **Exception: `CREATIVE_DS_GAP_CLOSURE` (2/9) is a genuinely large body of work** hiding behind a small row count — 721 hand-rolled buttons, ~796 inline `fontSize` sites, 540 vars to migrate — so scope it deliberately rather than assuming it rides along. Leave the superseded 0-progress finish-out/user-readiness lists alone, and leave `CREATIVE_ROUTING_OWNERSHIP_EXECUTION`'s 7 rows alone (release-gated, not workable).

## What changed in this refresh (2026-07-11 → 2026-07-27)

- **Added 5 checklists** that existed on disk but were missing from the index: `CREATIVE_ROUTING_OWNERSHIP_EXECUTION` (124/131), `CREATIVE_KOTLIN_GENERATION` (28/30), `creative-shell-crm-depth-parity` (27/31), `CREATIVE_DS_GAP_CLOSURE` (2/9), `davinci/davinci-resolve-node-tree` (21/21 ✅).
- **Counts moved** on two existing entries: `CREATIVE_IMAGE_GENERATION` 27/39 → 31/39; `AIRTABLE_TO_CREATIVE_SYNC` 10/13 → 21/24 (the file grew by 11 rows).
- **Totals** 1026/2252 → 1243/2485.
- **All other counts verified unchanged**, including every P0.
- **Added a related-lanes table** for the 11 actively-moving Creative checklists in `.agents/Scrolls/checklists/`, and flagged the generated `*_2026-07-23` report-mirror files so they aren't mistaken for open work.
- Re-verified against the filesystem (not prose): the `creative-app` build-exclusion claim, via `launch/module-catalog.yml`.
- **Not re-verified this pass:** the qualitative "what's left" prose inside each P0 checklist. Counts are live; the narrative descriptions of the open P0 rows are inherited from 2026-07-11 and unchanged, which is consistent with those counts not having moved.

## Execution attempts (read before launching a fan-out here)

**2026-07-27 — 25-agent parallel burndown: launched, aborted, zero rows closed.** A fleet was
fanned out across the source-tractable lanes (11 agents sharding the `CREATIVE_DS_GAP_CLOSURE`
token debt over `src/app`, plus Codex Spark, workflow-builder, Astro-landing, Kotlin, analytics,
builders-workflows, all-tables, tokenization, Figma-pipeline and projects-directory). It ran ~2
hours and produced **no branches, no commits, no file changes, and no checklist movement**;
totals re-verified at 1243/2485 afterwards, identical to before.

Cause — worth knowing before anyone retries: **git-worktree isolation is not usable in this
checkout, and the reason is measured, not inferred.** A control run of
`git worktree add --detach` here checked out at roughly **950 files/min against a 17,400-file
tree — about 18 minutes for a single worktree.** The command itself succeeds (it is not failing
on an illegal filename or a path-length error); it is simply that slow on this Windows-drive
bind mount. The workflow was handing agents a new worktree every ~10 minutes, so **agents were
starting work inside half-populated checkouts**, found no files to act on, changed nothing, and
each worktree was then auto-removed as "unchanged". That fully accounts for zero branches, zero
commits and zero movement. Related bind-mount pathology is already documented from the other
direction in `CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md` (Micronaut KSP generated
filenames exceeding Windows `MAX_PATH`, fixed by relocating Gradle build dirs to native ext4).

**A second, independent defect — arguably the more important one.** The worktrees were created
from **`origin/main`**, not from the working branch (`pm-final-burndown-2026-07-27`). Even on an
instant filesystem every agent would have been reading the wrong base: no committed index
refresh, and none of the other in-flight branch work. **Any future fan-out here has to solve
base-ref selection, not just I/O speed** — verify with `git -C <worktree> log --oneline -1`
before trusting a single agent result.

Second-order effect worth budgeting for: **`rm -rf` of an abandoned worktree is also very slow
here and intermittently fails with "Directory not empty"**, so cleanup needs retries and is not
instant. Abandoned scratch worktrees under `.claude/worktrees/` are the pre-existing normal
state of this checkout (there are older ones from 2026-07-02 and 2026-07-10); they are ignored
scratch, not damage.

**The lesson for scoping, not just tooling:** fleet size was never the binding constraint on
this index. Even a fully working 25-agent run could only have touched the ~100 source-tractable
rows plus the DS token-debt body. The other ~1140 open rows are gated on live infrastructure,
credentials, an owner decision, and a release-observation window — none of which parallelism buys.

If you retry a fan-out, do one of:
- run agents **in the main checkout with strictly disjoint file partitions** (the `src/app` shard
  map above is already file-disjoint), accepting that a concurrent external agent running
  `git reset --hard HEAD` in this checkout can destroy uncommitted work — so commit early; or
- clone to **native ext4** and fan out there, then merge back.

Nothing about the priority table, the exclusions, or the burn-down order changed as a result of
this attempt — the ~465 P0 live-proof rows, the 178 "do not execute" rows, and the
credential/owner-decision/release-gated lanes remain closed to agents regardless of fleet size.
