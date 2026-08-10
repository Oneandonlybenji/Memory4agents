# CRM Companies, Niche, And MEDDPICC Review - 2026-07-21

Goal: inspect the canonical CRM Companies surface, company-enrichment tooling,
solar niche material, and repo-owned company-research documents, then produce a
prioritized report for a higher-density account workspace that links companies,
niches, offers, assigned teams, and multiple MEDDPICC decision makers.

- [x] Read repository, Codex workflow, checklist, CRM ownership, SaaS review, and report-placement instructions.
- [x] Confirm the canonical `/crm/companies` route and owning modules.
- [x] Inventory the Companies page data, controls, states, and existing company-detail handoff.
- [x] Inventory company-enrichment scripts, provider/runtime seams, and persisted result surfaces.
- [x] Inventory the solar niche Markdown corpus and company-research document registry.
- [x] Map current company, niche, offer, team, contact, and MEDDPICC relationships and identify persistence gaps.
- [ ] Inspect the rendered Companies surface in wide, narrow, light, and dark contexts where runtime access permits.
  - **Attempted twice on 2026-08-03; DEFERRED — and the second attempt found a real runtime
    regression rather than an environment limit.** The first attempt died to CPU starvation
    (`/proc/loadavg` ~100). The retry ran at load 11-25, the dev server started, and
    `/crm/companies` returned **HTTP 200** after a ~4.3 min cold compile — so the route is reachable.
    **The page then crashed client-side before rendering:** `Invalid hook call … you might have more
    than one copy of React in the same app` at `src/next/ClientRoot.tsx:173`. The app's own error
    boundary (`src/app/error.next.tsx`) *also* failed to render, one frame deeper, inside
    `design_system/base/mirrored-components/apps/app-shell-app/shell_components/button.tsx` →
    `app-shell-app/platform/experience-sdk/src/react.tsx`.
  - **Stale build cache was explicitly excluded as the cause.** On-disk `apps/crm-app/.next` was found
    mixed-vintage (directory mtime Aug 3 11:52, `BUILD_ID`/manifests Aug 2 19:19). The server was
    killed, no other process or lock held the directory, it was `rm -rf`'d, and one clean cold rebuild
    was run — **the identical crash reproduced.** So this is a real regression, not cache rot.
  - **Escalation worth noting: this is the `mirrored-components` cross-package resolution defect,
    previously scoped as "React-component tests cannot resolve imports." It is now also breaking
    runtime hydration.** It fires pre-fetch (unrelated to the deliberate closed-port backend target)
    and lives in the catch-all `[[...path]]` wrapper that every `/crm/*` route renders through — so it
    plausibly blocks local-dev browser proof of **any** CRM surface, not just Companies. That wider
    claim is a hypothesis; it was not re-verified on a second route.
  - Niche + MEDDPICC columns were **not** confirmed visible in any capture — the table never rendered,
    so no column state was reachable. (Both are `always: false`, hidden behind the `Columns3` picker;
    any future attempt must toggle them or the artifacts will not evidence this row.)
  - Evidence: `.agents/reports/evidence-and-runs/crm-companies-hydration-failure-2026-08-03/` —
    `README.md`, four screenshots (wide/narrow × light/dark, all showing the Next dev error overlay),
    `console-log-2026-08-03.txt`, `capture-results-2026-08-03.json`, and `companies_capture.mjs` for
    reproduction. Proof lane: local-dev, this checkout (`5ad7bfa3…`), port 3902. Not deployed-stack proof.
  - Side effect for other lanes: this session **deleted and cold-rebuilt** `apps/crm-app/.next`.
  - **Third attempt, same day — a leading theory was DISPROVEN and a larger defect found. Read this
    before attempting a fix.**
    - **Disproven: "two React instances via divergent symlink paths."** A throwaway probe route
      (`"use client"`, a single `useState`, **zero** other imports — a static route, so it bypasses
      `ClientRoot`, `Button`, and `experience-sdk` entirely) **crashed identically**. Grepping the
      compiled dev bundle found exactly **one** react module registration
      (`react@19.2.4/node_modules/react/index.js`) with no duplicate paths and no `rsc`/`ssr` react
      leaking into the client chunk. One React, still an invalid hook call — so the dual-instance
      theory is dead, and so is blaming the concurrent lane's WIP `Button`/`experience-sdk`/`ClientRoot`
      edits.
    - **The prescribed fix was already in place.** `libraries/platform/app-shell/src/next/createSubAppNextConfig.ts`
      already overrides `resolve.modules` to absolute dirs, so every importer gets the same pinned
      directory regardless of the symlink path it arrived by. Note `resolve.symlinks: false` would have
      **created** duplication here, not fixed it — correctly not applied.
    - **Confirms the repo-wide hypothesis:** `/crm/workflows` fails **identically** to `/crm/companies`
      (same console error, same boundary fallback). The defect blocks every `/crm/*` route.
    - The trial `react`/`react-dom` alias was **fully reverted** (net-zero; verified by `git diff`)
      because it could not be verified and its mechanism had been disproven. The probe route was deleted.
    - **Actual root cause remains UNKNOWN.** The symptom is react-dom's client renderer never installing
      a hooks dispatcher before the singleton React's hooks run (`Cannot read properties of null
      (reading 'useContext')`). Do not treat the dual-instance theory as live.
  - **Blocked behind a bigger, shared defect — fix that first.** A clean-cache rebuild (needed so
    stale-cache masking cannot hide the result) fails *before reaching any route* with
    `Module not found: Can't resolve '@radix-ui/react-slot'`. Cause:
    `createSubAppNextConfig.ts:666-673` sets `resolve.modules` to three absolute dirs plus
    `...(config.resolve?.modules ?? [])` — a spread that contributes **nothing**, so the list carries no
    `"node_modules"` string and enhanced-resolve performs **zero parent-directory walk-up**. Any
    transitive dependency not physically hoisted into one of those three dirs is unresolvable on a cold
    cache. **Implication: every "successful" dev compile in this session lineage was stale-cache luck,
    not a working resolution graph.** This file is shared by all subapps, so this is not a CRM-only bug.
- [x] Write a prioritized product/data/workflow report under `.agents/reports/app-crm/`.
- [x] Verify the report's paths, claims, proof limits, and implementation phasing.

## Scope boundary

- This pass is review and reporting only; it does not change CRM product behavior.
- Source/test, database, browser/runtime, and deployed/public proof remain separate lanes.
- Historical counts are context only until re-queried from the current running database.

## Evidence notes

- The current Companies page loads the entire CRM snapshot, filters and sorts it
  in the browser, and displays 10 rows per page. The backend already exposes a
  paged `/backend/crm/companies` resource but the list surface does not use it.
- The live local database has 33,808 companies, 10,006 company-enrichment
  results, 15 niches, 109 offers, 15 deals, 7,391 contacts, 0 company targets,
  and 0 units. The repo enrichment audit reports 24,429 companies without a
  niche and 18,462 without a usable website or domain.
- The list and detail enrichment actions only accept active Clearbit or People
  Data Labs providers. The live provider catalog has People Data Labs paused,
  no Clearbit row, and all 10,006 stored results come from CRM Identity
  Normalization or CRM Owned Site Discovery, so the visible action cannot run
  the repo's productive enrichment lanes.
- The current Your Solar Info research corpus contains 88 Markdown/CSV files
  under `sites/yoursolarinfo/internal/research/home-services-solar`, while the
  CRM document registry and persisted research record still target the missing
  `projects/yoursolarinfo/research/home-services-solar` path.
- Current Docker App Shell and backend containers are bind-mounted from checkout
  `61c89deb...`, not this requested `f6d57...` checkout. Rendered wide/narrow and
  theme proof remains open rather than being attributed to the wrong source.
- 2026-07-27 re-probe: the rendered-surface bullet is still blocked, for three
  independent reasons. (1) `docker inspect wa-aas-app-shell` reports the
  `/workspace` bind source as checkout `f03bf72e2b1b...`, not this checkout
  `44ea73db0105...`, so the running shell and the healthy `wa-aas-backend` on
  `127.0.0.1:8080` still serve foreign source. (2) The CRM subapp is not running:
  the shell log repeats `Error: connect ECONNREFUSED 192.168.65.254:3013`, and
  `GET http://localhost:3000/` returns 502. (3) The route is session-gated:
  `GET http://localhost:3000/crm/companies` returns 307 with
  `shell.direct_url.denied` / `reason: missing_session`. Per the Scope boundary
  above, browser/runtime proof belongs to a separate lane, so this bullet stays
  open rather than being satisfied against the wrong source.
- Report written to
  `.agents/reports/app-crm/CRM_COMPANIES_NICHE_MEDDPICC_IMPROVEMENT_REPORT_2026-07-21.md`.
  Direct verification confirmed the referenced app, pipeline, research, and
  artifact paths exist; the report preserves the browser and performance proof
  limits; `git diff --check` reported no tracked whitespace errors. No product
  source or database data was changed.

## Report-to-execution artifact conversion

- [x] Derive and persist the CRM Companies Account Play implementation strategy.
  - Artifact: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/strategies/CRM_COMPANIES_ACCOUNT_PLAY_MEDDPICC_STRATEGY_2026-07-21.md`.
- [x] Create a separate implementation checklist with phased proof gates.
  - Artifact: `.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md`.
- [x] Backlink the report, strategy, review record, and implementation checklist; verify all links and paths.
  - Evidence: a local Markdown-link resolver confirmed all report, strategy,
    implementation-checklist, and review-record links resolve; direct path checks
    confirmed the named CRM contract, migration, service, pipeline, and solar
    research owners exist; scoped `git diff --check` passed.
