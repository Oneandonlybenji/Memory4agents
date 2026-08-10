# Shell triage — Group 3: P1 Global App Shell Named Checklists

Agent: triage 3 of 5. READ-ONLY. No checkbox flipped, no product code touched, no builds run.
Date: 2026-07-27. Repo root `R` = `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/27e223f671be3872740bcaa68ba7a70fac8c1c96fd1adeffab578ca63961a386`.
Global lane `G` = `$R/.agents/Scrolls/checklists`.

## Classification rule applied uniformly (state it, so the conductor can re-derive)

All 13 `*_CHECKLIST_2026-07-23.md` files were emitted by `report-queue-checklists.mjs` from an
older source report. Per `shell.final.md` burn-down row 38 ("re-read their source report, update
reality, and mark obsolete rows RETIRED — not burn down stale report text"), the rule is:

1. **`- [ ] Assess & close: <verbatim report narration>` → `E` by default.** These rows are report
   prose re-emitted as bullets. They are not actions.
2. **Exception → `A`**: the narration names a *concrete, verified-still-true* defect whose fix is an
   edit under `apps/app-shell-app/**` or `services/App-Shell/**`.
3. **Exception → `B`**: the claim is a runtime assertion provable against the live
   `wa-aas-app-shell` / `wa-aas-backend` containers.
4. **Phase-1 rows** (`Re-read <report> and confirm which findings are still true` / `Diff scope
   against related checklists` / `Decide scope: execute / partially execute / retire`) → **`F`**.
   This triage file *is* the re-read, the dedupe sweep and the scope decision; the conductor can
   flip them citing this document plus the per-file `source report accuracy` verdict below.
5. **Wrap-up rows**: `Verify the executed changes with the smallest relevant checks` → `E` when the
   file has no A-rows, `A` when it does. `Update <report> so it reflects reality (or mark it
   retired)` → `E` (that edit *is* the retirement). `Run bun run report:master-chief and confirm
   this report is no longer ⚪` → **`D`** (owner script, never hand-flip).
6. Blocks delimited by `<!-- checklist-refresh:verification-follow-up:start/end -->` → **`D`**
   (written by `bun run checklists:refresh`; hand-flipping them is overwritten on next refresh).
7. Rows whose target lives outside `apps/app-shell-app/**` / `services/App-Shell/**` are **never A**,
   regardless of how doable they look — they belong to another owner. Marked `E (other owner)` so
   the disjoint-file assignment for later waves is not poisoned.

Rows are grouped where the generator emitted N near-identical bullets; the group count and the
phase are given so every open row is accounted for. Per-file totals reconcile to the stated `0/N`.

## Global filesystem verification done for this triage (one probe pass, no builds)

Facts established, reused across every file below:

| Claim from the reports | Reality 2026-07-27 |
| --- | --- |
| `apps/app-shell-next/**` | **GONE** — dir does not exist; `apps/app-shell-app/platform-ops/scripts` is the live path |
| `apps/app-shell-app/sandbox-apps/` (~1,273 files) | **GONE** — dir does not exist (0 files); matches burn-down evidence `sandboxAppsHits=0` |
| `apps/customer-success/{services,libraries,scripts}` symlinks | **GONE** — none exist |
| `apps/crm-tool`, `apps/game`, `apps/sandbox`, `apps/tech` | **GONE** — renamed; live set is `crm-app`, `game-app`, `tech-app`, `project-management-app`, … |
| `apps/tech/schema_finance`, `apps/finance-app/schema_finance` | **neither exists** |
| `apps/project-management/package-lock.json`, `project_mangement_components/` | **GONE** |
| `module-catalog.yml` crm-tool double-listed | **FALSE now** — exactly 1 entry, `launch/module-catalog.yml:68`, path `apps/crm-app` |
| `services/project-management/driver-license-renewal/` | **MOVED** → `services/project-management/project-mangement-service/driver-license-renewal/` |
| `apps/app-shell-app/shell_components/{OnboardingMilestoneLink,WorkspaceWelcomeCard}.tsx` orphans | **STILL PRESENT**, `../routes` + `@/app-shell/...` imports intact, mirror copies present |
| unauthenticated Resend sandbox proxy | **STILL PRESENT** and unauthenticated |
| 4 admin routes `mode:"audit", requireCsrfToken:false` | **STILL TRUE** (see line cites below) |
| `proxy.ts` trusts `x-forwarded-host` | **STILL TRUE**, now at `proxy.ts:634` (report said 561-568) |
| `platform-ops/scripts/dev/dev-session.mjs:34` imports `services/chat/chat-gateway/...` | **STILL TRUE**, exact line 34 |
| `apps/app-shell-app/lib/` (claimed absent) | **confirmed absent** — `shell_pages/CacheBustRedirect.tsx` import still dangles |
| `libraries/platform/ui` legacy shim | **still present** |
| boundary baseline | `apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json` — 1363 grandfathered violations, regenerated 2026-07-26 |

**New defect found during triage (not in any checklist row):** the DLR alias is now **dangling**.
`apps/app-shell-app/src/app/next.config.ts:57` resolves
`services/project-management/driver-license-renewal/src` and
`apps/app-shell-app/src/app/tsconfig.json:198` maps to
`../../../../services/project-management/driver-license-renewal/src/index.js` — **neither path
exists**. Only `apps/app-shell-app/tsconfig.json:77-78` was updated to the new
`project-mangement-service/` location. This is a concrete A.

---

## G/APP_SHELL_APP_AND_SERVICE_INDEX_2026_07_22_REPORT_CHECKLIST_2026-07-23.md — 0/9

source report: `.agents/reports/index-reports/knowledge-base/Scrolls/apps/Shellscrolls/indexes/APP_SHELL_APP_AND_SERVICE_INDEX_2026-07-22.report.md` — **EXISTS (963 B)**.
**Accuracy: N/A — this is not a findings report.** It is a 963-byte generated index-audit stub whose
entire content is refresh commands (`bun run index:check:write` / `index:check`) and a
`Kind: cataloged (owner: agents)` line. CLAUDE.md: `index-reports/` is "regenerated by the index
tooling, don't hand-edit". So the report cannot be "still accurate or not" — it is a mirror.
Superseded by `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-app-and-service-improvement-checklist-2026-07-22.md`, now **22/22 done, 0 open** (burn-down row 1).

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×3 — `Re-read … confirm which findings are still true` / `Diff scope against the related` | F | — | This triage did it; related checklist is 22/22 closed. Decision: **RETIRE** |
| Phase 2 — `Assess & close: **Refresh:** bun run index:check:write` | D | — | generator-owned; regenerate, never hand-flip |
| Phase 2 — `Assess & close: **Check:** bun run index:check` | D | — | same |
| Phase 2 — `Assess & close: **Kind:** cataloged (owner: agents)` | D | — | same |
| Phase 3 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute |
| Phase 3 — `Update … report.md so it reflects reality (or mark it retired)` | D | — | index-reports are machine-regenerated; do NOT hand-edit |
| Phase 3 — `Run bun run report:master-chief and confirm this report is no longer ⚪` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 5 · E 1 · F 3** (= 9)

---

## G/APP_SHELL_APP_MULTI_AGENT_REVIEW_2026_06_15_CHECKLIST_2026-07-23.md — 0/58

source report: `.agents/reports/agents-and-models/APP_SHELL_APP_MULTI_AGENT_REVIEW_2026-06-15.md` — **EXISTS (353 KB)**.
**Accuracy: PARTIALLY ACCURATE — the highest-value report in this bucket.** Six of its confirmed
findings verified still-live today (admin CSRF audit mode, `x-forwarded-host` trust,
`dev-session.mjs` apps→services import, `activateOnboarding` raw fetch, `linkHref` unsanitized
scheme, `IdleTracker` copy). Its *paths* have drifted (DLR service moved; `proxy.ts` line 561→634).
Do **not** retire this one — extract the A-rows.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×3 — `Re-read …` / `Diff scope …` / `Decide scope …` | F | — | Decision: **PARTIALLY EXECUTE** — 6 findings live, cited below |
| Ph2 ×6 — `…DriverLicenseRenewalTool.tsx:22 imports buildPaRenewalPlan from @wa-aas/driver-license-` | E | — | apps→services violation is **grandfathered** in `platform-ops/scripts/quality/app-service-boundary-baseline.json` (unapproved=0). Report path stale (service moved). Retire the rows; see the separate dangling-alias A below |
| Ph2 ×3 — `…activateOnboarding.ts:73-94 issues a raw fetch POST to /backend/profile/onboarding/act` | **A** | `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts:72` | verified: raw `fetch("/backend/profile/onboarding/activate")`, no CSRF header, no `withBrowserMutationProtection`. Route it through the shared mutation helper |
| Ph2 ×3 — `…linkHref() (lines 1695-1707) returns the raw href/buttonHref/ctaHref/url/link string` | **A** | `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx:1705` | verified: `linkHref` at :1705; only `sanitizeStyle` (:1486) exists — no URL-scheme allowlist. Add `javascript:`/`data:` rejection + unit test |
| Ph2 ×3 — `…All four admin mutation routes wrap with withBrowserMutationProtection(…, {mode:"audi` | **A** | `src/app/api/admin/feature_flags_route.ts:78-79`, `permissions_route.ts:91-92`, `webhooks_retry_route.ts:51-52`, `workflow_rerun_route.ts:51-52` | verified all four still `mode:"audit"`, `requireCsrfToken:false`. Flip to `enforce` + CSRF, add route tests |
| Ph2 ×3 — `…proxy.ts:561-568 normalizedRequestHostname() reads client-suppliable x-forwarded-host` | **A** | `apps/app-shell-app/src/app/proxy.ts:634` | verified still reads `x-forwarded-host` first. **COLLISION RISK** — `proxy.ts` was edited on this branch by the launchpad checklist; assign to one wave only |
| Ph2 ×3 — `…platform-ops/scripts/dev/dev-session.mjs:34 is exactly import { resolveGatewayEnv } fr` | **A** | `apps/app-shell-app/platform-ops/scripts/dev/dev-session.mjs:34` | verified verbatim; live `apps/**`→`services/**` static ESM import. NOTE: `platform-ops/**` `.mjs` files are **outside the boundary scanner's `app-service-source-reference` scope** (the baseline's only `platform-ops` entry is an unrelated SQL-marker row) — so this is unscanned, not scanned-and-clean. Do not describe it to qa-verifier as a guard regression |
| Ph2 ×1 — `…layout.tsx:3 imports RootClientEffects from "@wa-aas/ui-kit/apps/app-shell-app/src/app/` | E | — | verified true (`layout.tsx:4`) but it is the documented mirror-alias design, not a defect |
| Ph2 ×1 — `Verified every load-bearing claim against the real files:` | E | — | empty narration stub, no claim |
| Ph2 ×1 — `…tsconfig.json:104-105 maps @wa-aas/ui-kit/* to design_system/base/mirrored-components/` | E | — | design decision; owned by APP_SHELL_APP_STRUCTURE_PLAN lane |
| Ph2 ×3 — `…/auth/callback/page.tsx imports and renders OAuthCallbackPage (force-dynamic)…` | E | — | two `OAuthCallbackPage.tsx` copies exist (`shell_pages/` + `src/app/components/auth/`); the `shell_pages/` one is verified-UNWIRED legacy. Fold into the SHELL_UI orphan-cleanup A-row rather than duplicating |
| Ph2 ×3 — `…IdleTracker.tsx line 62 DialogDescription reads "You'll be logged out soon for securit` | **A** | `apps/app-shell-app/platform/workspace-ui/src/IdleTracker.tsx:62,71` | verified both strings present; copy promises an auto-logout the component does not perform |
| Ph3 ×2 — `Assess & close: **Raw findings:** 47 → unique: 47 …` / `**Confirmed by severity:** 🔴 6` | E | — | report metadata |
| Ph4 ×8 — `Assess & close: **Dimension:** …` / `**Severity:** High` / `**Location:** …` / `**Skeptic` | E | — | report detail-block scaffolding for the DLR finding already handled above |
| Ph5 ×8 — `Assess & close: **Location:** src/app/tsconfig.json:75-228` / `**Skeptic vote:** 1/3 rea` | E | — | the report's own **Rejected/Unconfirmed** section — retire by definition |
| Ph6 ×4 — `Assess & close: **Finders:** 8 dimension×area agents …` / `**Run:** workflow app-shell-a` | E | — | methodology prose |
| Ph7 — `Verify the executed changes with the smallest relevant checks` | **A** | — | file has A-rows: `bun run --cwd apps/app-shell-app/src/app check-types` + touched-file tests |
| Ph7 — `Update … APP_SHELL_APP_MULTI_AGENT_REVIEW_2026-06-15.md so it reflects reality` | E | — | doc update after the A-rows land |
| Ph7 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 19 · B 0 · C 0 · D 1 · E 35 · F 3** (= 58)

---

## G/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY_CHECKLIST_2026-07-23.md — 0/9

source report: `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md` — **EXISTS (1.5 KB)**.
**Accuracy: MOSTLY ACCURATE but the doc is an ADR, not a work list.** An ADR records a decision; its
four "Decision" bullets are the decision itself, already implemented. Verified: `shell_components/`
is the authoring root (84 `.tsx`), `libraries/platform/ui` still present as the shim,
`src/sandbox/sandbox_components` still present (33 `.tsx`). One clause is **violated** —
"no `apps/**` coupling in primitives" — by the two orphans (see SHELL_UI below).

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **RETIRE** — ADRs are records, not backlogs |
| Ph2 — `Assess & close: Keep apps/app-shell-app/shell_components/ as the design-system authoring` | E | — | already the state (84 `.tsx` files authored there) |
| Ph2 — `Assess & close: Consume reusable UI through @wa-aas/ui-kit and documented subpaths.` | E | — | already the state; alias map at `src/app/next.config.ts:355-358` |
| Ph2 — `Assess & close: Keep libraries/platform/ui as a legacy compatibility shim, not a new import` | E | — | `libraries/platform/ui` present; shim status unchanged |
| Ph2 — `Assess & close: Keep sandbox-only UI in apps/app-shell-app/src/sandbox/sandbox_components` | E | — | already the state (33 `.tsx`) |
| Ph3 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute |
| Ph3 — `Update … ADR_UI_KIT_BOUNDARY.md so it reflects reality (or mark it retired)` | E | — | mark ADR "Accepted, in force"; do not retire the ADR itself, retire the *checklist* |
| Ph3 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 1 · E 6 · F 2** (= 9)

---

## G/APP_SHELL_APP_STRUCTURE_PLAN_CHECKLIST_2026-07-23.md — 0/49

source report: `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md` — **EXISTS (19 KB)**.
**Accuracy: LARGELY OBSOLETE — the plan already executed.** Phases 3-7 of the checklist are the
report's own **"P2…P7 completion evidence"** sections — i.e. rows that record work *already done*,
re-emitted as open bullets by the generator. That is the purest possible bucket-E case. Verified
present: `apps/app-shell-app/STRUCTURE_OWNERSHIP.md`,
`.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md`. Verified **missing** (so the
evidence links are broken): `apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md`
and every `.agents/Scrolls/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P{2..7}_*.md`.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **RETIRE** (P2-P7 done; residual = Phase 9 items, tracked elsewhere) |
| Ph2 ×2 — `Assess & close: **Source stays authored in-app…** ` / `**Sandbox is in scope.**` | E | — | decisions already locked and implemented |
| Ph3 ×5 — `Assess & close: Checklist: [APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_…]` … `Verification: …` | E | — | **completion evidence**, plus 2 dead links (P2 checklist + SANDBOX_COMPONENT_CLASSIFICATION.md absent) |
| Ph4 ×4 — `Assess & close: Checklist: […P3_SANDBOX_DEAD_COMPONENTS.md]` / `Deleted App Shell sandbo` | E | — | completion evidence; deletions verified already applied |
| Ph5 ×4 — `Assess & close: Checklist: […P4_APP_SHELL_CHECK_TYPES.md]` / `Type resolution fix: …` | E | — | completion evidence. NOTE its "check-types exits 0" claim conflicts with the launchpad checklist's measured **432 pre-existing errors** — real drift, flag on retirement |
| Ph6 ×6 — `Assess & close: Checklist: […P5_FOLDER_OWNERSHIP.md]` / `Ownership map: …STRUCTURE_OWNER` | E | — | completion evidence; `STRUCTURE_OWNERSHIP.md` + `README.md` verified present |
| Ph7 ×8 — `Assess & close: Checklist: […P6_GUARDRAILS_DOCS.md]` / `Guardrail note: …` / `…P7_SANDBO` | E | — | completion evidence; guardrail doc verified present |
| Ph8 ×4 — `Assess & close: **The inversion is deliberate.**` / `**The mirror is a physical COPY…**` | E | — | verified-still-true situational description, no action |
| Ph9 — `Assess & close: **Pin the mirror sync mechanism.** Find what populates …mirrored-component` | E | — | already answered: `design_system/base/mirrored-components/tooling/generate-kit.mjs` |
| Ph9 — `Assess & close: **Snapshot drift now:** bun run --cwd design_system/base/mirrored-component` | D | — | `check:drift` is the owner script; regenerate, never hand-flip |
| Ph9 — `Assess & close: **Inventory the real import graph** …` | E | — | superseded by `platform-ops/scripts/quality/app-service-boundary-baseline.json` (1363 entries, 2026-07-26) |
| Ph9 — `Assess & close: Ensure the app declares @wa-aas/ui-kit: workspace:* and that the package r` | E (other owner) | — | design_system + root workspace globs; not app-shell-app-only |
| Ph9 — `Assess & close: **Remove the next.config.ts bypass alias** (@wa-aas/ui-kit → shell_componen` | C | `apps/app-shell-app/src/app/next.config.ts:355-358` | verified live at :355-358, but this decides `@wa-aas/ui-kit` resolution for the whole app — no app-local check closes it, and proving it needs a full build (Long tier, barred here). Needs a build budget + owner sign-off |
| Ph9 — `Assess & close: **Retire @wa-aas/ui** (libraries/platform/ui): repoint any importer …` | E (other owner) | — | `libraries/**`, outside this bucket's A scope |
| Ph9 — `Assess & close: Build app-shell-app standalone; fix resolution fallout …` | C | — | requires a full app build (Long tier) |
| Ph9 — `Assess & close: Diff shell_components/* exports against anything re-implemented elsewhere …` | E | — | analysis, superseded by the boundary baseline |
| Ph10 ×3 — `Assess & close: **Tier:** Heavy / Long overall …` / `**Top risk:** …` / `**Sequencing:**` | E | — | effort/risk prose |
| Ph11 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing executed if retired |
| Ph11 — `Update … APP_SHELL_APP_STRUCTURE_PLAN.md so it reflects reality (or mark it retired)` | E | — | retire + fix the 2 dead evidence links |
| Ph11 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 2 · D 2 · E 43 · F 2** (= 49)

---

## G/APP_SHELL_CLEANUP_STRATEGY_CHECKLIST_2026-07-23.md — 0/15

source report: `.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md` — **EXISTS (8 KB)**.
**Accuracy: OBSOLETE ON ITS FACE.** The report's central path claim — "The real home of platform/dev
scripts is `apps/app-shell-next/platform-ops/scripts/`" — names a directory that **no longer
exists**; the live path is `apps/app-shell-app/platform-ops/scripts/`. Its "Accidental & harmful
(DO clean up): `apps/customer-success/{services,libraries,scripts}`" targets are **all three gone**.
Its SAFE-track branch `cleanup/app-shell-structure` is not the current branch. Highest-confidence
retire in this bucket.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **RETIRE** — the report's own path premises are dead |
| Ph2 — `Assess & close: **Workspace members are apps/*/src/app** (and a few explicit extras)…` | E | — | still structurally true but no action |
| Ph2 — `Assess & close: **The real home of platform/dev scripts is apps/app-shell-next/platform-op` | E | — | **path does not exist**; stale rename |
| Ph2 — `Assess & close: **Deliberate & documented (do NOT "clean up"):** root config symlinks into` | E | — | still true, no action (CLAUDE.md documents the `launch/` symlinks) |
| Ph2 — `Assess & close: **Accidental & harmful (DO clean up):** apps/customer-success/{services,li` | E | — | **already cleaned** — none of the three exist |
| Ph3 ×6 — `Assess & close: **Now:** Safe track S1–S6 …` / `**Next PR:** ST1 Option A …` / `**Then,` | E | — | sequencing prose for a branch/plan that no longer applies; the ST-track items also target `apps/**` outside app-shell-app |
| Ph4 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute |
| Ph4 — `Update … APP_SHELL_CLEANUP_STRATEGY.md so it reflects reality (or mark it retired)` | E | — | mark retired; note the `app-shell-next` → `app-shell-app` rename |
| Ph4 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 1 · E 12 · F 2** (= 15)

---

## G/APP_SHELL_COLOR_TOKEN_CLEANUP_CHECKLIST_CHECKLIST_2026-07-23.md — 0/31

source report: `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md` — **EXISTS (3 KB)**.
**Accuracy: BASELINE NUMBERS INVALID; ONE TARGET STILL REAL.** The stated baseline "16,410 color
findings across 593 files" was dominated by `apps/app-shell-app/sandbox-apps/**`, a directory that
**no longer exists** — so every sandbox-classification row (Phase 4 ×3) is moot and the counts must
be regenerated, not reasoned about. The one durable target survives:
`apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` exists and still carries
**349 raw color literals** and **32 `--palette-*` references** (measured this pass).

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **PARTIALLY EXECUTE** — keep `semantic-theme.css`, retire the sandbox + baseline rows |
| Ph2 — `Decide sandbox ownership before bulk edits.` | E | — | moot: `sandbox-apps/` deleted |
| Ph2 — `Clean semantic-theme.css.` | **A** | `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` | verified 349 raw literals + 32 `--palette-*`. The single real unit of work in this file |
| Ph2 — `Replace direct Tailwind color utilities in app-shell production surfaces.` | **A** | `apps/app-shell-app/**` (scope must be re-derived post-sandbox-deletion) | still real but unscoped until the audit is re-run — sequence after the D row below |
| Ph2 — `Replace theme fallback literals.` | **A** | `apps/app-shell-app/platform/app-shell/src/style/**` | subset of the `semantic-theme.css` work |
| Ph2 — `Replace arbitrary color utilities.` | **A** | `apps/app-shell-app/**` | 42 claimed; re-derive count first |
| Ph2 — `Refresh app-shell counts.` | D | — | audit script output; regenerate, never hand-flip |
| Ph2 — `App-shell production color debt is zero or documented separately from sandbox/generated deb` | E | — | acceptance criterion, not a step; sandbox half is moot |
| Ph2 — `semantic-theme.css has zero raw color literals and zero direct --palette-* feature usage.` | E | — | acceptance criterion for the A-row above |
| Ph2 — `App-shell top debt files no longer dominate the repo-wide top color debt table.` | D | — | verified by regenerating the audit table |
| Ph2 — `No new direct Tailwind palette utilities are introduced in app-shell production code.` | E | — | ongoing guardrail, not a closeable step |
| Ph3 ×8 — `Assess & close: App-shell color debt: 16,410 color findings across 593 files.` / `tailwind` | E | — | **all eight are stale metrics** invalidated by the `sandbox-apps/` deletion |
| Ph4 ×3 — `Assess & close: Classify apps/app-shell-app/sandbox-apps/** as production, generated demo,` / `If sandbox debt is not production-blocking…` / `If sandbox debt is production-blocking…` | E | — | **moot — dir deleted** |
| Ph4 ×5 — `Assess & close: Replace raw color literals with semantic tokens.` / `Replace direct --pale` / `Keep palette references only in palette/token-source files.` / `Rerun the audit …` / `Prefer semantic utility classes …` | E | — | verbatim duplicates of the Phase-2 carry-over rows above; close via those, do not double-track |
| Ph5 — `Verify the executed changes with the smallest relevant checks` | **A** | — | file has A-rows |
| Ph5 — `Update … app-shell-color-token-cleanup-checklist.md so it reflects reality` | E | — | rewrite the baseline section post-audit |
| Ph5 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 5 · B 0 · C 0 · D 3 · E 21 · F 2** (= 31)

---

## G/APP_SHELL_COMPONENTS_CHECKLIST_2026-07-23.md — 0/16

source report: `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md` — **EXISTS (18 KB)**.
**Accuracy: STALE COUNTS, AND IT IS A MIRROR OF THREE OTHER CHECKLISTS.** The report claims "171
component files"; the live `shell_components/` tree has **84 `.tsx`**. Verified present:
`apps/app-shell-app/shell_components/FullLibrary.tsx`, `libraries/platform/ui/COMPONENT_COVERAGE.md`.
Its own front matter names three near-duplicate lanes, two of them at **169/173 (98%)** — so this
copy is the least-current of four. Retire in favour of
`.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-components.md`.
`shell.final.md` burn-down row "reconcile Shellscrolls checklists with generated design-system
mirrors before flipping duplicated component rows" applies directly.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×3 — `Re-read …` / `Diff scope against the related checklists above` / `Decide scope …` | F | — | Decision: **RETIRE as duplicate**; canonical lane is the Shellscrolls copy at 169/173 |
| Ph2 — `Confirm each checked source file still belongs in this app-owned component surface.` | D | — | component inventory is generated by the DS mirror tooling |
| Ph2 — `Mark components that should migrate to @wa-aas/ui or another shared package.` | E (other owner) | — | design_system / libraries decision |
| Ph2 — `Add or link Storybook/API/a11y coverage for reusable components.` | E | — | tracked at 169/173 in the canonical lane; do not re-open here |
| Ph2 — `Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.` | E | — | duplicate: owned by the canonical Shellscrolls lane at 169/173. A whole-surface a11y sweep across 84 components is not one provable row |
| Ph3 — `Assess & close: App: App Shell` | E | — | metadata |
| Ph3 — `Assess & close: Component files: 171` | E | — | **stale**: measured 84 `.tsx` today |
| Ph3 — `Assess & close: UI primitive files: 0` | E | — | metadata |
| Ph3 — `Assess & close: Source roots: 2` | E | — | metadata |
| Ph4 — `Assess & close: The public shared UI package also has enforced coverage in libraries/platfo` | E | — | verified file exists; statement of fact |
| Ph4 — `Assess & close: The app-shell component-library screen now exposes a live checklist in apps` | E | — | verified `shell_components/FullLibrary.tsx` exists |
| Ph5 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute if retired |
| Ph5 — `Update … app-shell-components.md so it reflects reality (or mark it retired)` | D | — | it is a generated component inventory — regenerate, don't hand-edit |
| Ph5 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 3 · E 10 · F 3** (= 16)

---

## G/APP_SHELL_CORE_CHECKLIST_2026-07-23.md — 0/24

source report: `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-core.md` — **EXISTS (14 KB)**.
**Accuracy: ACCURATE — but it is a *review*, not a work list.** Its Business-Logic-Map rows (Ph3) are
descriptions of how the surface works; nothing to close. Two Gaps rows are actionable and both are
**already covered by the MULTI_AGENT_REVIEW A-rows** — do not double-assign. Verified the CSRF gap
independently (4 routes still `mode:"audit"`).

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **RETIRE** — descriptive review; the one live gap is owned by MULTI_AGENT_REVIEW |
| Ph2 ×3 — `Assess & close: **No server actions** — rg "'use server'" over src returned zero hits.` / `**No zod/yup/valibot validation in the core surface**` / `**No src/features directory**` | E | — | negative-space observations; nothing to close |
| Ph3 ×8 — `Assess & close: **Auth**: login (+ optional 2FA / Turnstile) …` / `**Checkout**: provider` / `**Admin operator console**` / `**Chat-plugin tool gateway**` / `**App route-state proxy**` / `**Session resolution** (micronautSession.ts)` / `**Authorization gating** (workspaceAccess.ts)` / `**CSRF / origin protection**` | E | — | the report's Business Logic Map — pure description, zero actions |
| Ph4 ×4 — `Assess & close: **Admin authorization is correctly enforced.**` / `**Chat-plugin tool rout` / `**Login keeps Origin enforcement …**` / `Checkout provider routes … Sound.` | E | — | **positive** findings ("no gap found") — nothing to close by construction |
| Ph5 — `Assess & close: **Inconsistent CSRF posture** across the admin surface (audit/none) vs the ` | E → dup of A | `src/app/api/admin/{feature_flags,permissions,webhooks_retry,workflow_rerun}_route.ts` | verified still true; **owned by MULTI_AGENT_REVIEW A-row** — retire here to keep waves disjoint |
| Ph5 — `Assess & close: **Input validation is hand-rolled**, no schema library.` | E | — | acknowledged design posture; backend is validation authority |
| Ph5 — `Assess & close: **Backend coupling**: nearly every meaningful behavior depends on /backend/` | E | — | scope statement |
| Ph5 — `Assess & close: Could not confirm whether the app-route-state subapp proxy (L3) is fully de` | **A** | `apps/app-shell-app/src/app/api/app-route-state/route.ts`, `apps/app-shell-app/src/app/proxy.ts` | the one genuinely open question in the file: prove the dev-host reverse proxy is env-gated in production builds, add a test. **`proxy.ts` COLLISION** — same file as the MULTI_AGENT `x-forwarded-host` row |
| Ph6 — `Verify the executed changes with the smallest relevant checks` | **A** | — | file has one A-row |
| Ph6 — `Update … app-shell-core.md so it reflects reality (or mark it retired)` | E | — | doc |
| Ph6 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 2 · B 0 · C 0 · D 1 · E 19 · F 2** (= 24)

---

## G/APP_SHELL_DRIFT_REPORT_CHECKLIST_2026-07-23.md — 0/47

source report: `.agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md` — **EXISTS (20 KB)**.
**Accuracy: COMPREHENSIVELY OBSOLETE — the strongest retire in this bucket.** Every concrete cited
artifact was checked and is gone or renamed:

- `apps/crm-tool/` → **gone** (now `apps/crm-app`); the "duplicate root package.json pinning TS ^5"
  and "`module-catalog` double entry" claims are both false — `launch/module-catalog.yml:68` has
  exactly **one** `crm-tool` entry, pointing at `apps/crm-app`.
- `apps/project-management/package-lock.json` → **gone**; the misspelled
  `project_mangement_components/` folder → **gone**.
- `apps/tech/schema_finance` and `apps/finance-app/schema_finance` → **neither exists**.
- `apps/game/`, `apps/sandbox/` → **gone** (now `apps/game-app`; no `sandbox` app).
- `apps/app-shell-next` identity-mismatch row → the app itself no longer exists under that name.

Additionally **~40 of the 47 rows target apps outside this bucket's A scope** (`apps/crm-*`,
`apps/project-management*`, `apps/finance-app`, `apps/sandbox`, `services/chat/*`,
`launch/module-catalog.yml`) — per rule 7 they cannot be A here regardless.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **RETIRE WHOLESALE** — every cited artifact verified gone/renamed |
| Ph2 ×2 — `Assess & close: **Severity** — magnitude of the divergence only …` / `**Intent** — drift` | E | — | reading-key prose |
| Ph3 ×5 — `Assess & close: **finance-app is missing its schema_finance/ pack …**` / `**project-manag` / `**crm-tool has a duplicate root package.json …**` / `**sandbox runs a completely different` / `**legal, customer-success, product run on seed data …**` | E | — | 4 of 5 verified false today; the 5th (seed-data apps) is other-owner |
| Ph4 ×8 — `Assess & close: **Canonical shape** derived from … legal-app and product-app` / `No root pa` / `A schema_<name>/ folder …` / `A <name>_components/ + <name>_pages/ pair.` / `next.config.ts, tsconfig.json, next-env.d.ts.` / `Versions: Next 16.2.4 …` / `**Biome** lint; build via …` / `Full ~14-script set …` | E | — | methodology definitions; version pins already drifted |
| Ph5 ×7 — `Assess & close: All four frontends fetch via the shared client fetchBackendData …` / `**The` / `**Un-built gateway controllers for legal, customer-success, product**` / `**creative/* has p` / `**project-management/projects-backend is a README stub**` / `**Generator input not located:**` / `**README-only stubs:** chat/integration-health, crm/review-queue` | E (other owner) | `services/{chat,crm,creative,project-management}/**` | real but **not App Shell** — hand to the owning-service waves, never to an app-shell-app builder |
| Ph6 ×4 — `Assess & close: **app-shell-next identity mismatch:** registered as admin …` / `**Ordering m` / `**crm-tool is double-listed** in module-catalog.yml` / `**apps/game/ and apps/scripts/ are misfiled under apps/**` | E | — | `app-shell-next` gone; crm-tool double-listing **verified false** (1 entry); `apps/game` gone. Only `apps/scripts` still exists — cosmetic, other owner |
| Ph7 ×8 — `Assess & close: finance-app missing schema_finance + the stray copy in apps/tech/schema_fi` / `project-management npm lockfile …` / `crm-tool duplicate root package.json …` / `customer-success component/pages hyphen-vs-underscore …` / `customer-success committed services/libraries/scripts symlinks …` / `**legal, customer-success, product gateway controllers un-built**` / `sandbox Vite/ESLint toolchain …` / `tech Electron desktop toolchain …` | E | — | intent-triage table; 7 of 8 verified already-resolved (incl. the customer-success symlinks) |
| Ph8 ×8 — `Assess & close: apps/crm-tool/package.json:75 — "typescript": "^5"` / `apps/crm-tool/src/a` / `apps/project-management/package.json — stub` / `apps/project-management/package-lock.json` / `…:19-20 lint refs app/project_mangement_components` / `apps/project-management/src/app/project_mangement_components/` / `apps/sandbox/src/app/package.json — vite 8.0.10 …` / `apps/finance-app/ — no schema_finance/` | E | — | appendix of file:line cites — **every single path verified non-existent today** |
| Ph9 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute |
| Ph9 — `Update … APP_SHELL_DRIFT_REPORT.md so it reflects reality (or mark it retired)` | E | — | mark retired; note the repo-wide `*-app` rename that invalidated it |
| Ph9 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 1 · E 44 · F 2** (= 47)

---

## G/APP_SHELL_NEXT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md — 0/13

source report: `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md` — **EXISTS (5 KB)**.
**Accuracy: UNIMPLEMENTED FORWARD-LOOKING SPEC, filed under the wrong lane.** It is a *strategy*
(rules for a tooltip system), not findings — nothing in it can be "still true or not". It is
categorised `lane: Chatscrolls` / `category: app-chat` and physically lives under a
`services/chat/chat-gateway/chat_docs/` moved-docs path, while its subject is the App Shell
onboarding surface. Its title still says `app-shell-next` (**dead name**). Its dedupe list points
at `.agents/Scrolls/archive/checklists/.../app-shell-next.md` at **1/2702** — an archived lane.
The named events (`shell.onboarding.step_viewed`, `step_advanced`, `deferred`) are real App Shell
event names, so the spec is implementable — but as a *new feature*, not a burn-down row.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×3 — `Re-read …` / `Diff scope against the related checklists above` / `Decide scope …` | F | — | Decision: **RETIRE from the burn-down**; re-file the spec as a net-new feature request if wanted |
| Ph2 ×4 — `Assess & close: Trigger one primary tooltip per session, with a maximum of three secondary` / `Do not show purchase-oriented tips after a successful checkout …` / `Suppress tips while auth, checkout, or profile save requests are pending.` / `Every tooltip event should include tooltip_id, tooltip_day, route_section, funnel_name …` | E | — | forward-looking product rules for a system that does not exist; no tooltip engine in `apps/app-shell-app/**` |
| Ph3 ×3 — `Assess & close: If the user has not completed onboarding by day 7, prioritize shell.onboard` / `If the user completed purchase but has no app activity within 48 hours …` / `If the user has active app usage but no team invite by day 14 …` | E | — | same; retention rules for an unbuilt engine |
| Ph4 — `Verify the executed changes with the smallest relevant checks` | E | — | nothing to execute |
| Ph4 — `Update … app-shell-next-30-day-tooltip-onboarding-strategy.md so it reflects reality` | E | — | mark retired; fix the `app-shell-next` name |
| Ph4 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 0 · B 0 · C 0 · D 1 · E 9 · F 3** (= 13)

---

## G/APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md — 0/14

source report: `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-platform.md` — **EXISTS (17 KB)**.
**Accuracy: ACCURATE — and it carries two of the best A-rows in the bucket.** Verified still true:
`apps/app-shell-app/platform/control-plane-services/src/workflows.ts:32` still contains
`lastError: "Waiting on live backend integration."` while reporting through production-grade
`ControlPlaneServiceSummary` contracts; `apps/app-shell-app/platform/workspace-ui/src/lib/airtable.ts`
still exists and `KpiDashboard.tsx:23` still calls `Math.random()` to fabricate `tasksToday`.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **PARTIALLY EXECUTE** — H1 and H4 are live |
| Ph2 ×3 — `Assess & close: platform/realtime client, checkout-core …, static-server/lib/api.ts CSRF …` / `platform-ops/scripts: enrichment "not implemented" providers … No production-secret leakage` / `contracts/<domain>/* outside contracts/platform are type/interface declarations` | E | — | "No issues" findings — nothing to close |
| Ph3 — `Assess & close: **Cross-boundary (excluded but load-bearing):** resolveProtectedAppRoute … ` | **A** | `apps/app-shell-app/src/app/proxy.ts`, `apps/app-shell-app/platform/app-shell/src/offline/routePolicy.ts` | two explicit asks: (a) inbound `x-wa-aas-*` header stripping, (b) prove `localDevelopmentAllowed`/`degradedAccessAllowed` cannot be true in production. **`proxy.ts` COLLISION** with MULTI_AGENT + CORE |
| Ph3 — `Assess & close: **Mock-vs-real ambiguity is the dominant theme.** The control plane (H1/H2) ` | E → see H1/H4 | — | thematic summary of the two A-rows below |
| Ph3 — `Assess & close: **Dependency on external catalog:** the event bus's safety rests entirely on` | E (other owner) | `libraries/**/content-tracking/event-catalog` | out of app-shell-app scope |
| Ph4 — `Assess & close: **H1 (High)** — platform/control-plane-services/src/{identity,organizations` | **A** | `apps/app-shell-app/platform/control-plane-services/src/{identity,organizations,webhooks,workflows}.ts` | verified `workflows.ts:32` "Waiting on live backend integration"; make mock-backed summaries self-declare (status ≠ `healthy`) or gate to labs mode |
| Ph4 — `Assess & close: **H3 (High)** — identity.ts:30-37 trusts x-wa-aas-* headers with a permissiv` | **A** | `apps/app-shell-app/platform/control-plane-services/src/identity.ts:30-37` | security row; the header-stripping half pairs with the proxy A-row above — assign together |
| Ph4 — `Assess & close: **H4 (High)** — platform/workspace-ui/src/lib/airtable.ts:4-261 (+ users.ts,` | **A** | `apps/app-shell-app/platform/workspace-ui/src/lib/airtable.ts`, `.../src/lib/users.ts`, `.../src/KpiDashboard.tsx:23` | verified: file present, `Math.random()` at `KpiDashboard.tsx:23` fabricating `tasksToday`. Add in-UI mock signposting |
| Ph5 — `Verify the executed changes with the smallest relevant checks` | **A** | — | file has A-rows |
| Ph5 — `Update … app-shell-platform.md so it reflects reality (or mark it retired)` | E | — | doc |
| Ph5 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 5 · B 0 · C 0 · D 1 · E 6 · F 2** (= 14)

---

## G/APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md — 0/11

source report: `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-sandbox-apps.md` — **EXISTS (9 KB)**.
**Accuracy: HALF OBSOLETE, HALF STILL THE MOST URGENT ROW IN THE BUCKET.**
Obsolete half: `apps/app-shell-app/sandbox-apps/` (~1,273 prototype files) **no longer exists** — the
report's Scope row and its INFO "archival candidate" row are both moot.
Live half: `apps/app-shell-app/src/app/sandbox/` **does** still exist and the HIGH finding is
**verified still true today** — `sandbox/api/resend/[...path]/route.ts` proxies to
`https://api.resend.com` with `Authorization: Bearer ${process.env.RESEND_API_KEY}` and has **no
auth gate, no session check, no path allowlist**; meanwhile `route.test.ts:3` imports
`createResendProxyHandler` from `./route` — a symbol the route no longer exports, and `:32` still
asserts "allowlists the Resend resources and methods the sandbox may call". The test is broken and
is masking the regression.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×3 — `Re-read …` / `Diff scope against the related checklists above` / `Decide scope …` | F | — | Decision: **PARTIALLY EXECUTE** — the Resend row only; the rest is moot. Related backend-hydration shards 05/06/07/14/16 track different ground |
| Ph2 — `Assess & close: **apps/app-shell-app/sandbox-apps/** (~1,273 files) — 20 standalone prototy` | E | — | **dir deleted** — moot |
| Ph2 — `Assess & close: **apps/app-shell-app/src/app/sandbox/** — the served catch-all SPA route plu` | E | — | still true; scope statement, no action |
| Ph3 — `Assess & close: **HIGH** — resend/[...path]/route.ts:20-63: unauthenticated Resend proxy le` | **A** | `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts`, `.../route.test.ts` | **verified live.** Restore `createResendProxyHandler` with admin gate + method/path allowlist; repair the broken test that currently imports a non-existent export. **Top handoff row in this group** |
| Ph3 — `Assess & close: **LOW** — user-preferences/[[...path]]/route.ts:71-79: mock PUT/PATCH echoes` | **A** | `apps/app-shell-app/src/app/sandbox/api/user-preferences/[[...path]]/route.ts` | low severity; validate/reject unknown body keys so it can't be promoted verbatim |
| Ph3 — `Assess & close: **INFO** — sandbox-apps/ is ~1,273 files of unreferenced prototypes …; dead ` | E | — | **already done** — dir deleted |
| Ph4 — `Verify the executed changes with the smallest relevant checks` | **A** | — | `bun test` on the two sandbox route tests |
| Ph4 — `Update … app-shell-sandbox-apps.md so it reflects reality (or mark it retired)` | E | — | strike the `sandbox-apps/` sections |
| Ph4 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 3 · B 0 · C 0 · D 1 · E 4 · F 3** (= 11)

---

## G/APP_SHELL_SHELL_UI_CHECKLIST_2026-07-23.md — 0/33

source report: `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-shell-ui.md` — **EXISTS (16 KB)**.
**Accuracy: ACCURATE — F1 verified still true in full.** All four legs of the F1 chain re-verified
this pass: both orphans present in `shell_components/`; `WorkspaceWelcomeCard.tsx:4` still
`import { getShellAppById } from "../routes"`; `OnboardingMilestoneLink.tsx:4-8` still imports
`@/app-shell/operating-mode/shared`, `@/app-shell/routes`, `@/app-shell/onboarding/essentials`,
`@/app/observability/platform-events`, `@/app/components/SubAppTransitionLink`; both files still
copied into `design_system/base/mirrored-components/apps/app-shell-app/shell_components/`; the
canonical `apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx` exists.
Also verified: all four cache-bust artifacts present in `shell_pages/`; `apps/app-shell-app/lib/`
does **not** exist so `CacheBustRedirect.tsx:5`'s `"../../lib/route-loader"` still dangles;
`desktop/_shared/main.cjs` + `desktop/electron-builder.json` present.

Per the advisor's constraint: F1's "needs a build run" severity question is **not** a B row — the
fix (delete the orphans) is concrete A, the mirror refresh is D, and the severity resolves in doing.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| Phase 1 ×2 — `Re-read …` / `Decide scope …` | F | — | Decision: **PARTIALLY EXECUTE** — F1 + F4/F5 live |
| Ph2 ×5 — `Assess & close: **mobile-app/ (Expo) — FULL read.** …` / `**shell_components/ — logic file` / `**shell_pages/ — SAMPLED + provenance established.**` / `**content/ — SAMPLED, not exhaustive.**` / `**desktop/ — FULL read** …` | E | — | review-coverage statements — describe what the reviewer read, not work |
| Ph3 ×8 — `Assess & close: **Auth (PKCE).** lib/auth.ts runs an OAuth/PKCE flow …` / `**Registry fetch + connection state.**` / `**Gating → cards.**` / `**Launch.**` / `launchpad-brand.tsx#resolveLaunchpadHref` / `AccountSwitcher.tsx — purely presentational` / `OnboardingMilestoneLink.tsx, WorkspaceWelcomeCard.tsx — orphaned duplicates` / `AppRouteStatusNotice.tsx — one-line re-export` | E | — | Business Logic Map — description only. (The orphan row here is the same defect as Ph4/Ph6 F1; tracked once, as A, below) |
| Ph4 — `Assess & close: **Behavioral drift (verified):** the shell_components copy of OnboardingMile` | **A** | `apps/app-shell-app/shell_components/OnboardingMilestoneLink.tsx` (delete), canonical `apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx` | verified: stale copy lacks `first_action.completed` / `reportShellFirstActionCompleted` / `activateOnboarding` |
| Ph4 — `Assess & close: **Boundary violation (verified):** these two files import app-internal paths` | **A** | `apps/app-shell-app/shell_components/WorkspaceWelcomeCard.tsx:4`, `.../OnboardingMilestoneLink.tsx:4-8` | verified verbatim: `../routes` + five `@/…` imports inside the DS primitive source |
| Ph4 — `Assess & close: **Mirror propagation (verified):** tooling/generate-kit.mjs walks all files ` | D | `design_system/base/mirrored-components/**` | mirror is generator output — regenerate via `generate-kit.mjs` after the deletes; never hand-flip |
| Ph4 — `Assess & close: **Severity hinges on (not verified, needs a build run):** whether the @wa-aa` | E | — | severity question, resolves in the doing of the A-rows; explicitly **not B** (needs a build, which this wave cannot run) |
| Ph4 — `Assess & close: **Impact:** divergent onboarding logic in two places …; **Recommendation:** ` | E | — | restatement of the A-rows |
| Ph4 — `Assess & close: Four overlapping "cache-bust / view-options" artifacts: ViewOptionsPage.tsx ` | **A** | `apps/app-shell-app/shell_pages/{ViewOptionsPage,ViewOptionsPageNew,ViewOptionsRedirect,CacheBustRedirect}.tsx` | all four verified present; collapse to one. Note `ViewOptionsPage.tsx:5-11` self-labels "DO NOT MODIFY" — needs an owner nod |
| Ph4 — `Assess & close: shell_pages/CacheBustRedirect.tsx:5 imports "../../lib/route-loader" → reso` | **A** | `apps/app-shell-app/shell_pages/CacheBustRedirect.tsx:5` | verified `apps/app-shell-app/lib/` does not exist — dangling import + unused `useNavigate` |
| Ph4 — `Assess & close: ViewOptionsPage.tsx:102 says "Redirecting … in 3 seconds" but the redirect (` | **A** | `apps/app-shell-app/shell_pages/ViewOptionsPage.tsx:27,102` | copy/behavior mismatch; one-line fix, folds into the collapse row above |
| Ph5 ×4 — `Assess & close: **F1 final severity is unverified** — resolving it needs a … build` / `**content/ is sampled, not exhaustive**` / `**shell_pages/ not read page-by-page**` / `**mobile-app token expiry UX:** …` | E | — | coverage caveats + one accepted limitation |
| Ph6 — `Assess & close: **F1 (MEDIUM, suspected HIGH):** shell_components/{OnboardingMilestoneLink,W` | E → dup of A | — | duplicate of the Ph4 F1 A-rows; close via those |
| Ph6 — `Assess & close: **F4/F5 (LOW):** desktop/ template leftovers — _shared/main.cjs has a broken` | **A** | `apps/app-shell-app/desktop/_shared/main.cjs`, `apps/app-shell-app/desktop/electron-builder.json` | both verified present; fix the `./_shared/_shared/…` require, correct the "WA-AAS Tech" branding |
| Ph6 — `Assess & close: **F2 (LOW):** mobile mobileActions (incl. admin → /workspace/admin) render ` | **A** | `apps/app-shell-app/mobile-app/src/App.tsx`, `.../lib/workspaceCards.ts` | apply registry gating to `mobileActions` for consistency |
| Ph7 — `Verify the executed changes with the smallest relevant checks` | **A** | — | file has A-rows |
| Ph7 — `Update … app-shell-shell-ui.md so it reflects reality (or mark it retired)` | E | — | doc |
| Ph7 — `Run bun run report:master-chief …` | D | — | owner script |

Counts: **A 8 · B 0 · C 0 · D 2 · E 21 · F 2** (= 33)

---

## G/app-shell-launchpad-observability-admin-logs-2026-07-21.md — 4 open

source report: `.agents/reports/app-chat/…` — **N/A, hand-written checklist, not generator-emitted.**
This is the healthiest file in the bucket: all Fixes / Admin-logs-console / Verify / Round-2 rows are
`[x]` with per-row empirical evidence. Only 4 rows remain and **none of them is code**.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| `Redeploy app-shell (bun run frontend:rebuild-restart app-shell) to pick up the proxy fix — li` | C | — | the row itself says "live deploy, human decision" |
| `Longer-term durable lane: the monitoring compose profile (Alloy→Loki→Grafana) already ships c` | C | — | "consider enabling it" — an ops decision, not a code task |
| `Recheck verifier Unknown for line 51: ~~Decide whether wa-aas-front-end should be running~~ —` | D | — | inside `<!-- checklist-refresh:verification-follow-up -->`; written by `bun run checklists:refresh`. The underlying row is a struck-through CORRECTION with no static path, so the verifier can't score it — regenerate, don't hand-flip |
| `Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline ` | D | — | same generator block; wants a `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-*` reference in the header |

Counts: **A 0 · B 0 · C 2 · D 2 · E 0 · F 0** (= 4)

---

## G/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md — 113 open

source report: `.agents/reports/app-chat/CHAT_APP_SHELL_INTENT_AND_TOOL_ROUTING_REPORT_2026-07-16.md` (companion, hand-written checklist — **not** generator-emitted from a report).
**Accuracy: the checklist itself is current and honest** — its header states Phases 0-8 are
implemented and source/test-verified (73/131), with live wiring deferred to Phase 11. **But 58 of
its 113 open rows — over half the file — sit inside the
`<!-- checklist-refresh:verification-follow-up:start/end -->` block**, i.e. they are machine-written
"Recheck verifier Unknown/Missing for line N" rows. Those are pure bucket D: flipping them by hand
is overwritten by the next `bun run checklists:refresh`. The way to close them is to add static
path / code-token evidence to the *referenced source rows* and re-run the refresh.

| row (first 90 chars) | bucket | target files | note |
| --- | --- | --- | --- |
| §3 — `Fan out discovery to registered search/capability providers in parallel. <!-- PARTIAL: paral` | A | `services/App-Shell/app-shell/src/main/kotlin/**` (shell resolver) | ports done; live fan-out wiring remains. Backend compile is Long-tier — budget it |
| §4 — `Persist command request, actor, owner, permission decision, execution target, status, and re` | A | `services/App-Shell/app-shell/src/main/kotlin/**` | in-memory store tested; needs durable persistence |
| §6 ×5 — `Make Chat submit structured ShellIntent requests …` / `Show the owning app, action, affected entity …` / `Show ambiguity choices …` / `Stream or poll command progress …` / `Render final results, artifacts, errors …` | E (other owner) | `apps/chat-app/**`, `services/chat/**` | Chat-owned UI; **not** App Shell — keep out of this bucket's file assignment |
| §8 — `Retire legacy direct routes only after compatibility traffic reaches zero. <!-- NOT DONE by ` | C | — | gated on live telemetry showing zero callers |
| §9 ×7 — `Repeat authorization in the owning backend even after shell approval.` / `Treat all model-selected tool arguments as untrusted input.` / `Add schema validation, size limits, route allowlists, and output redaction.` / `Default write/network commands to dry-run …` / `Separate read-only offline behavior from online mutations.` / `Audit denied, ambiguous, confirmed, canceled, executed, retried, failed commands.` / `Add tests for cross-workspace entity IDs, privilege changes …` | A | `services/App-Shell/app-shell/src/main/kotlin/**` + `src/test/kotlin/**` | security hardening on the shell dispatcher; all code-closeable with backend unit tests |
| §10 ×6 — `Carry one correlation ID through Chat, shell resolver, dispatcher …` / `Emit structured metrics for resolve latency …` / `Add an operator view for command registrations …` / `Add a user-facing activity view …` / `Add feature flags for resolver, dispatcher …` / `Document rollback behavior …` | A | `services/App-Shell/app-shell/src/main/kotlin/**`, `apps/app-shell-app/src/app/workspace/admin/**` | operator view is a natural peer of the just-landed `workspace/admin/logs` console |
| §11 Source and contract proof ×6 — `Shared contract tests pass.` / `Registry generation/validation tests pass.` / `App Shell typecheck/build gates pass …` / `Chat typecheck/build gates pass …` / `Backend unit/integration tests pass …` / `Boundary checks confirm no frontend imports from services/**` | A | — | check-runs, closeable with app-local checks. **NOTE:** the last one currently **fails** — `platform-ops/scripts/dev/dev-session.mjs:34` is a live `apps/**`→`services/**` import |
| §11 Route-state proof ×5 — `Chat → CRM contact opens the correct contact …` / `CRM → Chat opens the correct conversation …` / `Chat → Projects task opens the exact task.` / `Refresh and browser back/forward preserve …` / `Invalid, stale, and unauthorized entity routes fail closed.` | B | — | containers `wa-aas-app-shell` + `wa-aas-backend` are up — browser-provable now |
| §11 Authenticated backend proof ×4 — `Authenticated intent resolution returns only permitted apps …` / `Permission removal between resolution and execution is denied.` / `User-scoped runs cannot access platform-admin service-run endpoints.` / `Cross-workspace entity and artifact references are denied.` | B | — | authenticated API evidence against the local backend |
| §11 Browser and UX proof ×5 — `Chat displays resolver ambiguity …` / `Mutations show a confirmation/review state.` / `Long-running work shows progress …` / `Results appear in Chat and link to the owning app.` / `Keyboard and screen-reader flows work …` | B | — | browser evidence; a11y row needs keyboard + SR walkthrough |
| §11 Mutation and result proof ×4 — `One review-gated CRM or Projects mutation completes exactly once.` / `Duplicate submission does not duplicate the mutation.` / `Failure produces a durable, inspectable result …` / `Artifact-producing commands create a tenant-scoped artifact …` | B | — | mutation evidence against the live backend |
| §11 Live/public proof ×4 — `Exact deployed shell and Chat routes are identified.` / `Authenticated live execution is proven on the deployed origin.` / `Public/custom-hostname routes are verified not to expose protected intent context.` / `Legacy fallbacks are removed only after live telemetry shows no required callers.` | C | — | **deployed origin** — not the local containers. Do not let B leak here |
| §12 ×6 — `Update the report with final implementation deltas …` / `Update the strategy with decisions that changed …` / `Add the completed command/app coverage matrix to the Scrolls index.` / `Mark legacy direct routes and hard-coded tool inventory removed or explicitly retained.` / `Record remaining blocked rows with owner, blocker, and required next action.` / `Close this checklist only when all required proof lanes are complete.` | E | — | closure bookkeeping; only actionable once every lane above lands |
| **Verification Follow-Up block ×58** — `Recheck verifier Unknown for line 24: Publish and backlink the implementation strategy…` … `Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline…` | **D** | — | **generator-owned** (`<!-- checklist-refresh:verification-follow-up -->`). 51.3% of this file. Close by adding static path / code-token evidence to the referenced source rows, then `bun run checklists:refresh` — never hand-flip |

Counts: **A 21 · B 18 · C 5 · D 58 · E 11 · F 0** (= 113)

---

## Bucket totals across the group

| File | open | A | B | C | D | E | F |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| APP_AND_SERVICE_INDEX | 9 | 0 | 0 | 0 | 5 | 1 | 3 |
| APP_MULTI_AGENT_REVIEW | 58 | 19 | 0 | 0 | 1 | 35 | 3 |
| APP_STRUCTURE_ADR_UI_KIT_BOUNDARY | 9 | 0 | 0 | 0 | 1 | 6 | 2 |
| APP_STRUCTURE_PLAN | 49 | 0 | 0 | 2 | 2 | 43 | 2 |
| CLEANUP_STRATEGY | 15 | 0 | 0 | 0 | 1 | 12 | 2 |
| COLOR_TOKEN_CLEANUP | 31 | 5 | 0 | 0 | 3 | 21 | 2 |
| COMPONENTS | 16 | 0 | 0 | 0 | 3 | 10 | 3 |
| CORE | 24 | 2 | 0 | 0 | 1 | 19 | 2 |
| DRIFT_REPORT | 47 | 0 | 0 | 0 | 1 | 44 | 2 |
| NEXT_30_DAY_TOOLTIP_ONBOARDING | 13 | 0 | 0 | 0 | 1 | 9 | 3 |
| PLATFORM | 14 | 5 | 0 | 0 | 1 | 6 | 2 |
| SANDBOX_APPS | 11 | 3 | 0 | 0 | 1 | 4 | 3 |
| SHELL_UI | 33 | 8 | 0 | 0 | 2 | 21 | 2 |
| launchpad-observability-admin-logs | 4 | 0 | 0 | 2 | 2 | 0 | 0 |
| chat-app-shell-intent-and-tool-routing | 113 | 21 | 18 | 5 | 58 | 11 | 0 |
| **TOTAL** | **446** | **63** | **18** | **9** | **83** | **242** | **31** |

Bucket E is 242/446 = **54.3%** of the group, exactly as burn-down row 38 predicts. All 18 B rows sit in the chat checklist; all 83 D rows are generator-owned.

---

## A-row file map (for DISJOINT assignment to later waves)

Files an A-row would touch, deduped. **Bold = collision hotspot, assign to exactly one wave.**

- **`apps/app-shell-app/src/app/proxy.ts`** — claimed by MULTI_AGENT (`x-forwarded-host`, :634), CORE (app-route-state dev gating) and PLATFORM (`x-wa-aas-*` stripping). Also edited on this branch by the launchpad checklist. **Single owner required.**
- `apps/app-shell-app/src/app/api/admin/{feature_flags,permissions,webhooks_retry,workflow_rerun}_route.ts` — MULTI_AGENT (CSRF)
- `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts` — MULTI_AGENT (CSRF on raw fetch)
- `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx` — MULTI_AGENT (`linkHref` scheme allowlist)
- `apps/app-shell-app/platform-ops/scripts/dev/dev-session.mjs` — MULTI_AGENT (apps→services import)
- `apps/app-shell-app/platform/workspace-ui/src/IdleTracker.tsx` — MULTI_AGENT (copy vs behavior)
- `apps/app-shell-app/src/app/next.config.ts` + `apps/app-shell-app/src/app/tsconfig.json` — dangling DLR alias (new finding); STRUCTURE_PLAN ui-kit bypass alias also lives at `next.config.ts:355-358`. **Two distinct edits, one file — same wave.**
- `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/{route.ts,route.test.ts}` — SANDBOX_APPS (**HIGH**)
- `apps/app-shell-app/src/app/sandbox/api/user-preferences/[[...path]]/route.ts` — SANDBOX_APPS (LOW)
- `apps/app-shell-app/shell_components/{OnboardingMilestoneLink,WorkspaceWelcomeCard}.tsx` — SHELL_UI (delete both)
- `apps/app-shell-app/shell_pages/{ViewOptionsPage,ViewOptionsPageNew,ViewOptionsRedirect,CacheBustRedirect}.tsx` — SHELL_UI (collapse four → one)
- `apps/app-shell-app/desktop/{_shared/main.cjs,electron-builder.json}` — SHELL_UI (F4/F5 LOW)
- `apps/app-shell-app/mobile-app/src/{App.tsx,lib/workspaceCards.ts}` — SHELL_UI (F2 LOW)
- `apps/app-shell-app/platform/control-plane-services/src/{identity,organizations,webhooks,workflows}.ts` — PLATFORM (H1 + H3)
- `apps/app-shell-app/platform/workspace-ui/src/{lib/airtable.ts,lib/users.ts,KpiDashboard.tsx}` — PLATFORM (H4)
- `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` — COLOR_TOKEN (349 literals, 32 palette refs)
- `apps/app-shell-app/platform/app-shell/src/offline/routePolicy.ts` — PLATFORM (degraded-access flag)
- `services/App-Shell/app-shell/src/{main,test}/kotlin/**` — chat-intent-routing §3/§4/§9/§10 (backend compile = Long tier)
- `apps/app-shell-app/src/app/workspace/admin/**` — chat-intent-routing §10 operator view (peer of the landed `admin/logs` console)

**Generated / never-hand-flip surfaces touched (D):** `design_system/base/mirrored-components/**`
(via `tooling/generate-kit.mjs`), `.agents/reports/index-reports/**`,
`bun run report:master-chief`, `bun run index:check:write`,
`bun run --cwd design_system/base/mirrored-components check:drift`,
`bun run checklists:refresh` (all `verification-follow-up` blocks).

---

### Handoff — top 8 A/B/F rows

1. **A · SANDBOX_APPS Ph3 HIGH — unauthenticated Resend proxy leaks the shared API key.**
   `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts` + `route.test.ts`.
   Verified live: `Authorization: Bearer ${process.env.RESEND_API_KEY}` forwarded to
   `https://api.resend.com` with no auth gate and no path allowlist, while `route.test.ts:3` imports
   a `createResendProxyHandler` the route no longer exports. Restore the admin-gated handler +
   method/path allowlist and repair the test. Closes on `bun test` of that file. **Highest severity
   in the group.**
2. **A · MULTI_AGENT — admin mutation routes run CSRF in audit mode.**
   `src/app/api/admin/feature_flags_route.ts:78-79`, `permissions_route.ts:91-92`,
   `webhooks_retry_route.ts:51-52`, `workflow_rerun_route.ts:51-52` — all four verified still
   `mode:"audit", requireCsrfToken:false`. Flip to `enforce` + require the CSRF token; add route
   tests. Also closes CORE Ph5 (dup).
3. **A · MULTI_AGENT — `proxy.ts` trusts client-suppliable `x-forwarded-host`.**
   `apps/app-shell-app/src/app/proxy.ts:634` verified. Bundle with PLATFORM's inbound `x-wa-aas-*`
   stripping and CORE's app-route-state dev-gating question — **all three are the same file, assign
   to one wave.** `proxy.test.ts` is the closing check.
4. **A · SHELL_UI F1 — delete the two `shell_components/` orphans, regenerate the mirror.**
   `apps/app-shell-app/shell_components/{OnboardingMilestoneLink,WorkspaceWelcomeCard}.tsx`.
   All four legs re-verified: stale copy missing `first_action.completed`; `../routes` +
   five `@/…` app-internal imports in DS primitive source; both copied into
   `design_system/base/mirrored-components/…`; canonical versions exist under
   `src/app-shell/onboarding/`. Delete, then regenerate via `tooling/generate-kit.mjs` (that half
   is D). Resolves the report's own unverified severity question in the doing.
5. **A · NEW (not in any row) — dangling driver-license-renewal alias.**
   `apps/app-shell-app/src/app/next.config.ts:57` and
   `apps/app-shell-app/src/app/tsconfig.json:198` both resolve
   `services/project-management/driver-license-renewal/src`, which **no longer exists** (moved to
   `services/project-management/project-mangement-service/driver-license-renewal`). Only
   `apps/app-shell-app/tsconfig.json:77-78` was updated. Repoint both. Cheapest real fix in the group.
6. **A · PLATFORM H1/H4 — mock data wearing production contracts.**
   `platform/control-plane-services/src/workflows.ts:32` still says
   `lastError: "Waiting on live backend integration."` while summaries report `healthy`;
   `platform/workspace-ui/src/KpiDashboard.tsx:23` still fabricates `tasksToday` with
   `Math.random()` and `lib/airtable.ts` is a write-through mock. Make mock-backed surfaces
   self-declare (`ShellAppStatus: "mock"`) or gate to labs mode.
7. **A · COLOR_TOKEN — clean `semantic-theme.css`.**
   `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` — measured **349 raw color
   literals** and **32 `--palette-*`** references this pass. The one durable target left in that
   file now that `sandbox-apps/` (which produced most of the 16,410 baseline) is deleted. Re-run the
   colour audit (D) before scoping the broader Tailwind-utility rows.
8. **B · chat-intent-routing §11 route-state + authenticated-backend proof (9 rows).**
   Chat→CRM contact, CRM→Chat, Chat→Projects task, refresh/back-forward preservation, fail-closed
   invalid routes; plus permitted-apps-only resolution, permission-removal denial, admin-endpoint
   denial, cross-workspace denial. Provable now against the healthy `wa-aas-app-shell` +
   `wa-aas-backend` containers. **Do not extend this to the §11 "Live/public proof" rows — those
   need the deployed origin and are C.**

**F-row note for the conductor — READ THIS BEFORE FLIPPING.** The 31 F rows are all Phase-1
`Re-read / Diff scope / Decide scope` bullets. They are flippable today, but **not by citing this
file**: this triage lives at a session-scoped `/tmp/claude-1000/...` scratchpad path, and
`bun run checklists:refresh` scores flipped rows for *static path / code-token* evidence. Proof of
the failure mode is in this very bucket — both `app-shell-launchpad-observability-admin-logs` and
`chat-app-shell-intent-and-tool-routing` already carry auto-inserted rows reading
`Recheck verifier Unknown for line N: … (no static path or code token evidence)`. A Phase-1 row
flipped against a scratchpad path will re-open itself as a D row on the next refresh, making the
work net-zero.

**Required:** record each scope decision **in the checklist body** with durable in-repo citations —
the `source-report:` path from the file's own front matter plus the specific filesystem facts that
justify the verdict (e.g. "`apps/app-shell-next/` absent", "`apps/app-shell-app/sandbox-apps/`
absent", "`launch/module-catalog.yml:68` has exactly one `crm-tool` entry"). Then flip, then
`bun run checklists:refresh`. This triage agent is read-only under the wave's hard rules and did not
write those decisions into the checklists or into `.agents/Scrolls/research/`; the conductor owns
that step.
