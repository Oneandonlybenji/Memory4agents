# CRM Completion Checklist Master Index

Status: active master burn-down — 1108/2097 (52.8%) complete; 989 open
Owner: `crm-team`
Updated: 2026-08-03
Canonical app: `apps/crm-app`

This is the CRM completion checklist to burn down. It replaces the stale
2026-07-11 roll-up in this same file and keeps the older
`CRM_FINAL_CHECKLIST.md` as a historical duplicate only.

> **Priority renumbering, 2026-08-03.** The former **P0** ship-blocker lane is now
> **P3** and is sequenced last, after P1 capability and P2 hygiene. Only the order
> changed — the rows still gate production-sell-ready. Dated historical records
> below (the 2026-08-01 count refresh, the 2026-07-25/27 sweep and wave records,
> and the historical sweep counts) are preserved verbatim and still say "P0";
> read those as referring to this same lane.

## 2026-07-25 Sweep Record

- [x] Reused the existing CRM completion artifact instead of creating a duplicate checklist.
- [x] Swept active global and app Scrolls checklist lanes for exact CRM references.
- [x] Counted CRM-owned active checklists, CRM UI/UX sublane checklists, global CRM-named checklists, generated design-system CRM inventories, legacy CRM lists, and cross-app CRM references separately.
- [x] Kept generated/by-source inventories and legacy lists out of the primary burn-down so they do not double-count source work.
- [x] Re-run this sweep after `bun run checklists:refresh` changes the RYG index or after any CRM checklist is closed.
  - Evidence: 2026-07-25 `bun run checklists:refresh` completed and updated `CHECKLIST_RYG_INDEX.md`/`.json`; the two documented `rg` sweep commands were rerun afterward against `.agents/Scrolls/checklists` and `.agents/knowledge-base/Scrolls/apps`, and both exited 0.

## 2026-08-01 Count Refresh Record

- [x] Recounted every checklist explicitly linked by the P0, P1, P2, UI/UX, and Global source tables using line-start `- [x]` / `- [ ]` rows.
- [x] Reconciled the source rows and snapshot totals to the current files: P0 `151/262`, P1 `129/206`, P2 `249/266`, UI/UX `148/555`, and Global `421/808`.
- [x] Preserved the 2026-07-25 and 2026-07-27 runtime records as historical evidence; direct child state now adds 21 genuinely completed tasks while 211 converted inventory/history/caveat bullets reduce tracked/open totals and do not become green.
- Generator status: `bun run checklists:refresh` previously remained silent beyond the bounded wait and was interrupted. The generated RYG indexes are not claimed as refreshed by this record.

### 2026-08-01 Burn-down Evidence

- Frontend/source gates: `apps/crm-app` `check-types` exited `0`; readiness passed `100/100` with `3,874` assertions; targeted backend-parity/production-readiness passed `11/11` with `552` assertions; workflow UI logic passed `45/45`; operating mode passed `7/7`; source audit passed `2/2`; navigation passed `6/6`; and workspace parity passed `7/7` with `70` assertions.
- Exact-checkout authenticated backend proof: session, CRM, contacts, companies, and offers returned HTTP `200`. The frontend route returned no bytes, and its snapshot was stale, so this is backend/API proof only and not current browser/frontend proof.
- Open quality blockers: `handrolled-buttons` is red with `176` CRM findings; `quality:design-tokens` is red repo-wide across `8,577` files, `9` debt files, and `76` findings; `security:secrets` was interrupted after a silent hang; and `checklists:refresh` previously hung and was interrupted.
- Kotlin/invoice blocker: automation executed `0` tests because a new invoice-intake visibility compile error stopped the run. The invoice contract passed `6/6`, but the focused Kotlin tests did not execute.

### 2026-07-25 Close-out Record

> **SUPERSEDED 2026-07-27 — do not cite this record as current runtime proof.**
> Independent probes on 2026-07-27 found the running `wa-aas-app-shell` and
> `wa-aas-backend` containers bind-mounted to checkout `f03bf72e2b1b…b930a`, not
> this checkout. The runtime moved after this record was written, so the row
> counts, Flyway version, and `quality:crm-e2e` PASS below describe a tree that is
> no longer the one under `127.0.0.1:8080`. Re-prove against a this-checkout stack
> before promoting any row that depends on it. See the 2026-07-27 Swarm Wave Record.

- Current `wa-aas-backend`, `wa-aas-app-shell`, and `wa-aas-crm` containers were recreated from this checkout and their bind mounts were inspected against the checkout path.
- Current backend proof remains green: healthy on `127.0.0.1:8080`, Flyway schema version `308`, authenticated CRM counts `contacts=3638`, `companies=12228`, `properties=759`, `offers=107`, and the no-skip `quality:crm-e2e` gate passed against the isolated current-checkout backend.
- Direct CRM browser proof passed with the repository Playwright Chromium lane; artifacts are `output/playwright/crm-authenticated-2026-07-25.png` and `output/playwright/crm-direct-2026-07-25.png`.
- The production App Shell `.next` volume was left open as a runtime issue: the memory-limited rebuild failed and the authenticated shell route returned `500` because a generated chunk was missing. This is not promoted to browser or launch completion.

Sweep command shape:

```bash
rg --files .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps -g '*.md'
rg --no-ignore -i "\bcrm\b|apps/crm-(app|tool)|services/crm|/backend/crm|MEDDPICC" ...
```

## Snapshot

Curated totals for the generated RYG "Everything In Progress" dashboard. This
table intentionally excludes legacy CRM checklists, generated by-source
inventories, and the 360-file cross-app mention pool. It includes the CRM-owned
active burn-down, CRM UI/UX sublane, and selected global CRM-specific execution
sources listed below.

| Priority | Checklist group | Done/Total | Complete | State |
| --- | --- | ---: | ---: | --- |
| **P1** | Core capability | 134/206 | 65.0% | 72 open - documents, enrichment, conversation-tree runtime, workflow-builder backend runtime, invoice upload proof, Companies/MEDDPICC render, and route telemetry. Closed 2026-08-03: editor ownership + ADR, smart-list contract, renderer parity tests, synthetic analytics. |
| **P2** | Hygiene and closed CRM-owned rows | 256/266 | 96.2% | 10 open - container-runtime Docker rows (foreign-checkout blocked), design-system gap tail, one components a11y row. `crm-tool.md` closed. |
| **P3** | Ship blockers (formerly P0) | 175/262 | 66.8% | 87 open - launch/payment provider + credentials, production env/DNS/TLS, staging stack, live-write proof. **Re-measured 2026-08-03; a concurrent session closed 24 rows here.** |
| **UX** | CRM UI/UX sublane | 164/555 | 29.5% | 391 open - parallel design/UX burn-down. **+16 on 2026-08-03** (13 from the sell-readiness swarm, 3 concurrent). |
| **Global** | Selected CRM-named global execution sources | 421/808 | 52.1% | 387 open - hydration, Account Play, pipeline, deferred routes, Lead Caravan sync, App Shell build/types, navigation/shortcuts, and live CRM data/prod readiness. |

Totals in this snapshot: **1150 done / 2097 tracked** (54.8% complete; `947` open).
Re-added from the rows on 2026-08-03 after the sell-readiness swarm: `134+256+175+164+421 = 1150` done,
`72+10+87+391+387 = 947` open. **P1, P2, P3 and UX were each re-measured directly this pass; Global
(`421/808`) was NOT re-measured and is carried forward — treat it as the least trustworthy row here.**
Re-add this column from the rows rather than adjusting by a delta: two sessions edit this file, and P3
moved by 24 rows and UX by 3 without this session touching them.
Re-added from the rows above after the 2026-08-03 P1 wave: `134+256+151+148+421 = 1110` done and
`72+10+111+407+387 = 987` open. **Re-add this column from the rows rather than adjusting it by a
delta** — a second session edits this file concurrently, and an earlier `1105/992` was written against
a stale `P1 = 129` while this wave was in flight.
Re-added from the rows above on 2026-08-03 after the P1 wave: `132+256+151+148+421 = 1108` done and
`74+10+111+407+387 = 989` open. The prior `1105/992` was arithmetically correct for its moment but was
written against `P1 = 129` by a concurrent session while this P1 wave was in flight — **re-add this
column after any wave rather than adjusting it by a delta**, since two lanes now edit this file.

**2026-08-03 P2 swarm wave.** Four verification-gated agents ran the P2 lane. P2 moved
`249/266` → `256/266`: `crm-tool` `19/20 → 20/20`, `crm-components` `85/88 → 87/88` (one flip
plus a `+1` count-drift correction — the file was already 86, not 85), `DOCKER_CRM` `18/25 → 20/25`,
`CRM_DS_GAP_CLOSURE` `1/7 → 3/7`. Six genuine flips, one count correction. No other lane's totals
were recounted this wave. Generated RYG indexes are NOT refreshed — `checklists:refresh` still hangs.

The 2026-08-01 figures above were **measured** by counting only line-start `- [ ]` /
`- [x]` rows in each linked child checklist, not carried forward from a prior roll-up.
They supersede the previous `1077 / 2308` refresh: 21 tasks are now genuinely complete,
and 211 inventory/history/caveat bullets were converted out of task-marker form, reducing
both tracked and open totals without counting those conversions as green. Recount with the
same method after any wave.

### 2026-07-27 Swarm Wave Record

Automated burn-down waves run against the child checklists of this index.
Verification-gated: an implementer does the work, an independent verifier
re-checks it and flips only what survives. Deferrals are recorded on the child
checklist, not here.

- Wave 1 (companies-niche-MEDDPICC, page-ownership, document-delivery, contacts-v2-smart-lists, backend-hydration-port): 1 flipped, 1 disputed, 8 deferred. Ordering by fewest-open selects checklists that are near-complete *because* the buildable work is already done, so the residue is almost all gates — a poor wave shape, corrected from wave 2 on.
- Wave 2 (DS-gap-closure, customer-invoicing, builders-workflows, crm-tool, crm-components): 9 implemented, **8 flipped**, 1 disputed, 26 deferred. Ordered by implementable density instead of size. Notable:
  - `crm-components.md` was rebuilt from the live filesystem: **all 71 previous rows linked to `apps/crm-tool/**`, a path that has never existed in this checkout** (the module *id* is `crm-tool`; its `path:` is `apps/crm-app`), and the relative prefix was wrong by two levels. Membership had drifted too — `Sidebar.tsx` listed twice under roots where it does not exist, two whole source roots missing, nine files missing. Now 79 files across 5 roots, links resolving. This Scrolls copy is hand-maintained; the generator-owned twin is `design_system/checklists/app-components/crm-app-components.md`.
  - The CRM type/radius ladder now aliases DS primitives at its single central definition: 25 of 40 `--crm-type-size-*` steps and 4 of 7 numeric `--crm-radius-*` steps map to exactly-equal DS tokens, with a regression test asserting value-exactness. Themed `--radius-*` aliases were deliberately avoided (they are `calc(var(--radius) ± Npx)` and resolve differently per surface).
  - Disputed: the invoicing inbound-intake bullet names two sources (Mailgun inbound **and** upload); only Mailgun landed, so the half-implementation was refused rather than flipped.
- Wave 3 (customer-invoicing, contact-enrichment, loading-experience, styling-parity, workflow-builder): 5 implemented, 14 already-done, **18 flipped**, 1 disputed, 44 deferred. First wave to triage every bullet into *already-done / doable / deferred* rather than only *doable / deferred* — the change that produced most of the yield. Notable:
  - **customer-invoicing 1/8 → 7/8.** Six rows were shipped-but-unticked; wave 2 had filed them as "deferred — already implemented", where they would have been lost. Verified against the live database, not just the source: `flyway_schema_history` version=231 `success=t`, three tables (34/10/7 cols), `relrowsecurity=t`, 4 RLS policies.
  - **A production idempotency bug was found and fixed while proving a row.** The FAILED webhook path appended a duplicate `payment_failed` event on every provider retry, across all five providers. Closed with `CrmInvoiceRepository.hasEventForOrder` (jsonb `detail ->> 'orderId'` dedupe probe) + regression test; the new SQL was executed verbatim against live `wa_aas` because the test mock never parses SQL.
  - **`check-crm-launch-readiness.mjs` was unrunnable** — aborted at line 10 with `CRM app directory not found`. Repaired, but the bullet was still left open because the gate now runs and returns `ok:false`. Work reported so it is not lost.
  - A stale blocker was corrected rather than inherited: the loading-experience checklist blamed a broken dependency graph (`ENOENT: failed to symlink dependencies`); `node_modules/.bun` now holds 1,535 package dirs, so that cause is dead — browser proof is still missing, but for a different reason.
  - The two `crm-launch.spec.ts` copies are byte-identical (matching md5) — dedup candidate.
  - contact-enrichment: 0 of 8 closable, every bullet blocked on third-party credentials (Twilio auth, email-verification providers) or compliance approval. Genuinely gated end-to-end.
- **Generator-stub count correction (2026-08-01): do not swarm inventory/history/caveat bullets.**
  The four linked report-conversion files now contain 39 strict task markers, all open
  (5 + 6 + 14 + 14), rather than 246 open task markers. The other 207 bullets remain
  source inventory/history/caveat context and reduce tracked/open totals; they did not
  become green. Four similarly converted Lead Caravan verifier-history bullets bring the
  total denominator/open reduction to 211. Only strict task markers participate in this ledger.
- **Defect found 2026-07-27 (enrichment promotion path is dead UI) — not a checklist row, needs its own fix:**
  `apps/crm-app/src/features/people/hooks/useCrmEnrichmentMutations.ts:217,229` POSTs to
  `/backend/crm/enrichment/promotion-reviews/{reviewId}/decision` and `/apply`, but **no Kotlin
  controller implements either route.** `AirtableCrmFrontendController` exposes only the three
  `/enrichment/run/` endpoints, and grep across `services/chat/chat-gateway/src/main/kotlin` finds
  zero references to promotion or promotion-reviews. The `crm_enrichment_promotion_reviews` table
  exists (migration V281) with no runtime behind it. So the promotion-review UI calls into nothing.
  Closing this is a cross-cutting Kotlin change (controller + repository + provenance rules) that
  warrants an ADR; it is larger than any single enrichment checklist bullet.
- Standing hazard: a concurrent session (`green-pm-w3`) is working Project Management checklists in this same working tree. `check:handrolled-buttons` for crm-app was already 158 → 174 before wave 2 touched anything, and five other apps sit over baseline — shared ratchets cannot be closed from the CRM lane without laundering other lanes' regressions.
- **Two environment blockers dominate the deferral reasons and gate most remaining proof rows:**
  - The running `wa-aas-app-shell` / `wa-aas-backend` containers bind-mount checkout
    `f03bf72e2b1b248e2bf4c819a5e9b9fc206043c61ae20a7da8bd66e4000b930a`, **not** this checkout
    (`44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322`). Any browser or
    runtime proof captured against them describes a different tree. The CRM subapp is also
    down (`ECONNREFUSED :3013`, shell `/` returns 502) and CRM routes are session-gated (307,
    `shell.direct_url.denied` / `missing_session`).
  - React-importing CRM tests cannot resolve their imports. **This is a layout bug, not a
    missing install** — a wave-1 agent reported "workspace node_modules are not installed"
    after checking root `node_modules` (9 entries), but root installs are *deliberately*
    disabled here (`scripts/dev/guard-root-install.mjs`; use `bun run install:app-shell`),
    and `apps/crm-app/src/app/node_modules` is populated (30 entries). The real defect:
    the workspace pattern is `apps/*/src/app`, so `apps/crm-app` itself is a delegating
    wrapper with no `node_modules` — yet `apps/crm-app/src/app/crm-route-manifest.test.ts`
    imports `apps/crm-app/crm_components/*.tsx`, which lives *outside* the workspace
    package and therefore resolves `react` against the empty root. Symlinking
    `apps/crm-app/node_modules -> src/app/node_modules` gets `react` resolving but then
    fails one level deeper on `@wa-aas/app-shell/components/workspace-loading-card` from
    `design_system/base/mirrored-components/...`, which has the same out-of-workspace
    problem. Fixing the component-test lane means fixing cross-package resolution for
    `crm_components/` and `mirrored-components/`, not running an install.
- **Scope correction (2026-07-27, after wave 3): the two blockers above are narrower than first
  written.** They gate the *HTTP/browser* lane only. Proven working in wave 3:
  - **Postgres is reachable and readback works.** The invoicing verifier queried the live
    `wa-aas-postgres` directly: `flyway_schema_history` version=231 success=t, all three invoice
    tables present with 34/10/7 columns, `relrowsecurity=t`, 4 RLS policies enumerated. So
    migration/DDL/RLS/readback proof is **available**, not blocked.
  - **Kotlin builds and tests run.** `./gradlew :test --tests '*CrmInvoice*'` → BUILD SUCCESSFUL
    with `:kspKotlin` + `:compileKotlin` + `:compileTestKotlin`, 17 tests / 0 failures.
  - **The crm-app frontend builds.** `bun run build` compiled successfully; `check-types` clean;
    `lint` 0 errors; non-React feature tests pass.
  What remains genuinely blocked is only: rendered-browser proof, authenticated app-shell HTTP
  round trips, and React-component tests that import across the `crm_components/`
  `mirrored-components/` boundary. Do not cite the container/resolution blockers as a reason to
  defer SQL, Kotlin, contract, build, or type work — wave 3 closed six invoicing rows using
  exactly those lanes.

### 2026-08-03 P1 Swarm Wave Record (wave 4)

Scope: the **P1 Core Capability lane only** (the eight linked child checklists).
Pre-wave baseline, measured by the line-start `- [ ]` / `- [x]` method: **129/206, 77 open** —
reconciles exactly with the Snapshot table, so the P1 row was honest going in.

**The wave-3 scope correction is now itself out of date. Do not inherit it.** Wave 3 wrote that
SQL, Kotlin, contract, build, and type lanes were all open. On 2026-08-03 the **Kotlin and
local-runtime lanes are also closed**, for a reason that is environmental and not in this tree:

- **Kotlin lane — build-directory contention, not a compile error.** `:app-shell:kspKotlin` fails
  in `IncrementalUtilKt.copyWithTimestamp` with `NoSuchFileException` on a generated
  `$X$Definition.class` — a **different** missing class each run (`$LeadCaravanEstimateService$Definition`,
  then `$ShellCapabilityRegistry$Definition`), with `find build/generated/ksp -name '*.class'`
  returning 0. That non-determinism is the signature of concurrent writers.
  `services/chat/chat-gateway` includes `:app-shell` **and five sibling service subprojects by
  relative path**, so every chat-gateway test run shares one `build/` tree. Four gradle builds
  owned by *other concurrent Claude sessions* were observed running against it
  (`test --tests …RlsTenantIsolationTest`, `:compileKotlin` ×2, `:app-shell:compileKotlin --offline`).
  Parent-chain walks confirmed none belonged to this swarm.
  - **Correction to the 2026-08-01 record:** its "new invoice-intake visibility compile error"
    attribution is **wrong**. Same symptom, different cause. There is no Kotlin source error, and
    no app-shell source needs repair. The 81 uncommitted modified files under
    `services/App-Shell/app-shell/src/main/kotlin` are a red herring.
  - **Defect:** one of those builds runs `timeout 300` against a build that takes **14m45s**. It can
    never succeed — it can only ever be killed partway, leaving half-written generated state. That
    is very likely what produced the 2026-08-01 "executed 0 tests" observation.
  - **Do not run `gradle clean` to fix this.** It races the other sessions and destroys their
    in-flight builds. The unblocker is exclusive access to that project directory, not a repair.
- **Local-runtime lane — CPU starvation.** `/proc/loadavg` was measured at 63 → 100 on a 32-core
  box. A this-checkout CRM dev server started cleanly (`✓ Ready in 44s`, port 3902) but never
  returned a single HTTP response; curls timed out at 120s and at 480s while the `next-server`
  child's CPU time climbed steadily. Cold-compile starvation, not a hang and not a code defect.
- **Checkout-hash correction.** The 2026-07-27 record names this checkout as
  `44ea73db0105…c322`. It is now **`5ad7bfa3ee11…e626b`**. The foreign mounts have also
  fragmented: `wa-aas-backend` → `f03bf72e2b1b…`, `wa-aas-app-shell` → `f52571e0ca12…`,
  `wa-aas-crm` → `15a6000949ce…` — three different foreign checkouts, not the single one recorded.
  Any agent checking "is this container mine" against the old hash will get the wrong answer.

**Row-marker hygiene — two bullets excluded from the P1 denominator as not-tasks:**
- `crm-builders-workflows-checklist-2026-07-10.md:13` — "Do NOT rewrite from scratch" is a standing
  prohibition, not a unit of work.
- `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:283-288` — six bullets under that file's **own
  `## P2 Finish Criteria`** header (import/export, subflows, simulation, AI generation, lint rules,
  marketplace). Future-enhancement backlog, not completion gates. Same class as the 211 bullets
  normalized out on 2026-08-01.

**Rows closed this wave.**

- **`crm-builders-workflows-checklist-2026-07-10.md` L16 + L17 — editor ownership decided and
  recorded as an ADR.** This was the row the master index called a prerequisite for touching the
  large production renderer, so it unblocks the Lane 2 renderer sequence. Decision: **two
  renderers, one contract, non-equivalent scopes.** Decided on a measurement rather than a
  preference — CRM `STEP_TYPES` = 92 vs shell `workflowNodeCatalog` = 18, only 5 shared, so the
  shell covers **5.4%** of the CRM palette and parity would cost **+87** node types that
  `launch/boundaries.yml` forbids it importing. Retiring the shell route was rejected on the
  opposite evidence: it is the only surface that can author the 12 `creative.*` nodes and 6
  `creative_*` triggers the backend executes. ADR at
  `.agents/Scrolls/architecture/adrs/adr-2026-08-03-crm-workflow-editor-ownership.md` (211 lines).
  Conductor spot-checked the gap independently before flipping.

- **`crm-builders-workflows-checklist-2026-07-10.md` L29 — smart-list persistence contract: answer
  is NO, none needed.** An investigation row, and the investigation is now complete: the row's premise
  ("persistence currently rides `ContactsPageV2`") is stale. Five People list pages consume one generic
  `saved-views` contract across four `viewType`s; all four REST verbs exist at
  `CrmWorkspaceWriteController.kt:259,267,275,284`; `crm_saved_views` has 12 columns, 4 RLS policies,
  and per-`view_type` uniqueness indexes — designed generic from the start. Conductor re-verified by
  `rg` and DDL readback before flipping.

**The verification gate did real work this wave — 3 of 3 claimed conversation-tree closes were REFUTED.**
An independent adversarial verifier overturned every row the triage scout proposed. Recording this because
the refutations are more informative than the flips would have been:

- **L365 (database proof) — refuted, cause (a): the evidence rows are seeded, not system-produced.**
  `publishAutomation()` writes the parent's `status="active"` **first and unconditionally**, in the same
  call that inserts the version and run rows. Yet the parent sits at `status='draft'` with
  `updated_at` = …46.182, *earlier* than the version row's …46.208 — so no later reset (`restoreVersion`
  sets draft, but would have to write **after**) can explain it. The `active` version row and the
  "Published workflow version 1" run row therefore did not come from this checkout's publish path.
  Treat as a **trust concern**, not just an open row.
- **L309 (import lineage) — refuted: sufficiency was asserted, not shown.** The conditional only closes
  if metadata is genuinely sufficient. It is not: `AutomationSheetImportMetadata` has no durable
  `source_ref` (only a free-text `sourceName`), and it lives inside `definition_json`, which is fully
  overwritten on every save — so re-importing a draft destroys all prior import history.
- **L315 (`definition_json` shape valid) — refuted by the second row.** The claim rested on one record.
  Querying all of `crm_automations` (only 2 rows) found `docker-automation-follow-up`, **currently
  `active`**, using step types `email` and `task` — neither in `allowedCoreStepTypes` (which has
  `send_email` and no `task`). A shape invariant that fails on half the table is not an invariant.

**Rows deliberately NOT closed, with the reason** (this is most of the wave):

- **Contact enrichment — the "0 of 8 closable" claim holds, but its stated reason was wrong on two rows.**
  Re-tested against today's tree rather than inherited. Corrections that matter:
  - **L105 is gated twice, not once.** Beyond the recorded credential gate, there is **no contact
    promotion mechanism at all**: V281 declares `company_id uuid NOT NULL` FK→`crm_companies` with no
    contact column or discriminator, `PROMOTABLE_FIELDS` maps only `crm_companies` columns, and the hook
    is `useEnrichmentPromotionMutations(companyId)`, consumed only by `CompanyDetailPage`. This row does
    **not** close the moment a provider is credentialed — the checklist prose implies it would.
  - **L21/L22/L100 are split, and the checklist under-credits them.** The persist→read→render path is
    complete end to end (INSERT → SELECT → mapper → `ContactDetailPage` with an empty state), and the
    table exists with RLS on. What is missing is only data: `crm_contact_enrichment_results` = 0 rows.
  - Row duplication to fix when next editing that file: **L20 ≡ L90**, and **L21 + L22 ≡ L100** — 8 open
    markers describe 5 distinct units of work.
  - Three already-ticked rows were re-verified with same-day live artifacts and stand: L111
    (`service_runs` = 4), the duplicate-suppression row (`crm_suppressed_contacts` = 16), and L66
    (exactly one `active` `twilio-lookup-phone-validator`).
- **`crm-builders-workflows` L30 (`form_submitted` runtime path) — deferred, and it is a defect, not a
  gap in proof.** See the defects table: the trigger is authorable, validated, and manually dry-runnable,
  but nothing dispatches it on a real submission.

- `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md` **L276** — two of its three sub-bullets are now
  satisfied (documented platform-only via the ADR + a route-local README; catalog-parity
  *superseded by decision*, not skipped). The third needs **browser** proof against
  `/backend/crm/automations`. Two of three is not a flip.
- `crm-companies-niche-meddpicc-review-2026-07-21.md` **L14** (rendered Companies surface,
  wide/narrow/light/dark) — attempted properly on the local-dev lane and **not obtainable today**;
  see the CPU-starvation finding above. No artifacts captured, no proof lane claimed.
  **Two false positives were available and both were refused**, which is the reusable lesson:
  1. `bun run --cwd apps/crm-app start` hardcodes its port-guard to 3002 and ignores a forwarded
     `--port`; the foreign-checkout `wa-aas-crm` container already answers on 3002, so that command
     prints "already serving" and **exits 0** — green proof of somebody else's tree.
  2. The prebuilt `.next` artifact would allow a no-compile `start`, but `BUILD_ID` predates the
     current `CompaniesPage.tsx`, so it cannot evidence this checkout's surface.
  **Also required for any future attempt:** `niche` and `meddpicc` are both `always: false` —
  hidden behind the column picker, not in the default table. A screenshot that does not toggle
  them does not evidence this row at all.

**Post-wave recount (same line-start `- [ ]` / `- [x]` method, re-measured not carried forward):
P1 = 132/206, 74 open** — up from `129/206, 77 open`. **3 rows flipped**, every one verified by a
second pass before the box moved.

**Raw vs excluded-adjusted — read both, they disagree on purpose.** The `132/206, 74 open` above is
the **raw** line-start marker count, and it still counts the 7 bullets this wave classified as
not-tasks. Excluding those, P1 is **132/199, 67 open**. The 7 are: `crm-builders-workflows:13` (a
standing prohibition) and `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST:283-288` (six bullets under that
file's own `## P2 Finish Criteria`). Unlike 2026-08-01 — which converted its 211 bullets out of
task-marker form and so moved the denominator — **this wave deliberately left the markers intact**,
because two of the six P2 bullets may later be promoted to real gates. So the denominator is
unchanged and the adjustment is recorded in prose instead. The Snapshot table carries the **raw**
figure, so that it stays reproducible by a plain `grep`.

**P2 row independently re-measured this wave** (it was updated by a concurrent session mid-flight):
`256/266, 10 open` reconciles exactly across its seven children. Inherited figure confirmed, not
assumed.

| Child checklist | Post-wave | Open |
| --- | ---: | ---: |
| CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md | 26/27 | 1 |
| CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md | 17/25 | 8 |
| CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md | 25/58 | 33 |
| CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md | 9/34 | 25 |
| crm-builders-workflows-checklist-2026-07-10.md | **9/13** | 4 |
| crm-customer-invoicing-checklist.md | 7/8 | 1 |
| crm-companies-niche-meddpicc-review-2026-07-21.md | 11/12 | 1 |
| crm-page-ownership-review-2026-07-16.md | 28/29 | 1 |

**Yield honesty.** Waves 1-3 closed 1 → 8 → 18. This wave closed **3**, and that is a environment
result rather than a shape result: waves 1-3 had the SQL, Kotlin, build, and type lanes all open, and
wave 3 explicitly closed six invoicing rows using exactly those lanes. Today the Kotlin and
local-runtime lanes are closed by *other sessions'* resource contention. Ordering by implementable
density (the wave-2 correction that produced the 18x) was still applied and still correct; there was
simply less implementable density available. **Do not read 3 as a regression in method** — read the
refuted-claims section: the same rails that produced 18 flips in wave 3 stopped 3 false flips here.

**`crm-builders-workflows` L10 (parity tests) — held open, then CLOSED later the same session.**
It was first left open on two named gaps (not wired into `test:readiness`; save round-trip made no
in-canvas interaction), then both were fixed rather than filed as future work:
- Added to `test:readiness`, so it now runs under `test:production` behind `lint`/`check-types`.
- Added a branch-preservation block that clicks a real canvas control **and then** saves.
The new tests deliberately target the sibling-renderer defect found the same day (branches dropped on
**zoom**/**fit-view** because only literal `type === "condition"` is descended). The CRM fixture carries
both `condition` **and** `crm.control.if`, clicks `Fit to Screen` and `Zoom In`, then asserts nested
step ids and nested config survive on both families — plus the same through the shared contract mapping.
**Verified negative worth keeping: CRM's renderer does NOT have the shell's bug** — all branch
assertions pass. Conductor-run: **8 pass / 0 fail / 33 expect()**, `check-types` exit 0.
Retained limitation: the interaction exercised is a *view* change (the class that broke the sibling),
not a structural edit.

### Wave 3 (same day) — implementation, not diagnosis

Waves 1-2 established what was closable. Wave 3 built it. **Final P1: 134/206, 72 open** (from
`129/206, 77`). Five rows closed, each verified by a second pass before the box moved.

**Closed in wave 3:**
- **`crm-builders-workflows` L10 — parity tests** (see the row for detail). Held open earlier the same
  day on two named gaps, then both were fixed rather than deferred.
- **`crm-builders-workflows` L24 — synthetic analytics replaced.** `getStepAnalytics()` is no longer
  reachable from the authoritative production builder (regression-guard test enforces it). Per-step
  analytics now derive from persisted `crm_automation_runs` via a **discriminated union** —
  `insufficient-data` vs `measured` — so "0 contacts processed" and "no data for this step" are
  distinct *in the type system*. Fabricated engagement metrics (opens/clicks/bounces/AI-cost) were
  **deleted, not re-sourced**, because no persisted schema exists for them; the sparkline trends and
  channel-keyed "Card Display Preferences" went with them (a deliberate feature reduction).
  23 pass / 0 fail / 74 expect(); `check-types` 0.

**Implemented but deliberately NOT closed — partial work recorded on each row so it is not lost:**
- **`CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST` L267 (templates):** mock import removed and the real
  backend read path wired, with an honest "No CRM templates yet" empty state instead of a silent mock
  fallback. Row stays open: the table holds 0 rows **and** there is no template write/publish API at
  all — so seeding alone will not close it.
- **`CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST` L259 (version/run UX):** 3 of 6 sub-bullets shipped
  (version compare, "Latest published" label, extended run timeline + target/events/side-effects).
  Row stays open on three that are not UI work: publisher attribution needs Kotlin, **restorer
  attribution is never persisted at all**, and service-run/artifact fields do not exist.
- **`CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST` L272 (analytics from real runs): scope corrected — it is
  NOT a duplicate of `crm-builders-workflows:24`**, contrary to the wave-2 triage. That row covered the
  *per-step* surface. L272's own literal fields `contactsEntered`/`contactsCompleted` are
  **automation-level and still hardcoded** (`mock-automations.ts:89`), feeding the completion-rate and
  throughput maths in `automationWorkspace.ts`. Do not close it by pointing at the per-step work.

**Two blocker diagnoses were corrected by attempting the work rather than inheriting the record:**
- **`crm-customer-invoicing` L28 — "the upload half does not exist" is FALSE here.** Both halves are
  implemented, routed, and have tests (`CrmInvoiceInboundIntake.kt` called from
  `MailgunWebhookController.kt`; `CrmInvoiceUploadIntake.kt` at
  `CrmInvoiceController.kt:119 @Post("/invoices/{invoiceId}/inbound-attachment")`). Still not flipped —
  `crm_invoice_events` holds 0 rows and the focused tests cannot execute. **Both files are untracked**,
  which is exactly why the claim is false here and true elsewhere. *(Found only after a self-inflicted
  `rg --include=` error — a grep flag rg does not accept — silently returned nothing. Same
  false-absence class as the promotion-route claim. Verify tooling before recording absence.)*
- **Companies L14 — the blocker is a real regression, not CPU load.** At loadavg 11-25 the route
  returned **HTTP 200**, then crashed client-side: `Invalid hook call … more than one copy of React`
  at `ClientRoot.tsx:173`, with the error boundary *also* failing inside
  `mirrored-components/.../button.tsx`. Stale cache was excluded by `rm -rf .next` + clean cold rebuild
  reproducing the identical crash. **Escalation: the `mirrored-components` resolution defect now breaks
  runtime hydration, not just component tests**, and sits in the `[[...path]]` wrapper every `/crm/*`
  route uses — so it plausibly blocks local-dev browser proof of *every* CRM surface (hypothesis; not
  re-verified on a second route). Several rows previously filed under "CPU load" are actually blocked
  by this **fixable code defect**.

**Two stale facts in this record were superseded by wave 3 — do not re-inherit them:**
1. "The backend has no queued/running/cancellable run states." **Out of date.**
   `AirtableCrmFrontendController.kt:211,222` now expose `retryRun`/`cancelRun` with a
   queued→running→terminal machine — but it is **uncommitted WIP from a concurrent lane**, and reading
   it, `runTrackedAutomation` transitions queued→terminal inside one synchronous
   `dataSource.connection.use` block, so cancel has **no reachable window** and `retryRun` requires
   `status=="failed"`, which never occurs (live readback: `completed | 4`, nothing else). Building UI
   against it today would ship controls that cannot work.
2. The brief's inherited "HTTP 200 on `/crm/workflows` port 3002" proof is **suspect**: the
   foreign-checkout `wa-aas-crm` container answers on 3002, so that 200 was plausibly the wrong tree.

**Environment side effects from this wave:** `apps/crm-app/.next` was deleted and cold-rebuilt (shared
host state). `test:readiness` in `apps/crm-app/src/app/package.json` gained the parity-test file.

**Loose ends this wave is handing forward — do not assume these were done.**

- **`CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md` triage completed (18 rows). Zero are closable
  this session** — but it found that **this checklist understates its own shipped work**, which is the
  wave-2 failure mode in a new place. Correct the Progress notes before treating these as gaps:
  - **L148 (execution runtime) and L156 (core step executors) are materially further along than the
    file says.** A real trigger→run→side-effect pipeline exists in
    `services/crm/crm-service/crm/automation/` (`CrmAutomationTriggerService.kt`,
    `CrmAutomationSideEffectExecutor.kt`, committed at checkpoint `6d395f2d3` — *not* new work from
    this wave). Real executors exist for **8 of 12** listed step types. `add_tag`/`remove_tag`/
    `add_to_list`/`remove_from_list` are *deliberately* unexecuted (no CRM membership write path);
    `delay`/`wait_for_event` have no scheduler. The rows stay open, but "still open" as currently
    written is wrong.
  - **L140 (validation), L172 (branch behavior), L192 (publish snapshot) are source-proven**; only
    executed-test proof is missing. `evaluateCondition` is real, recurses deterministically into
    true/false branches, and fails safely on bad operators.
  - **L179 is a genuine gap:** only `contact_created`/`contact_updated` are live-wired.
    `onSmsReplied`/`onEmailReplied` are defined with **zero callers** — verified, both matches are the
    definition itself. The other eight trigger types have no dispatch wiring at all.
  - **L297 can never be closed by its own test file**, build contention or not: those tests run
    entirely on the `RecordingDataSource` proxy fake. It needs a real-datasource integration test, or
    to be satisfied jointly with a clean L314.
  - **L272 ≡ `crm-builders-workflows-checklist-2026-07-10.md:22` — same file, same function, same
    consumer.** `getStepAnalytics()` (`mock-data-workflow-builder.ts:25`) is still a seeded-RNG
    fabricator consumed by the *authoritative* React builder at `WorkflowBuilder.tsx:124,839,1606`.
    Closing one closes the other; cross-reference rather than tracking twice.
  - **L267 is open on two counts, not one.** Verified: `crm_automation_templates` exists but holds
    **0 rows**, *and* `SolidWorkflowBuilder.solid.tsx:29` still imports `automationTemplates` from
    `mock-automations` (used at :380, :381, :476). The backend read path is real
    (`PostgresCrmFrontendRepository.kt:3058` → `context.tsx:270` → `AutomationsPage.tsx:70`), so the
    import swap alone would move the row from "wrong data source" to "correct but empty."
  - **L314 independently corroborated as not closable**, with a further finding: of the 2
    `crm_automation_versions` rows, **one (`crm-tree-e2e-1784242360725`) is orphaned** — no matching
    `crm_automations` parent at all — and **both** have `published_at = created_at` to the microsecond.
    All 4 runs are dry-run or publish-audit rows; **none is a trigger-fired execution.** These are
    `crm-tree-e2e-*` fixture artifacts, consistent with `import-conversation-tree-sheet.mjs` output.
  - Triage agreed the L283-288 `## P2 Finish Criteria` exclusion is correct.
- **Concurrent-editing hazard on this file.** A second session edited the Snapshot totals during this
  wave. Lane A and lane B also both wrote `crm-builders-workflows-checklist-2026-07-10.md`; all edits
  applied cleanly and no content was lost, but the collision was real. Standing rule: **re-add the
  Snapshot column from the rows rather than adjusting it by a delta**, and re-measure any row you did
  not personally count before publishing a total that rides on it.

**Gated remainder — what the other 74 P1 rows are waiting on, by blocker.**

Ranked by how many rows each blocker holds. None of these are "someone needs to do the work"; the
work is either done, impossible to prove today, or deliberately decided against.

1. **Exclusive access to `services/chat/chat-gateway/build`** (Kotlin-test-gated rows) — document
   delivery L40 (Micronaut/Testcontainers), invoice upload intake L28, workflow-builder L297
   (repository/controller tests), and every conversation-tree row whose text demands an executed test.
   Unblocker: run when no other session holds that build directory. Not a code fix.
2. **A this-checkout container stack** (runtime/browser-gated rows) — workflow-builder L305/L314/L321,
   conversation-tree L361/L366/L367, Companies L14, workflow-builder L276's third sub-bullet. The three
   running containers mount three *different* foreign checkouts. Unchanged since 2026-07-27.
3. **A machine that is not CPU-saturated** — the local-dev proof lane, which is otherwise a legitimate
   substitute for #2 on render-only rows. Blocked today at loadavg 63→100.
4. **Third-party credentials and compliance approval** — all 8 contact-enrichment rows (Twilio auth
   token appears to be a placeholder; no ZeroBounce/Hunter credentials present), plus conversation-tree
   L270/L275/L368 (live sends).
5. **A revisited product decision, not code** — conversation-tree L208/L223/L240/L247/L369 are blocked by
   the deliberate 2026-08-01 advisory-only optimizer policy (`backendScoringWired: false`,
   `activeTreeMutationAllowed: false`). These cannot be "implemented" without first reversing that call.
6. **Production telemetry that does not exist yet** — `crm-page-ownership-review` L47 (retire
   compatibility routes after the threshold is crossed).
7. **Net-new implementation, not proof** — conversation-tree L286 (auto-pause has no implementation
   anywhere in source) and L292/L345 (rollback). These are mis-shelved as proof rows.

### 2026-08-03 False-Green Audit of the P3 Ship-Blocker Lane — READ BEFORE ANY SELL DECISION

A read-only audit examined **61 of 92 already-`[x]` rows** across the three P3 checklists, hunting rows
marked done that are not. Coverage is stated so the denominator is known; 31 rows were not examined.
**Nothing was unticked** — these are findings for the owning specialists.

**#1 SHIP-BLOCKER — a green row asserts a safeguard that is not in effect. Conductor-verified.**
`PRODUCTION_LAUNCH_CHECKLIST.md:9-10` is `[x]` and states CRM "remains disabled in
`services/App-Shell/platform/app-registry/apps.yml` until CRM payment/provider, production
environment, live-write, accessibility, observability, and production smoke evidence is complete."
**That file reads `- id: crm … enabled: true` — in the working tree AND at `HEAD`** (verified by
`rg -A6 '^\s*- id: crm$'` against both). Every gating condition the row names is still an open `- [ ]`
row in the same file: payment provider (:41), production env (:67-70), live writes (:62), a11y
(:103-106), observability (:111-112), production smoke (:84). The row records a *decision* as done
while its stated compensating control was never applied. **This is the single row most likely to
mislead a "can we sell this" judgement.**

**#2 CRITICAL SECURITY — cross-tenant CRM snapshot read. Conductor-verified.**
`PostgresCrmFrontendRepository.kt:944-958` `findLatestAnyScope` runs
`SELECT … FROM crm_sync_runs ORDER BY … DESC LIMIT 1` with **no `organization_id` predicate**. It is
reached at `:830` whenever `localSnapshotFallbackEnabled` is true, and
`application-dev.yml:33` defaults it to **`true`** (`${CRM_LOCAL_SNAPSHOT_FALLBACK_ENABLED:true}`).
So **any organization without its own snapshot is served another organization's newest CRM snapshot.**
Production config defaults it false, so this is not proven to affect prod today — but any environment
that omits the env var leaks tenant data. Not a checklist row; needs its own fix + a Postgres-backed
regression test (not `RecordingDataSource`).

**#2 FIXED 2026-08-03 — cross-tenant read closed.** `findLatestAnyScope` (no `organization_id`
predicate) was replaced by `findLatestOrganizationScope(connection, organizationId)`, whose query
carries `WHERE organization_id = ?` with the id bound at position 1. The three-step chain is now
(1) org+workspace → (2) org-level (`workspace_id IS NULL`) → (3) **newest snapshot for THIS org in any
workspace**. Step 3 previously crossed tenants; that was the whole bug, and the org-scoped
any-workspace lookup it should have been was simply missing. A doc-comment on the function records
that it must stay org-scoped and that an empty CRM is always the correct answer for a tenant with no
snapshot — another tenant's records never are. Only one call site existed (`resolveScope`), so the
replacement is total (`grep findLatestAnyScope` → no matches).
**PROOF LIMIT — read before trusting this:** the Kotlin lane is closed by build contention, so this
change is **source-verified only and has NOT been compiled or executed.** It needs (a) a compile,
and (b) the Postgres-backed regression test recommended by the audit — asserting that with
`localSnapshotFallbackEnabled=true` an org with no snapshot receives **nothing**, never another org's
`crm_sync_runs` scope. Do not close any security row on this until both exist.

**#3 FIXED 2026-08-03 — the CRM readiness gate silently skipped 5 suites and still exited 0.**
The five entries lacked the `../` prefix and pointed at `src/app/features/**`, which does not exist;
bun treated each unmatched path as a filter, ran nothing, and exited 0. All five now carry `../` and
resolve. **Verified by execution: the gate went from `178 tests across 23 files` to `215 tests across
28 files`, 0 fail.**
Fixing the gate immediately caught a real regression it had been blind to: `CrmPageKitPatterns.tsx`
(added by the sell-readiness swarm) was used by enough routes for the AST graph to discover it but was
absent from `crm-reusable-component-coverage.ts`, and registering it then demanded render/a11y
contracts it did not have. Both were added — the component is now registered (12 entries) and covered
by a real contract asserting the bulk-action bar announces its selection count via `role="status"`,
that in-flight refresh exposes `aria-busy`, that a zero selection renders nothing at all, and that
clearing selection fires its callback. That regression would have shipped invisibly under the old gate.

**#3 (original finding, for the record) — the gate silently skipped 5 suites and still exited 0.**
`apps/crm-app/src/app/package.json` `test:readiness` lists five paths that do not resolve from
`src/app` — they omit the `../` and point at `src/app/features/**`, which does not exist:
`features/crm-core/api.test.ts`, `features/crm-core/dev-auth.test.ts`,
`features/crm-core/workspace-writes-api.test.ts`,
`features/people/hooks/useCrmEnrichmentMutations.test.ts`,
`features/ops/pages/integrations-page-logic.test.ts`. Bun treats an unmatched path as a *filter*,
runs nothing for it, and **exits 0**. The run covers 23 of the 28 listed files.
The dropped `workspace-writes-api.test.ts` is the **only** cited proof for the payment-link rows
(`PRODUCTION_LAUNCH_CHECKLIST.md:34`). Rows resting on this gate: `PRODUCTION_LAUNCH_CHECKLIST.md:77`,
`CRM_TESTING_FINISH_CHECKLIST.md:14/:15/:35`, `CRM_SALES_READINESS_CHECKLIST.md:129`.
(The parity-test entry added earlier today *does* resolve — it carries the `../` prefix.)

**#4 `quality:crm-e2e`, `quality:crm-e2e-stack`, and `db:crm:smoke` have never existed as scripts.**
`git log -S` finds them in no `package.json`. Six green rows cite them, including
`CRM_SALES_READINESS_CHECKLIST.md:59`, a P0 sellable blocker. **Be fair about this one:** the
underlying gate is real — `scripts/quality/check-crm-end-to-end.mjs` supports exactly the documented
skip flags and emits `PASS crm e2e readiness` — so the 2026-07-25 run almost certainly happened via
the script directly. Verdict: correct gate, **unrunnable command name**; nobody can re-verify a P0 row
by following the checklist as written.

**#5 Env contract points the CRM data pipeline at a directory that does not exist.**
`launch/env/registry.mjs:2041-2043,2053-2055` resolves `crm-data-pipeline` env from
`services/crm-tool/data-pipeline/.env*`. `services/crm-tool/` has never existed; the real package is
`services/crm/crm-service/data-pipeline/`. A production Twilio credential placed at the documented
path would never load.

**#6 Mock proof presented as backend proof (partial).** `CRM_SALES_READINESS_CHECKLIST.md:74,:76`
close on Kotlin tests that use `RecordingDataSource` exclusively. The feature-exists claims are fine;
the *sub-claims* about atomic JSON preservation and global dedupe are mock-proved only.

**#7 (low) Sales-acceleration surfaces cited as CRM live only in a sandbox** —
`apps/app-shell-app/src/sandbox/src/pages/sales/`, not the CRM app. Does not block selling, and the
checklist concedes it at `:105-106`.

**Explicitly checked and SOUND** (do not re-litigate): `/backend/crm` live-Postgres serving with
fallback disabled — the `contacts=3638` figure is *not* stale, it is the count for sync run
`9da53c8e…`; the 7,391 live-table total spans other sync runs. Note `/backend/crm` is
snapshot-scoped, not a live-table read.

**Repo defects found in passing — none of these are checklist rows.**

| Defect | Where | State |
| --- | --- | --- |
| Silent branch data loss: `trueSteps`/`falseSteps` descended only for literal `type === "condition"`, but the persisted contract has three branching families (`condition`, `crm.control.if`, `creative.condition.*`). Every graph mutation overwrites `draft.stepsText` with the reserialized graph, and that is what save posts — triggers include **zoom** and **fit view**, not just editing. | `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx:614,654,986-998,1438` | **open** — latent only: DB readback shows 0 of 2 automations use the affected types |
| Operator-facing label states the App Shell builder has "no CRM save-back"; it writes, publishes, and restores against `/backend/crm/automations` | `apps/crm-app/src/features/growth/pages/AutomationsPage.tsx:61` | **open — false statement** |
| `start`/`start:ci` port-guard hardcodes `subappConfig.port` (3002) and ignores forwarded `--port` — silent false-positive against a foreign-checkout container, exits 0 | `scripts/dev/run-next-subapp.mjs` ~L1000-1019 | **open — proof-integrity trap** |
| `gradle` invoked with `timeout 300` against a build that takes 14m45s; can only ever leave truncated state | external session's harness | **open** — likely cause of the 2026-08-01 "0 tests executed" |
| Stale `.next/BUILD_ID` predates current Companies sources; unusable as a no-compile proof fallback | `apps/crm-app/src/app/.next/` | note only |
| Master index named this checkout `44ea73db…`; actual is `5ad7bfa3…`. Foreign mounts fragmented to three distinct checkouts. | this file, 2026-07-27 record | **corrected above** |
| **The entire enrichment backend is UNTRACKED** — `git status` reports `?? services/crm/crm-service/crm/enrichment/`, `git check-ignore` exits 1 (not ignored, simply never committed). One `git clean` deletes the backend of a shipped UI surface. | `services/crm/crm-service/crm/enrichment/` | **open — HIGH** |
| **Promotion gate is routed around at volume.** `crm_company_enrichment_results` = **10,006 rows** while `crm_enrichment_jobs` = **0** and `crm_enrichment_promotion_reviews` = **0**. The results table has no `job_id` column, and `/companies/{key}/enrichment/run/{provider}` writes it directly, bypassing the V281 orchestrator. Every company enrichment result in this database reached the table without passing the human approval gate. | `AirtableCrmFrontendController.kt:288`, `CrmCompanyEnrichmentRepository.kt:117-125` | **open — HIGH** |
| A currently-**active** automation holds a `definition_json` that fails this checkout's own persistence validation: `docker-automation-follow-up` uses step types `email` and `task`, neither in `allowedCoreStepTypes` (which has `send_email`, and no `task` at all). It would be rejected on its next save. | `crm_automations`, vs `CrmAutomationRuntime.kt:41-101,180` | **open** |
| ~~Seeded rows imitate publish output (draft parent + active version, argued from `updated_at` ordering).~~ **RETRACTED 2026-08-03.** The timestamp argument does not hold: `upsertAutomation` writes `updated_at` from the **client payload** (`parseInstant(automation.updatedAt) ?: now`), not from the server clock — so ordering proves nothing, and an ordinary later draft-save fully explains the draft/active state. **Do not re-open this as a trust concern.** The underlying row (conversation-tree L365) still stays open, but on the narrower ground that no *trigger-fired* execution row exists. | `crm_automations` | **retracted — was a false finding of this session** |
| **Client-controlled `updated_at`.** The retraction above exposes the real defect: `PostgresCrmAutomationRepository.kt:36` + `ON CONFLICT … updated_at = EXCLUDED.updated_at` lets a client back-date a write. Any freshness, audit, or last-write-wins reasoning on `crm_automations.updated_at` is unreliable. | `PostgresCrmAutomationRepository.kt:36` | **open** |
| `RecordingDataSource` is a `java.lang.reflect.Proxy` fake with no driver, no socket, no SQL execution. `PostgresCrmAutomationRepositoryTest` runs entirely against it, so every already-ticked row citing it as "backend/database proof" rests on **mock proof only**. | `services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/JdbcFakes.kt:215-221` | **open — proof-integrity** |
| `form_submitted` is a first-class, selectable, validated trigger that is **structurally dead**: `CrmAutomationTriggerService` implements only `onContactCreated`/`onContactUpdated`/`onSmsReplied`/`onEmailReplied`, and the real ingestion path (`LeadCaravanCrmForwarder`) has zero automation references. An automation built with "Form Submitted" never fires on a real submission. | `CrmAutomationTriggerService.kt`, `LeadCaravanCrmForwarder.kt` | **open** |
| Ambient `bun:test` shim types all members `any` and omits `mock`, shadowing the real `bun-types` for every CRM test file | `apps/crm-app/src/app/bun-test.d.ts` | **open — one-line fix** |
| **A git-TRACKED compiled JS bundle sits beside its own source and silently wins module resolution.** `src/next/createSubAppNextConfig` (44,788 bytes, Aug 2 12:59) next to `createSubAppNextConfig.ts` (Aug 3). Any **extensionless** import resolves to the bundle under both bun and node, so every edit to the `.ts` since Aug 2 is a **no-op for those importers**. The bundle also bakes `import.meta.url` to a *foreign checkout* (`59a2b3d0…`), and that foreign path was found inside CRM's own webpack cache — i.e. a build compiled a module out of another checkout. **CRM itself is safe**: it imports `@wa-aas/app-shell/next`, whose export map targets the `.ts`. **`apps/front-end` (×2) still imports extensionlessly and gets the stale bundle.** **Remediate in this order — reversing it breaks `apps/front-end`:** (1) convert `apps/front-end/next.config.ts` and `apps/front-end/src/app/next.config.ts` to `import { createSubAppNextConfig } from "@wa-aas/app-shell/next"` (matching the nine apps already migrated); (2) confirm no extensionless importer remains (`rg 'createSubAppNextConfig["\x27]' apps -g 'next.config.ts'` → empty); (3) only then `git rm` the tracked bundle; (4) clear `apps/*/.next/cache` so no build reuses a pack containing the foreign-checkout path. A concurrent session owns this migration — coordinate rather than racing it. | `apps/app-shell-app/platform/app-shell/src/next/createSubAppNextConfig` | **open — HIGH, silent no-op trap** |
| **Recursive `@wa-aas/*` node_modules symlink cycle.** Any directory walk without cycle detection is unbounded; under memory pressure this becomes a hard 500 (`ENOMEM: scandir` on a path nested through 6 chained `@wa-aas/*` packages). | `apps/crm-app/src/app/node_modules/@wa-aas/**` | **open — HIGH** |
| Orphaned version row: `crm_automation_versions` holds `crm-tree-e2e-1784242360725` with **no matching `crm_automations` parent**. Both version rows also have `published_at = created_at` to the microsecond. | `crm_automation_versions` | **open** — verified by left join |
| `onSmsReplied` / `onEmailReplied` are defined on the trigger service with **zero callers** — dead code presenting as wired capability | `CrmAutomationTriggerService.kt` | **open** |
| L210 cites `apps/crm-tool/scrolls/research/hugging-face-model-integration-recommendations.md` — the file does not exist, and `apps/crm-tool/**` has never existed in this checkout (same stale-path family as the 71 broken links fixed 2026-07-27) | `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:210` | **open — doc drift** |
| **Client-hydration defect blocks EVERY `/crm/*` route — ROOT CAUSE NOW CONFIRMED BY MEASUREMENT.** There **are** two React module instances in the CRM *client* bundle. Instrumenting `NormalModuleFactory.afterResolve` logged 904 `react*` resolutions and the split is by **issuer, not layer** (both sides are `app-pages-browser`): every first-party `.ts`/`.tsx` (`ClientRoot.tsx`, `crm_components/*`, `experience-sdk`, all of `mirrored-components/**`) resolves to plain npm `react/index.js` (195 + 230 jsx-dev-runtime), while every pre-compiled `node_modules/*.js` resolves to `next/dist/compiled/react` (302 + 91). **`react-dom` always gets Next's copy** — so the renderer installs the dispatcher on one React while first-party components hold the other. Null dispatcher, every route, regardless of imports. This is why "only one React on disk" was true but irrelevant, and why a zero-import probe still crashed. **Aliasing does NOT fix it**: pinning `react$`/`react-dom$`/jsx-runtimes on the top-level client `resolve.alias` left 120 first-party resolutions on npm React. Which rule causes the split is **SUSPECTED not confirmed** (the dev-only react-refresh rule's `exclude` correlates 1:1, but webpack `cleverMerge`s rule-level `resolve`, and if that alone were the cause every Next 16 dev app would crash). | measured; see `.agents/reports/evidence-and-runs/crm-react-dispatcher-root-cause-2026-08-03/` | **open — HIGH; root cause known, fix not found, and NOT fixable by aliases** |
| **SECOND REFUTED FIX — `resolve.alias` cannot reach this bug. Reproduced independently.** A client-only, applied-last, exact-match (`$`) alias set pinning `react`, `react-dom`, `react-dom/client`, `react/jsx-runtime`, `react/jsx-dev-runtime` to `next/dist/compiled/react*` was added to the shared config and tested properly: `.next` deleted, cold dev server (`Ready in 13.0s`), route warmed (HTTP 200 in 0.46s), then a headless-chromium probe → **still `hydrationHookError: true`**, `Cannot read properties of null (reading 'useContext')`. This reproduces an earlier agent's identical negative from a different direction, so treat it as settled: **the split is not reachable via `resolve.alias`.** The attempt was **fully reverted** (an ineffective change that looks like a fix is worse than none); a `TRIED AND FAILED` note is left in `createSubAppNextConfig.ts` at the site so it is not re-attempted. **Next experiment must instrument which `resolveOptions` each first-party module is resolved under — not add aliases.** Prime suspect: Next's rule-scoped `resolve` for `issuerLayer: appPagesBrowser` (`webpack-config.js` ~1330, `test: aliasCodeConditionTest`) replacing rather than merging alias, or first-party modules never matching that rule. | shared config | **open** |
| **REFUTED hypothesis, recorded so it is not retried:** that the unguarded `issuerLayer:"rsc"` resolve rule leaked RSC-vendored React into the client graph. Measurement: **0 of 904** client-compiler resolutions hit `route-modules/app-page/vendored/rsc/*`. **Now refuted END-TO-END as well:** after the config-load fix landed, CRM's real config was confirmed loading (`Ready in 13.4s`, zero `MODULE_NOT_FOUND`), so the `isServer` guard was live in the browser run — and a headless-chromium probe of `/crm/companies` still returned `hydrationHookError: true` with `Cannot read properties of null (reading 'useContext')`. The guard is correct hygiene (it matches the sibling plugin's long-standing guard) and is being kept, but it is **not** this bug. Evidence: `.agents/reports/evidence-and-runs/crm-hydration-verify-2026-08-03/`. **Method note for the next attempt: `curl` cannot answer this question** — the SSR HTML returns HTTP 200 with zero error markers even when hydration fails; you must execute JS in a browser. | `createSubAppNextConfig.ts` rsc rule | **hypothesis dead — do not re-chase** |
| **FIXED 2026-08-03 — `next dev` now loads CRM's real config.** Root cause: **three import forms exist in this repo and only one is correct.** (1) `@wa-aas/app-shell/next` — works under `bun run build` but breaks `next dev`, because `next-config-ts` rewrites the bare specifier into a relative **extensionless** require evaluated from the wrong directory. (2) `../…/createSubAppNextConfig` with **no extension** (still used by `apps/front-end` ×2) — silently resolves to the git-tracked Aug-2 bundle. (3) `../…/createSubAppNextConfig.ts` — **explicit relative path WITH the extension**: cannot hit the bundle, not subject to the specifier rewrite. `apps/creative-app` already used form 3, so this was adopting an in-repo precedent rather than inventing one. CRM switched from form 1 to form 3. **Verified twice on clean runs: `✓ Ready in 20.6s` and `✓ Ready in 13.4s`, zero `MODULE_NOT_FOUND`.** All three forms are documented in a comment on the import so nobody "tidies" it back to a package specifier — that would look like a cleanup and silently re-break dev. **Consequence: every config-level fix (the `resolve.modules` walk-up, the `isServer` guard, and whatever fixes the dual-React split) was previously INERT for CRM under dev and can now actually be tested.** | `apps/crm-app/src/app/next.config.ts` | **FIXED — but see the still-open bundle row: `apps/front-end` remains on form 2** |
| ~~**`next dev` cannot load CRM's config at all, and silently falls back to the stale bundle.**~~ *(original finding, superseded by the fix above)* `apps/crm-app/src/app/next.config.ts` imports `@wa-aas/app-shell/next`; `next-config-ts` rewrites that to a relative **extensionless** require evaluated from the wrong directory → `MODULE_NOT_FOUND` (reproduced twice). Where it does resolve, extensionless lands on the git-tracked Aug-2 bundle. **Verified: the bundle contains the UNGUARDED rule while the `.ts` contains the guard — the two have diverged.** Consequence: **edits to `createSubAppNextConfig.ts` are inert for CRM under `next dev`.** Note this also qualifies the earlier `resolve.modules` fix — that was verified via `bun run build`, which takes a different path than `next dev`. **Deleting the bundle is not sufficient; it is currently load-bearing.** | `apps/crm-app/src/app/next.config.ts`, `…/src/next/createSubAppNextConfig` | **open — HIGH, blocks testing any config-level fix** |
| **`resolve.modules` override dropped the `node_modules` walk-up, breaking clean-cache builds for ALL subapps.** The array held three absolute dirs plus `...(config.resolve?.modules ?? [])`, which contributes nothing — so enhanced-resolve did **zero** parent-directory search, and any transitive dep not physically hoisted into those three dirs was unresolvable cold (reproduced with `@radix-ui/react-slot`). Prior "successful" dev compiles were stale-cache luck. | real path `apps/app-shell-app/platform/app-shell/src/next/createSubAppNextConfig.ts` (reached via the `libraries/platform` symlink) | **FIXED 2026-08-03** — appended the relative `"node_modules"` after the pinned absolute roots, inside the file's existing `unique()`. Ordering is deliberate: pinned roots first keep singletons (react, solid-js) on one physical copy; walk-up last is fallback only. **Verified under the condition the bug requires:** `rm -rf .next` then `bun run --cwd apps/crm-app build` → **exit 0, zero `Module not found`**. Comment added explaining the line is load-bearing, since its absence reads like dead config. |
| **Second untracked CRM backend directory.** `CrmInvoiceInboundIntake.kt` and `CrmInvoiceUploadIntake.kt` are `??` in `git status` — shipped, routed, tested code one `git clean` from deletion. Same pattern as the enrichment backend; two independent occurrences make this systemic. | `services/crm/crm-service/crm/invoices/` | **open — HIGH** |
| `restoreVersion` writes **no version row and no run row**, so who-restored-what is never persisted anywhere — version history cannot attribute restores | `PostgresCrmAutomationRepository.kt:243-293` | **open** |
| `publishAutomation` forces `status="active"` on **every** published version row, so `status` cannot distinguish the current live version from a historical one | `crm_automation_versions` | **open — blocks a true "Live" label** |
| Automation-level `contactsEntered`/`contactsCompleted` are hardcoded seed values feeding real completion-rate and throughput maths | `mock-automations.ts:89` → `automationWorkspace.ts:105-171` | **open** |

**Correction to a defect this index previously recorded as open.**

The 2026-07-27 entry "Promotion-review UI POSTs to routes no controller implements" **does not reproduce in
this checkout, and the reason it does not is itself the more serious defect.** The controller exists:
`services/crm/crm-service/crm/enrichment/CrmEnrichmentJobController.kt` declares `@Controller("/backend/crm")`
at `:24` with `@Post("/enrichment/promotion-reviews/{reviewId}/decision")` at `:101` and `.../apply` at `:110` —
an exact match for the frontend POSTs at `useCrmEnrichmentMutations.ts:217,229`. It is compiled:
`services/chat/chat-gateway/build.gradle.kts:225-232` adds `../../crm/crm-service` to `kotlin.srcDirs`
alongside five sibling service roots. Full chain present through service → repository → access gate.

- **Root cause of the false claim: grep scope.** The original audit searched only
  `services/chat/chat-gateway/src/main/kotlin` and never looked at the five extra `srcDirs`.
  **Standing rule: any "no controller implements X" claim in this repo must grep all six source roots.**
- **But the original claim is still true everywhere else** — that directory is untracked (see the defects
  table above), so any other checkout genuinely has the dead route exactly as described. Both observations
  are correct; committing the directory is what reconciles them.
- Proof lane: **source-only**. No HTTP 200 was observed — the runtime lane is closed. DI classpath resolution
  for `AirtableCrmFrontendAccessService` (an App-Shell Gradle *project* dep, not a srcDir) is PLAUSIBLE,
  not CONFIRMED.

### Session close-out (2026-07-27)

Three waves ran; the run was stopped here by the requester, not by exhaustion.

- **27 boxes closed by this swarm** (wave 1: 1, wave 2: 8, wave 3: 18) across nine child
  checklists, every one gated by an independent verifier. A further 10 rows on
  `leadcarvan-crm-contact-sync` closed the same day but belong to a **different concurrent
  session** (`green-pm-w3`) and are not this swarm's work.
- Measured totals moved `1019/2312` → `1060/2315`. The denominator changed because
  `crm-components.md` was rebuilt against the filesystem (75 → 88 rows).
- **Yield rose 18x across the three waves** (1 → 8 → 18 flips) with no change to the safety
  rails. Two ordering corrections caused it: rank checklists by *implementable density*
  rather than fewest-open (fewest-open selects files whose residue is pure gates), and let
  agents mark bullets **already-done** instead of forcing every non-implementable row into
  "deferred", where shipped-but-unticked work was being silently discarded.

**Repo defects found in passing — none of these were checklist rows:**

| Defect | Where | State |
| --- | --- | --- |
| All 71 rows linked to a path that never existed | `crm-components.md` → `apps/crm-tool/**` | **fixed** (rebuilt, 79 files / 5 roots) |
| Non-idempotent webhook reconciliation — duplicate `payment_failed` per provider retry, all 5 providers | `CrmInvoiceService` FAILED branch | **fixed** + regression test |
| `list`/`reap` blind to every checklist lock (dotfile glob bug) | `.agents/models/claude/green-lock.sh` | **fixed**; 62 orphaned locks reaped |
| Quality script unrunnable, aborted at line 10 | `check-crm-launch-readiness.mjs` | **repaired**; gate now runs, returns ok:false |
| Promotion-review UI POSTs to routes no controller implements | `useCrmEnrichmentMutations.ts:217,229`; table V281 exists | **open — needs ADR** |
| Checklist names migration V219; shipped as V231 | `crm-customer-invoicing-checklist.md` | corrected in evidence |
| Byte-identical duplicate spec files (matching md5) | two `crm-launch.spec.ts` copies | dedup candidate |

**What still blocks the remainder,** in the order it costs:

1. The former generator-stub inflation is normalized: 211 converted inventory/history/caveat bullets no longer count as tasks and did not become green; the remaining strict task markers stay open.
2. Browser/HTTP proof needs a this-checkout container stack; the running one mounts a
   foreign checkout. Deliberately left alone this session.
3. React-component tests need cross-package resolution fixed for `crm_components/` and
   `design_system/base/mirrored-components/`.
4. Contact enrichment is credential-gated end to end (Twilio, email verification,
   compliance approval) — 0 of 8 rows closable without those.

## Historical Sweep Counts (2026-07-25)

This broad-corpus sweep is historical context, not the current linked-child ledger above.

| Bucket | Files | Done/Total | Open | Burn-down treatment |
| --- | ---: | ---: | ---: | --- |
| CRM-owned active checklists | 23 | 481/866 | 385 | Primary source; `CRM_FINAL_CHECKLIST.md` duplicates 140 of these rows. |
| CRM UI/UX sublane | 7 | 125/555 | 430 | Parallel design/UX burn-down; fold P0 rows into launch work as needed. |
| Global CRM-named checklists | 31 | 455/1600 | 1145 | Source, report, and execution follow-up pool; selected rows roll into the external-dependency section below. |
| Generated design-system CRM inventories | 4 | 107/123 | 16 | Do not copy generated rows here; refresh via owner scripts. |
| Legacy CRM checklists | 6 | 74/462 | 388 | Historical only unless an active checklist links a row back. |
| Cross-app CRM references | 360 | 5715/14965 | 9250 | Dependency pool; do not treat every mention as CRM-owned work. |

Historical CRM-owned active work excluding the stale duplicate roll-up:
`481/726` checkbox rows complete, `245` open, before counting the UI/UX sublane.

## P1 Core Capability

These rows make CRM useful beyond first launch. They are not substitutes for P3
runtime and launch proof.

| Source | Done/Total | Open | Burn-down row |
| --- | ---: | ---: | --- |
| [CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md](./CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md) | 26/27 | 1 | End-to-end Micronaut/Testcontainers glue proof only; attachment ids closed 2026-07-27. |
| [CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md](./CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md) | 17/25 | 8 | Credentialed provider execution, live UI render proof, and approved enrichment pilots. |
| [CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md](./CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md) | 25/58 | 33 | HTTP/UI/DB/provider/optimizer-apply runtime proof for conversation-tree automation. |
| [CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md](./CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md) | 9/34 | 25 | Backend execution runtime and live endpoint/DB/browser gates. |
| [crm-builders-workflows-checklist-2026-07-10.md](./crm-builders-workflows-checklist-2026-07-10.md) | 6/13 | 7 | Renderer parity, workflow editor ownership decision/ADR, telemetry, smart-list persistence, and form runtime proof. |
| [crm-customer-invoicing-checklist.md](./crm-customer-invoicing-checklist.md) | 7/8 | 1 | Closed 2026-07-27 except inbound intake (the `upload` half of that bullet does not exist). Migration is **V231**, not the V219 named in the row text. |
| [crm-companies-niche-meddpicc-review-2026-07-21.md](./crm-companies-niche-meddpicc-review-2026-07-21.md) | 11/12 | 1 | Rendered Companies surface proof in wide/narrow/light/dark contexts. |
| [crm-page-ownership-review-2026-07-16.md](./crm-page-ownership-review-2026-07-16.md) | 28/29 | 1 | Remove compatibility routes after telemetry crosses the threshold. |

### P1 Burn-down

- [ ] Close the remaining document-delivery proof row; do not mark complete from compile or unit proof alone if the E2E lane is still missing.
- [ ] Execute at least one credentialed contact-enrichment provider path in staging and prove the backend write plus CRM UI render.
- [ ] Prove workflow-builder save/publish/version/restore/dry-run/run-history against the running CRM backend and database.
- [ ] Preserve the completed shared workflow-contract mapping; add canvas/save parity tests, decide editor ownership, and record the decision as an ADR before changing the large production workflow renderer.
- [ ] Prove conversation-tree import, dry-run, publish, optimizer review, and rollback against backend HTTP, browser UI, direct DB, and provider lanes.
- [ ] Complete customer-invoice upload intake and resolve the current invoice Kotlin execution blocker; the persistence, webhook, CRM UI, email, and prior Kotlin proof remain historical evidence, not proof that the focused current run executed.
- [ ] Capture the Companies/MEDDPICC rendering proof and link it to the implementation checklist.
- [ ] Retire CRM compatibility routes only after production telemetry and owner acceptance are recorded.

## P2 Hygiene, Design System, And Local Mechanics

These rows keep the app maintainable. Schedule them with nearby work unless a
P1 or P3 row depends on them.

| Source | Done/Total | Open | Burn-down row |
| --- | ---: | ---: | --- |
| [CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md](./CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md) | 105/105 | 0 | Closed; retain as dependency/frame/search proof. |
| [CRM_LEAD_ROUTING_AVAILABILITY_RESOLVER_CHECKLIST_2026-06-21.md](./CRM_LEAD_ROUTING_AVAILABILITY_RESOLVER_CHECKLIST_2026-06-21.md) | 14/14 | 0 | Closed; retain as sales-pipeline availability proof. |
| [crm-pipeline-product-review-2026-07-17.md](./crm-pipeline-product-review-2026-07-17.md) | 7/7 | 0 | Closed review; implementation continues in the global pipeline checklist. |
| [DOCKER_CRM_CHECKLIST.md](./DOCKER_CRM_CHECKLIST.md) | 20/25 | 5 | Local Docker/frontend runtime mechanics. 2026-08-03: focused-check and Flyway-rename-review rows closed with evidence; the 5 open rows are all container-runtime proof, blocked by the foreign-checkout blocker (now four distinct foreign trees, not one) and by hardcoded `container_name:` + shared `wa-aas-dev:latest` making a parallel this-checkout stack destructive. |
| [CRM_DS_GAP_CLOSURE_2026-07-11.md](./CRM_DS_GAP_CLOSURE_2026-07-11.md) | 3/7 | 4 | Hand-rolled button tail, CRM token ladder, command-bar chrome, Tailwind source coverage, and visual check. 2026-08-03: 26 buttons migrated to DS `<Button>` across documents/decks/research; the Tailwind emission gap was root-caused to a missing `@source` for `apps/app-shell-app/shell_components/**` (where `@wa-aas/ui-kit/primitives` resolves) and fixed. **Hazard: that fix lives in `apps/crm-app/src/style/tailwind.css`, which is UNTRACKED (`??`) — a `git clean` from a concurrent lane would erase it silently.** **Wave 2 (4 shards): raw `<button>` 175 → 93, 82 migrated / 64 documented-left; `type="button"` closed across scope. No box flipped — all 4 rows are browser-gated. `check-handrolled-buttons` shows crm-app NOT in the regression list; its exit-1 is other lanes (chat-app +69, app-shell +27, PM +27). Full wave record in the child checklist.** |
| [crm-components.md](./crm-components.md) | 87/88 | 1 | Component ownership and coverage inventory. Rebuilt from the filesystem 2026-07-27: all 71 prior links were broken (pointed at nonexistent `apps/crm-tool/**`); now 79 files across 5 roots. Remaining open row: keyboard/responsive/forced-colors/reduced-motion verification — reduced-motion and forced-colors pass on static test evidence, keyboard fails on 6 concrete `lint:apps:a11y` findings (needs fixing, then render proof this checkout can't produce; CRM subapp down, `ECONNREFUSED :3013`). |
| [crm-tool.md](./crm-tool.md) | 20/20 | 0 | Closed 2026-08-03. Visual parity was proved **by construction, not by screenshot**: every migrated token is byte-exact (25/40 type-size and 4/7 radius steps alias DS primitives with a 7/7 regression test; the ~70 remaining app-scoped properties were wrapped verbatim by `tokenize-app-css.mjs`; the 3 hand-repointed color fallbacks resolve identically in both themes). Bounded set for any future screenshot pass: the 15 type + 3 radius untouched steps and those 3 fallbacks. |

### P2 Burn-down

- [ ] Finish local Docker/frontend-runtime rows only when they unblock P3 runtime proof or local developer reliability.
- [ ] Finish the CRM design-system gap closure with targeted per-button review, token ladder mapping, command-bar primitive audit, Tailwind source coverage, and visual proof.
- [ ] Refresh generated design-system CRM inventories through their owner scripts instead of hand-editing by-source checklists.
- [ ] Close `crm-components.md` ownership, UI migration candidate, and Storybook/API/a11y coverage rows.
- [ ] Close `crm-tool.md` remaining visual parity and tokenization verification rows.

## P3 Ship Blockers

Demoted from P0 to P3 on 2026-08-03 by owner decision — sequenced after P1
capability and P2 hygiene work. These rows still gate calling CRM complete or
production-sell-ready; what changed is order, not significance.

Keep proof lanes separate: source/test, local runtime, backend/API, database
readback, browser, staging, and public/production proof are not interchangeable.

| Source | Done/Total | Open | Burn-down row |
| --- | ---: | ---: | --- |
| [PRODUCTION_LAUNCH_CHECKLIST.md](./PRODUCTION_LAUNCH_CHECKLIST.md) | 25/54 | 29 | Public URL, checkout/payment provider, live write, onboarding, observability, route smoke, and full App Shell build/types. |
| [CRM_RUNTIME_COMPLETION_CHECKLIST.md](./CRM_RUNTIME_COMPLETION_CHECKLIST.md) | 52/52 | 0 | Re-prove backend health, `/backend/session/check`, `/backend/crm`, row counts, authenticated read/write smoke, and `quality:crm-e2e`. |
| [CRM_SALES_READINESS_CHECKLIST.md](./CRM_SALES_READINESS_CHECKLIST.md) | 37/55 | 18 | Confirm sales-ready frontend/runtime proof after production launch gates are green. |
| [CRM_TESTING_FINISH_CHECKLIST.md](./CRM_TESTING_FINISH_CHECKLIST.md) | 6/70 | 64 | Complete staging stack, invoice Kotlin execution, full App Shell build/types, no-skip `quality:crm-e2e`, review queue, provider, and evidence rows. |
| [CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md](./CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md) | 31/31 | 0 | Quiet-mount chat-gateway Kotlin/shadowJar proof recorded 2026-07-25. |
| [QUALITY_GATES.md](./QUALITY_GATES.md) | reference | 0 | Acceptance definition for the blocking gates above. |

### P3 Burn-down

- [x] Stand up the correct checkout runtime before claiming browser/API proof; verify Docker/container mounts point at this checkout, not an older bind mount.
  - Evidence: 2026-07-25 `wa-aas-backend`, `wa-aas-app-shell`, and `wa-aas-crm` were recreated from this checkout; `docker inspect` confirmed the checkout bind mount for each. Backend health and direct CRM browser proof are current-checkout proof. The production App Shell generated-artifact failure remains separately open below and is not conflated with this mount gate.
- [x] Run the CRM runtime re-proof set from `CRM_RUNTIME_COMPLETION_CHECKLIST.md`: backend health, unauthenticated and authenticated `/backend/session/check`, `/backend/crm`, CRM table row counts, read smoke, write/delete smoke.
  - Evidence: 2026-07-25 isolated current-checkout backend on `http://127.0.0.1:18080` returned liveness/readiness `200`, unauthenticated session/CRM `401`, authenticated session `200`, authenticated `/backend/crm` `200` with `contacts=3638`, `companies=12228`, `properties=759`, `offers=107`; Docker data checks passed all 19 required families; authenticated contact create/read/delete each returned `200`.
- [x] Run `bun run quality:crm-e2e` without endpoint, Docker-data, service, command, or auth-smoke skips and record the final PASS/FAIL in the runtime checklist.
  - Evidence: 2026-07-25 `CRM_E2E_JS_RUNTIME=/usr/bin/node bun run --cwd launch quality:crm-e2e -- --backend-origin http://127.0.0.1:18080 --shell-origin http://127.0.0.1:3000` passed all endpoint, service smoke, service command, Docker data, authenticated read, and authenticated create/read/delete checks with no skip flags. The explicit Node child runtime is required on this host because the Bun executable path is not spawnable from nested checks.
- [ ] Run the staging-capable release gate set from `CRM_TESTING_FINISH_CHECKLIST.md`: `quality:production`/`build:ci`, authenticated `/backend/crm*`, review queue, service-run dispatch, and staging DTO validation.
- [ ] Close `PRODUCTION_LAUNCH_CHECKLIST.md` rows for payment provider decision, checkout callbacks, onboarding, production env/DNS/TLS/session settings, live write proof, and observability/runbook evidence.
- [ ] Close `CRM_SALES_READINESS_CHECKLIST.md` only after launch/runtime/test proof is current, not from source inspection alone.
- [x] Re-run chat-gateway Kotlin compile for `CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md` using the documented restricted Gradle profile or a quiet mount.
  - Evidence: 2026-07-25 quiet-mount `./gradlew --no-daemon --max-workers=2 -Pksp.useKSP2=false ... shadowJar` completed `BUILD SUCCESSFUL` after compiling the current gateway source and packaging `chat-gateway-0.1-all.jar`; focused `tech-service:compileKotlin` also passed.

## UI/UX Sublane

The UI/UX sublane is owned by CRM, but it is a parallel design burn-down. Pull
only the rows that block the current P1/P3 effort into implementation work.

| Source | Done/Total | Open | Notes |
| --- | ---: | ---: | --- |
| [ui-ux/p0-need-to-have-checklist.md](./ui-ux/p0-need-to-have-checklist.md) | 13/68 | 55 | Truthful route/data states, core navigation, dashboard, accessibility, and verification. |
| [ui-ux/p1-nice-to-have-checklist.md](./ui-ux/p1-nice-to-have-checklist.md) | 0/76 | 76 | Page patterns, list controls, density, field help, token audit, component gallery. |
| [ui-ux/p2-interesting-to-have-checklist.md](./ui-ux/p2-interesting-to-have-checklist.md) | 0/70 | 70 | Exploratory CRM differentiators. |
| [ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md](./ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md) | 78/123 | 45 | Custom-fields builder completion. |
| [ui-ux/crm-loading-experience-fix-checklist.md](./ui-ux/crm-loading-experience-fix-checklist.md) | 19/26 | 7 | Typecheck re-proved 2026-07-27. Browser proof + launch readiness remain; `check-crm-launch-readiness.mjs` was repaired (it aborted at line 10) but still returns ok:false. |
| [ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md](./ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md) | 26/28 | 2 | Route manifest, registry, saved-view tests, render proof, backend deploy. |
| [ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md](./ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md) | 12/164 | 152 | Large design checklist; browser/runtime, accessible previous/next navigation, and shortcut behavior remain open. |

## Global CRM-Named Sources

The global lane contains CRM-specific execution lists and report-conversion
checklists. Treat these as source inputs. Move only the still-current work into
the P1/P2/P3 rows above or burn them down in their own file when selected.

| Source | Done/Total | Open | Treatment |
| --- | ---: | ---: | --- |
| [.agents/Scrolls/checklists/backend-hydration-port-crm-app-2026-07-21.md](../../../../../Scrolls/checklists/backend-hydration-port-crm-app-2026-07-21.md) | 56/57 | 1 | P2/P3 runtime dependency; close if current hydration proof still matches. |
| [.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md](../../../../../Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md) | 255/331 | 76 | P1 Companies Account Play implementation lane. |
| [.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md](../../../../../Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md) | 66/202 | 136 | P1 pipeline lane; full App Shell build/types, navigation/shortcut tests, keyboard, authenticated runtime, and browser proof remain open. |
| [.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md](../../../../../Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md) | 9/130 | 121 | P1 route disposition execution; authenticated App Shell browser/runtime and permanent workflow ownership/architecture adoption remain open. |
| [.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md) | 20/22 | 2 | Source/build wiring is green; live browser/API/database provenance and the remaining verifier recheck stay open. |
| [.agents/Scrolls/checklists/LIVE_CRM_POSTGRES_TABLES_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LIVE_CRM_POSTGRES_TABLES_CHECKLIST_2026-07-23.md) | 0/5 | 5 | Five actionable report-conversion tasks remain; table inventory/history bullets are context, not green tasks. |
| [.agents/Scrolls/checklists/LIVE_CRM_AIRTABLE_FIELDS_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LIVE_CRM_AIRTABLE_FIELDS_CHECKLIST_2026-07-23.md) | 0/6 | 6 | Six actionable migration/data-field tasks remain; field inventory/history bullets are context, not green tasks. |
| [.agents/Scrolls/checklists/CRM_PRODUCTION_READINESS_PLAN_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/CRM_PRODUCTION_READINESS_PLAN_CHECKLIST_2026-07-23.md) | 0/14 | 14 | Fourteen actionable P3 launch/report tasks remain; inventory/history/caveat bullets are context, not green tasks. |
| [.agents/Scrolls/checklists/CRM_PRODUCTION_READINESS_ASSESSMENT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/CRM_PRODUCTION_READINESS_ASSESSMENT_CHECKLIST_2026-07-23.md) | 0/14 | 14 | Fourteen actionable P3 assessment/report tasks remain; inventory/history/caveat bullets are context, not green tasks. |
| [.agents/Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md](../../../../../Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md) | 15/27 | 12 | Cross-app styling parity; P2 unless a shared-frame regression blocks CRM. |
| Other 2026-07-23 `CRM_*_CHECKLIST` report-conversion files | 0/various | many | Review only when selecting that report; do not bulk-copy into this master. |

## Cross-App CRM Dependencies To Watch

- [ ] Project Management workflow dry-runs must not leak CRM refs or comments; see `PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`.
- [ ] Customer Success still needs CRM/company/project/chat/finance ingestion and expansion-signal inputs where noted in its feature-gap checklist.
- [ ] Legal document routes must continue to treat CRM as the document/signing artifact owner.
- [ ] Shared App Shell workflow-builder canvas work must keep `/backend/crm/automations` as the save/publish/version/restore/run-history source of truth.
- [ ] RBAC/RLS hardening must cover CRM route access, `crm:read`/`crm:view` compatibility, tenant ownership, and post-V121 CRM tables.
- [ ] Repo routing and full-GA waves must prove CRM public route, compatibility route retirement, and current-checkout browser/runtime behavior before closure.
- [ ] Launchpad/all-apps load checklists must not claim CRM load proof from a source-only build or a wrong-checkout container.

## Legacy, Generated, And Superseded

- [x] Keep [CRM_FINAL_CHECKLIST.md](./CRM_FINAL_CHECKLIST.md) as history only; do not burn down its 140 duplicate stale rows directly.
- [x] Keep `legacy/` files as historical context unless an active checklist links a row back.
- [x] Keep generated design-system/by-source files machine-owned:
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/crm-components.md`
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/crm-tool.md`
  - `tool/landing-page-design-system-inventory/checklists/app-pages/apps/crm-tool.md`
  - `.agents/Scrolls/checklists/by-source/design_system/base/APP_COMPONENT_CHECKLISTS.md`
  - Evidence: the historical duplicate and legacy lanes were preserved, and `bun run checklists:refresh` regenerated the machine-owned RYG indexes without hand-editing generated by-source files.

## Suggested Burn-down Order

1. P1 near-closed rows: document delivery, contact enrichment staging proof, Companies/MEDDPICC render proof, page-ownership telemetry removal.
2. P1 large capability lanes: workflow builder ownership/ADR and renderer parity, conversation-tree optimizer, remaining invoice upload intake, and pipeline improvement.
3. P2 hygiene: Docker mechanics, design-system gaps, component inventory, CSS/token parity, generated inventory refresh.
4. P3 runtime re-proof: correct checkout mount, backend/session/CRM payload, DB counts, authenticated read/write, no-skip `quality:crm-e2e`.
5. P3 launch/testing: staging stack, production env, payment/checkout, onboarding, observability, runbook, public/browser proof.
6. P3 Kotlin/invoice proof: resolve the current invoice-intake compile blocker and execute the focused Kotlin tests; retain the closed generation checklist as historical proof only.
