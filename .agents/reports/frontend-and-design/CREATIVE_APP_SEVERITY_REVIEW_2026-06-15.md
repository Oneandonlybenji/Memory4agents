# Creative App — Multi-Agent Severity Review

_Generated: 2026-06-15 · Method: multi-agent — 6 dimension reviewers (prior-report re-verification, build/repo hygiene, architecture boundaries, security, data-flow correctness, test quality) + 2-lens adversarial severity consensus per finding (a refute/deflate skeptic + an impact/exploitability lens) · Scope: `apps/creative-app` (frontend surface, db layer, tests, build hygiene) + the data-owner backend `services/chat/chat-gateway/.../creative/` and the shared `services/App-Shell/app-shell` CSRF/Cloudflare filters._

> 38 candidate findings were generated (re-verified prior reports + new discovery); each was independently confirmed and severity-rated by two adversarial lenses. **34 confirmed, 4 rejected** (3 of the 34 were 1–1 splits). Run: **82 agents, ~2.8M tokens.**

## Executive Summary

| Severity | Count |
| --- | --- |
| CRITICAL | 0 |
| HIGH | 0 |
| MEDIUM | 10 |
| LOW | 24 |

The review found **no critical or high-severity defects.** The headline risks the task targeted are **absent or clean**: there are **no `apps/** → services/**` imports** (only string-literal file paths read by conformance tests), contracts are **consumed from `@wa-aas/creative-contracts`, not hand-duplicated**, the public landing-page renderer **strips private backend asset URLs** out of published HTML (with a real behavioral test), CSRF is **on-by-default and fail-closed**, and **no secrets are committed** (the Cloudflare-for-SaaS token is env-injected and the feature is disabled by default).

The substantive issues cluster in three areas:

1. **Type-safety has no backstop on this app.** The dedicated `check-types` gate is a **silent no-op** — the `tsconfig` `include` globs `src/**` but no `src/` directory exists under `src/app`, so `tsc` checks **2 files instead of ~300** — and the `next build` path sets `ignoreBuildErrors: true`. Nothing type-checks creative-app source on any path.
2. **Test confidence is largely illusory.** ~60% of the suite (56 of 93 files, ~1,108 assertions) is `readFileSync` + `toContain` **source-string grep**, with **zero render/DOM coverage** (no `@testing-library`/jsdom/happy-dom anywhere). The largest interactive modules (`BuilderContext.tsx` 1,591 LOC and peers) have no behavioral test.
3. **Two real backend authorization/data issues on the *shipping* chat-gateway service** (NOT build-excluded): creative record create/update is gated by **plan-tier access, not role/permission**, and `getAssetContent` can serve **attacker-controlled `data:text/html`** with the stored media type (same-org stored-XSS / content-type confusion) plus an open redirect on stored `http(s)` URLs. Both are authenticated and org-scoped, capping them at MEDIUM. Landing-page saves are **last-write-wins** with no optimistic-concurrency token.

**Scope caveat that caps most severities:** `apps/creative-app` is **transitional and excluded from the optimized default build/start** (`launch/module-catalog.yml:55` — `profile:creative` / `profile:all-apps` only). Frontend defects therefore do not ship on the default build today; their impact lands when the app is promoted. **The exception is the security findings (#22, #23, #32) and the LWW write path (#27), whose backend code lives in the live `chat-gateway`/`app-shell` services and is reachable in a default deploy** — these are bounded by authentication + org/workspace scoping, not by the build exclusion.

**Severity movement vs prior reports:** every prior caveat that could have been HIGH **deflated to LOW** on re-verification against the live tree — `LANDING_PAGE_BUILDER_INDEX.md`'s "19 element types / no form / no SEO / type-check broken" claims are all **stale** (live tree has 28 element types incl. `form`, a `ProjectSeoModal`, and a present `tsconfig.frontend.base.json`), and `APP_SHELL_DRIFT_REPORT.md`'s "creative has no DB layer" is **obsolete** (a full SQL schema + Kotlin landing-page repo now exist). The authoritative `CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS_2026-06-15.md` already carries the corrected numbers.

---

## Confirmed Findings — MEDIUM (10)

### [MEDIUM] Dedicated `check-types` gate is a no-op — tsconfig `include` points at a non-existent `src/**` path, so `tsc` checks only 2 files
- **Area:** build-hygiene
- **Files:** `apps/creative-app/src/app/tsconfig.json:91-97`, `apps/creative-app/src/app/package.json:21` (check-types), `package.json:252` (check-types:creative), `apps/creative-app/tsconfig.json` (correct but uninvoked)
- **Evidence:** The package named `creative-app` is `src/app/package.json` with `check-types="tsc --noEmit"`, run from `src/app`. Its tsconfig `include` is `["next-env.d.ts","next.config.ts","src/**/*.ts","src/**/*.tsx",".next/types/**"]` — but there is **no `src/` subdirectory under `src/app`**; the ~300 real source files live directly under `src/app`. `tsc --noEmit --listFilesOnly` from `src/app` lists only `next-env.d.ts` + `next.config.ts` (2 files). The app-root `apps/creative-app/tsconfig.json` *has* a correct `include` (covers `src/app/**`, `src/lib/**`), but nothing invokes it. `turbo --filter=creative-app` runs the broken `src/app` script.
- **Why this severity:** A type-check gate that silently passes while covering ~2 of ~300 files masks all type errors in the app. Capped at MEDIUM (not HIGH) because creative-app is build-excluded/transitional, so masked errors are not shipping today — the impact lands on promotion.
- **Consensus:** 2/2 real, both MEDIUM. _(Lens correction: file denominator is ~300 non-test `.ts/.tsx`, not the "~640" in the draft; mechanism unchanged.)_
- **Fix:** Repoint `check-types` at the already-correct `apps/creative-app/tsconfig.json` (`tsc -p ../../tsconfig.json --noEmit`), or fix the `src/app` `include` to the real layout (`*.ts`, `**/*.ts`, excluding the dupe dirs); then fix the errors it surfaces.

### [MEDIUM] Nothing type-checks creative-app source — `next build` also sets `ignoreBuildErrors: true`
- **Area:** build-hygiene
- **Files:** `libraries/platform/app-shell/src/next/createSubAppNextConfig.ts:508-509`, `apps/creative-app/src/app/next.config.ts:35`
- **Evidence:** creative-app's `next.config.ts` builds via `createSubAppNextConfig("creative", {...})` (line 35), and that shared helper hard-codes `typescript: { ignoreBuildErrors: true }` (`createSubAppNextConfig.ts:508-509`), unconditional. So the `next build` path (`run-next-subapp.mjs creative build` / `build:ci`) does not fail on type errors either. Combined with the broken standalone `check-types` (above), there is **no type-checking backstop on any path**.
- **Why this severity:** Confirms the silent-green is total, not redundant. Still MEDIUM, not HIGH: `ignoreBuildErrors` is a deliberate, **shared subapp convention** (not a creative-app-specific defect), and the surface is build-excluded, so no type-unsafe code ships on the default build today.
- **Consensus:** 2/2 real, both MEDIUM. _(Lens note: call site is `next.config.ts:35`, not `:38`.)_
- **Fix:** Track as a **promotion blocker** — fix the `check-types` include and run it green in CI before creative-app enters the default build, since `next build` will never catch type errors here.

### [MEDIUM] Architectural ownership inversion — a full copy of creative-app feature code lives inside the design-system package, and the app re-imports its own code through it
- **Area:** boundaries
- **Files:** `design_system/base/mirrored-components/apps/creative-app/.../BuilderContext.tsx`, `apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx:9`, `design_system/base/mirrored-components/package.json:23`
- **Evidence:** `design_system/base/mirrored-components` (package `@wa-aas/ui-kit`) contains an `apps/` tree mirroring **82 creative-app feature files** (landing-page-builder, sales, marketing-content, reporting, roadmap-creative). The package exports `"./*": "./*"`, so **236 imports across 80 files** of the form `@wa-aas/ui-kit/apps/creative-app/src/app/features/...` resolve back into this mirror — the app owns its code in two places and consumes it through the design-system layer. `tooling/check-drift.mjs` header calls the mirror "the canonical design-system source," yet `module-catalog.yml` calls `@wa-aas/ui-kit` "NOT a source of truth… a generated mirror… currently zero consumers" — the repo contradicts itself on canonicity.
- **Why this severity:** A real dual-source ownership smell that keeps producing drift, but it violates **no codified rule** in `launch/boundaries.yml` (which forbids `apps→services`, subapp↔subapp, domains-purity, infra→product; creative-app is `apps/creative-app`, not a subapp). Surface is build-excluded/transitional; not data-loss or exploitable. Capped below HIGH.
- **Consensus:** 2/2 real, both MEDIUM. _(Both lenses noted the import count is 236, understated as "200+".)_
- **Fix:** Pick one canonical owner — keep app-local files canonical and drop the `@wa-aas/ui-kit/apps/creative-app/...` self-imports (ui-kit holds only genuinely shared primitives), or make the mirror canonical and delete the app copies. Add a `boundaries.yml` rule + CI guard so `design_system` cannot host app-namespaced feature copies.

### [MEDIUM] `bun.lock` resolves `@wa-aas/creative-contracts` to `libraries/contracts/creative`, which does not exist
- **Area:** build-hygiene
- **Files:** `launch/bun.lock:2090`, `apps/creative-app/src/app/package.json:31`, `apps/app-shell-next/contracts/creative/package.json` (HEAD; staged-deleted on this branch)
- **Evidence:** `bun.lock:2090` maps `@wa-aas/creative-contracts` → `workspace:libraries/contracts/creative`, but `libraries/contracts/` holds only `game/` and `platform/` — **no `creative`**, and git history never had that path. The real tracked source is `apps/app-shell-next/contracts/creative/`. **Critically, on this `cleanup/app-shell-structure` branch the entire `apps/app-shell-next/` tree (incl. `contracts/creative`) is staged for deletion** (`git status` shows ` D`), so the contract source is being removed from disk while the lockfile points at a path that never existed. creative-app declares the dep as `workspace:*` (`package.json:31`).
- **Why this severity:** A stale lockfile pointing at a non-existent workspace source is a real install/resolution-correctness risk that could break a fresh `bun install`. Capped at MEDIUM because a live build break could not be reproduced in this checkout (`node_modules` here symlinks to a different worktree, so install state is not authoritative) and the surface is build-excluded. **Verify before treating as HIGH.**
- **Consensus:** 2/2 real, both MEDIUM. _(Both lenses corrected the draft's "relocated/moved-from" framing — the lock target is simply wrong, and the contract owner is mid-relocation on this branch.)_
- **Fix:** Decide the canonical home for `creative-contracts` (it must survive the `app-shell-next` deletion), update the root workspace globs to include it, run `bun install` to regenerate `launch/bun.lock`, and confirm resolution.

### [MEDIUM] Creative write endpoints gate record create/update by plan-tier access, not role/permission
- **Area:** security
- **Files:** `services/chat/chat-gateway/.../creative/CreativeController.kt:207,354,410,448,463`, `services/chat/chat-gateway/.../creative/CreativeAccessPolicy.kt:44`
- **Evidence:** `createCampaign` (207), `updateCampaign` (310), `createCreative` (354), `updateCreative` (361), `createAsset` (410), `createAudience` (448), `createConversionEvent` (463) and their updates call **only** `requireCreativeSession → canAccessCreative` (`CreativeAccessPolicy.kt:44`), which returns true for **any** active session whose `planTier ∈ {starter, professional, enterprise}` or that holds `app.creative.access`. No `requireXxx` role/permission check. By contrast, landing-page create/publish/delete and record archive/delete **do** call `requireLandingPageWriteAccess` / `requireRecordManageAccess`. So the lowest-privilege paid creative user can create/mutate campaigns, creatives, assets, audiences, and conversion events. _(Lens A: the ungated set is broader still — `updateCampaignStatus`, `duplicateCampaign`, `createUpload`, `addCreativeReviewComment`, `recordCreativeApproval`, etc.)_
- **Why this severity:** MEDIUM, not HIGH: every path is **authenticated** (`requireSession` throws `ApiUnauthorizedException`, fail-closed) and **org-scoped**, so no anonymous or cross-tenant access — impact is bounded to a low-privilege member mutating their **own org's** records. An authorization-design inconsistency on real write endpoints, so above LOW.
- **Consensus:** 2/2 real, both MEDIUM.
- **Fix:** Apply a consistent gate (e.g. `creativeAccessPolicy.requireRecordWriteAccess(session)`) to create/update of campaigns, creatives, assets, audiences, and conversion events, mirroring the landing-page write gating, instead of relying on plan tier.

### [MEDIUM] `getAssetContent` serves attacker-controlled media type from a stored `data:` URL (content-type confusion / stored-HTML) + open redirect from a stored `http(s)` URL
- **Area:** security
- **Files:** `services/chat/chat-gateway/.../creative/CreativeController.kt:168,183,526`
- **Evidence:** `GET /backend/creative/assets/{recordKey}/content` loads a stored `sourceUrl` (org+workspace scoped). For a `data:` URL it decodes and returns the bytes with `contentType(MediaType.of(decoded.mediaType))`, where `decoded.mediaType` is parsed **directly from the stored data-URL metadata** (`decodeDataUrl`, line 534) with **no allow-list**. A user who creates an asset whose source is `data:text/html,<script>…` makes the gateway origin serve attacker HTML as `text/html` → stored XSS / content-type confusion on the gateway domain. Scheme validation (http/https/data, 180-193) exists only on **read**, not on the write path that stores the source. The `http(s)` branch (180-181) is an authenticated redirect to a stored arbitrary URL (open redirect). No `X-Content-Type-Options: nosniff` or `Content-Disposition: attachment`.
- **Why this severity:** MEDIUM, not HIGH: reaching it requires an authenticated, creative-access session, and assets are org-scoped, so the realistic vector is **same-org cross-user stored XSS** (a low-privileged member — `createAsset` needs only `requireCreativeSession` — plants a `data:text/html` asset that fires when a higher-privileged same-org user opens the content link), not cross-tenant or anonymous. _(Lens B correctly notes this code is in the **live chat-gateway**, not the build-excluded frontend — the bound is the auth gate + org scoping, not build exclusion.)_
- **Consensus:** 2/2 real, both MEDIUM.
- **Fix:** Allow-list served media types (images/video/pdf), send `X-Content-Type-Options: nosniff` + `Content-Disposition: attachment` for non-image types, reject `data:text/html` / `data:image/svg+xml` **at write time**, and validate the `http(s)` branch against an allowed asset-host list (or proxy) instead of an open redirect.

### [MEDIUM] Landing-page saves are last-write-wins with no optimistic-concurrency token — a losing concurrent write clobbers the entire page payload
- **Area:** data
- **Files:** `apps/creative-app/.../projectManager/projectStorage.ts:691,428`, `services/chat/chat-gateway/.../creative/CreativeWriteRepository.kt:34,461,469`
- **Evidence:** The live save path is `projectStorage.saveProject()` (`projectStorage.ts:691-715`), read-then-decide (`getProject` → update/create), sending a full `CreativeLandingPageProjectWriteRequest` via `toWriteRequest` — which carries **no base `updatedAt` / version / If-Match token** (only `schemaVersion=2`). The backend `updateLandingPageProject` runs `UPDATE … SET raw_payload_json = ?::jsonb … WHERE organization_id=? AND record_key=?` (line 469) with **no `updated_at`/version guard, no `SELECT … FOR UPDATE`**, replacing `raw_payload_json` **wholesale** (not a `||` merge). A grep of the write repo for `FOR UPDATE` / `version=` / `WHERE updated_at` found none. Two concurrent editors of one project ⇒ the later write silently overwrites the earlier one's elements/pages/designTokens/seoMetadata.
- **Why this severity:** Real data-loss path with a large blast radius (whole payload), but capped below HIGH because: surface is build-excluded/transitional; LWW is a near-universal default for single-editor builders; realtime is org-level invalidation, **not** collaborative editing, so same-project concurrent editing is plausible but not a core advertised flow; org scoping is enforced (no cross-tenant loss).
- **Consensus:** 2/2 real, both MEDIUM. _(Both lenses refined: `publishState` is NOT wholesale-clobbered — it is merged via `mergeLandingPagePublishState`, and `name/thumbnail/viewport/zoom` use `COALESCE`. The wholesale clobber is specifically `raw_payload_json`.)_
- **Fix:** Include the loaded record's `updated_at` (or a monotonic revision) in the write request; make the UPDATE conditional (`… AND updated_at=?`); on `executeUpdate()==0` return 409 and have `saveProject` surface a reload/merge prompt instead of overwriting.

### [MEDIUM] Test suite is dominated by source-string grep assertions (`readFileSync` + `toContain`), giving false runtime confidence
- **Area:** tests
- **Files:** `apps/creative-app/src/app/asset-library-states.smoke.test.ts:1`, `apps/creative-app/src/app/builder-accessibility.smoke.test.ts:1` (pattern across 56 files)
- **Evidence:** Of 93 test files, **56 use `readFileSync` to read a `.tsx/.ts/.kt` source file and assert `expect(source).toContain("…")`**; ~1,108 `toContain` assertions total. e.g. `asset-library-states.smoke.test.ts` asserts the `AssetLibraryModal` source literally contains `"Retry last asset action"`, `"assetImportAbortControllerRef"`. These pass if the string exists and break on a rename, but **pass even if the component throws at runtime, never mounts, or the handler is mis-wired** — they assert presence of source text, not behavior.
- **Why this severity:** Test-quality debt (false confidence), not a shipping defect; assertions still catch accidental code-path deletions. Capped above LOW because it is the **dominant pattern (~60% of the suite)** and masks the absence of behavioral coverage on the largest surfaces; below HIGH because no runtime defect ships. _(Lenses: smoke-test count is 40, not 47; ~38 non-`readFileSync` files **do** import and exercise real logic, so pure-logic coverage is not totally absent — the gap is specifically component/DOM behavior.)_
- **Consensus:** 2/2 real, both MEDIUM.
- **Fix:** Add `happy-dom`/jsdom + `@testing-library/react` and convert the highest-value smoke files to mount components and assert behavior; keep source-grep only for genuinely static invariants (e.g. "no PII string in telemetry").

### [MEDIUM] Zero render/DOM coverage — no `@testing-library`, jsdom, happy-dom, or `renderToString` anywhere in the suite
- **Area:** tests
- **Files:** `apps/creative-app/src/app/package.json:54-62` (devDependencies; absence is the evidence)
- **Evidence:** Across all `*.test.ts(x)`: **0** import `@testing-library/react`, **0** import `react-dom/server`/`renderToString`/`react-test-renderer`, **0** import jsdom/happy-dom. devDependencies contain no testing-library or DOM-environment package. The app ships heavily interactive React (react-dnd drag/drop, gsap/motion, command palette, autosave) with **no component ever mounted in a test**.
- **Why this severity:** MEDIUM, not HIGH because the surface is build-excluded/transitional. Above LOW because it is a categorical gap: not one interactive code path is exercised at runtime, so ~16k LOC of builder UI has no regression net beyond string matching.
- **Consensus:** 2/2 real, both MEDIUM. _(Line `:35` in the draft is `chroma-js`; the real anchor is the `devDependencies` block `:54-62`.)_
- **Fix:** Add a DOM test stack and at least smoke-mount tests for the top builder surfaces so render-time crashes (bad hooks, undefined context) are caught.

### [MEDIUM] `BuilderContext` (1,591 LOC) and other large builder modules have only source-string-grep coverage, not behavior
- **Area:** tests
- **Files:** `apps/creative-app/.../builder/BuilderContext.tsx:1`, `.../ComponentPanel.tsx:1`, `.../ElementRenderer.tsx:1`
- **Evidence:** `BuilderContext.tsx` (1,591 LOC) holds autosave, undo/history, project-load normalization, copy/paste, and responsive-style logic. It is referenced by 15 `builder-*.smoke.test.ts` files, **every one via `readFileSync` + `toContain`** (0 import a render/DOM tool). Other large runtime-untested surfaces: `ComponentPanel.tsx` (1,207), `ElementRenderer.tsx` (1,190), `TemplateModal.tsx` (1,017), `PropertiesPanel.tsx` (835), `PublishDropdown.tsx` (782); feature pages `reporting/page.tsx` (753), `creatives/page.tsx` (566), `landing-page-builder/page.tsx` (460).
- **Why this severity:** MEDIUM: the autosave/undo/normalization logic in `BuilderContext` is exactly where silent data-corruption regressions would hide, with no behavioral test. Below HIGH because build-excluded/transitional and not on a shipping path.
- **Consensus:** 2/2 real, both MEDIUM. _(Precisely, 12 of 15 smoke tests name `BuilderContext.tsx`; the other 3 grep sibling builder files.)_
- **Fix:** Extract the pure reducers/normalizers out of `BuilderContext.tsx` into plain functions and unit-test them with real I/O (the `data/creative-runtime` tests already model this), then add a mount smoke test for the provider.

---

## Confirmed Findings — LOW (16 issues)

### [LOW] `LANDING_PAGE_BUILDER_INDEX.md` is stale — "19 element types / no form / no SEO editor / type-check broken" all contradicted by the live tree
- **Area:** correctness (docs) · **Files:** `.agents/reports/frontend-and-design/LANDING_PAGE_BUILDER_INDEX.md:45`, `apps/creative-app/.../builder/types.ts:24-52`
- **Evidence:** INDEX (2026-06-11) says "Element types (19)", "No form blocks", "No SEO/meta editor", "type-check broken (missing tsconfig.frontend.base.json)". Live: `types.ts:24-52` defines a **28-member** `ElementType` union **including `form`** (with full `ELEMENT_CONFIGS` "Lead Form" registration at `:237`); `ProjectSeoModal.tsx` exists; `tsconfig.frontend.base.json` exists at repo root and `launch/`. The newer `CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS_2026-06-15.md` already states 28 types.
- **Why this severity:** Regenerable doc drift, not a code defect. **Consensus:** 2/2 real, both LOW. **Fix:** Regenerate or delete the INDEX; add a "superseded by GAP_ANALYSIS" pointer.

### [LOW] `APP_SHELL_DRIFT_REPORT.md`'s "creative has no DB layer" is obsolete
- **Area:** correctness (docs) · **Files:** `.agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md:160`, `apps/creative-app/db/postgres-schema/`, `services/chat/chat-gateway/.../creative/CreativeLandingPageProjectRepository.kt`
- **Evidence:** The 2026-06-08 matrix marks creative "○ no DB layer". Live: `db/postgres-schema/3005_creative_*` SQL packs (1,150-line core, 44 tables), Flyway `V42/V98/V108`, and `CreativeLandingPageProjectRepository.kt` + `CreativeWriteRepository.kt` exist.
- **Why this severity:** A prior note resolved by later work; no live defect. **Consensus:** 2/2 real, both LOW. _(Correction: `src/lib/db/schema.ts` is an intentionally-empty stub and is **not** evidence of the DB layer — the SQL packs + Kotlin repos are.)_ **Fix:** Annotate the drift-report row.

### [LOW] Duplicate Flyway migration — `V98` and `V108` are byte-identical, both create `creative_landing_page_projects`
- **Area:** data · **Files:** `services/chat/chat-gateway/src/main/resources/db/migration/V98__add_creative_landing_page_projects.sql`, `…/V108__add_creative_landing_page_projects.sql`
- **Evidence:** `diff` reports IDENTICAL (1,422 bytes each). Both run `CREATE TABLE IF NOT EXISTS …`. Versions are unique so Flyway applies both cleanly; on a fresh DB `V98` creates the table and `V108` is a no-op. The description `add_creative_landing_page_projects` is the only repeated description across all 136 migrations.
- **Why this severity:** Migration-hygiene debt + a latent foot-gun (a future edit to one would silently skip via `IF NOT EXISTS`), but no current data/build impact. **Consensus:** 2/2 real, both LOW. **Fix:** Remove the redundant `V108` after confirming no environment applied only `V108`; check the `db-change` skill's migration guard first.

### [LOW] Two vendored Figma-plugin Next apps (`XX.&4`, `XX.&5`) committed as dead weight — 106 tracked files
- **Area:** build-hygiene · **Files:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/` (83), `apps/creative-app/XX.&5. Creative Management - Plugin - Video/` (23)
- **Evidence:** 106 git-tracked files (~616K) — each a self-contained Next app with its own `package.json` (full `@mui`/`@radix` trees), `next.config.ts`, build scripts. Their `package.json` sits at `apps/creative-app/XX.../package.json`, **not** matched by the root workspace globs (`apps/*/src/app`, `apps/*/*/src/app`); `bun pm ls` confirms they are absent. Never installed, built, type-checked, or in `module-catalog.yml`.
- **Why this severity:** Pure repo bloat on a transitional surface; no runtime/correctness impact. _(Root `bun run lint` would still reach them, so not fully invisible.)_ **Consensus:** 2/2 real, both LOW. **Fix:** `git rm` both dirs (or move outside `apps/` into a gitignored archive).

### [LOW] Timestamped `*_advanced_dupe` page dirs + a `recreate/` scratch tree committed under `src/app/`
- **Area:** build-hygiene · **Files:** `apps/creative-app/src/app/2026-05-2*_advanced_dupe/page.next.tsx` (×3), `apps/creative-app/src/app/recreate/`
- **Evidence:** Three top-level `<ISO-timestamp>_advanced_dupe/page.next.tsx` files are tracked (distinct content — genuine accumulated snapshots), plus a `recreate/` tree re-nesting three more. They look like committed output of an iterative "recreate/advanced" generation step.
- **Why this severity:** Tree clutter + lint noise on a transitional app. **Consensus:** 2/2 real, both LOW. **⚠️ Correction (important):** the draft's "no routing impact — `.next.tsx` isn't a route file" is **backwards**. `.next.tsx` **is** the Next route extension here (`pageExtensions` in `createSubAppNextConfig.ts:502`), and these dupe dirs **are** registered routes in `route-registry.ts` and catalogued in `recreate/recreate-demo-catalog.ts` (feeding `RecreateLibraryPage` + ~9 smoke tests). So they are **live demo routes, not orphans** — do not blanket-`git rm` them. **Fix:** If they are intended demo content, keep them but stop the tooling from committing timestamped dupes; if not, retire the routes and their catalog entries together.

### [LOW] Smoke tests assert source string literals (`readFileSync` + `toContain`), not runtime behavior
- **Area:** tests · **Files:** `apps/creative-app/src/app/builder-design-tokens.smoke.test.ts:7-46` (pattern across ~40 `*.smoke.test.ts`)
- **Evidence:** `builder-design-tokens.smoke.test.ts` reads `types.ts`/`BuilderContext.tsx`/`DesignTokensPanel.tsx` and asserts `toContain("export const cloneDesignTokens = …")` — grepping exact source rather than importing and exercising. Recurs across the smoke files.
- **Why this severity:** Test-design weakness, not a live failure. This finding is the per-dimension surfacing that consolidates into the MEDIUM suite-wide findings above. **Consensus:** 2/2 real, both LOW. _(Count: exactly 40 `*.smoke.test.ts`, not "~50".)_ **Fix:** Convert highest-value smoke tests to import + assert behavior.

### [LOW] App imports from `creative_components/`, which sits outside the type-check and app-local lint scope
- **Area:** build-hygiene · **Files:** `apps/creative-app/creative_components/` (79 files), `apps/creative-app/src/app/creative-data.tsx`, `apps/creative-app/src/app/next.config.ts` (alias)
- **Evidence:** `creative_components/` (79 tracked `.tsx`) lives at app root, outside `src/app`. Live app code imports it: `creative-data.tsx` re-exports `"../../creative_components/creative-data"`, and the `@/app/notifications/creative-toast` alias maps to `../../creative_components/creative-toast.tsx`. But it is outside the `src/app` cwd, so the app-local `biome lint .` does not cover it, and the already-broken `check-types` (above) never reaches it.
- **Why this severity:** Compounds the type-check gap — imported runtime code is unchecked; root-level lint still covers it. **Consensus:** 2/2 real, both LOW. _(Correction: there is **no** `apps/creative-app/package.json`; the only manifest is `src/app/package.json`, so the root tsconfig's `creative_components` exclude is moot — it was never included.)_ **Fix:** Move `creative_components` under `src/app` (or add it to a corrected tsconfig include + lint scope).

### [LOW] Split-brain data ownership — drizzle client + postgres driver + creative SQL schema + db tooling live in the frontend app while data is owned by chat-gateway
- **Area:** boundaries · **Files:** `apps/creative-app/src/lib/db/index.ts:1`, `src/lib/db/schema.ts:1`, `db/postgres-schema/3005_creative_010_creative_core.sql`, `src/app/package.json:36`
- **Evidence:** `src/lib/db/index.ts` instantiates a drizzle/postgres-js `server-only` client; `package.json` carries `drizzle-orm`, `postgres`, `drizzle-kit` + `db:generate/migrate/push/studio` scripts; `db/postgres-schema/` owns creative tables. Yet `chat-gateway/.../creative/` is the declared data owner.
- **Why this severity:** Capped at LOW because the split is **inert**: `schema.ts` is intentionally empty, and the db client has **no runtime importer** (only `drizzle.config.ts` tooling + test files reference `src/lib/db`). No live second writer to the creative tables → latent structural debt only. **Consensus:** 2/2 real, both LOW. **Fix:** Delete the dormant drizzle client + `db:*` scripts + postgres deps from the frontend (consume via API/contracts), or formally document an app-owned table slice gated by the data-ownership contract.

### [LOW] Client-generated landing-page preview token has a weak non-crypto fallback when `crypto.randomUUID` is unavailable
- **Area:** security · **Files:** `apps/creative-app/.../projectManager/launchOperations.ts:34,87`, `services/chat/chat-gateway/.../CreativeWriteService.kt:920`
- **Evidence:** The `previewToken` that solely gates the **unauthenticated** review endpoints is generated client-side by `generatedId('preview')`. `generatedId` uses `crypto.randomUUID()` when present, but falls back to `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,9)}` — low-entropy, time-seeded, guessable. Backend `normalizePreviewToken` only enforces length ≥ 12 and no slash/whitespace. `getProjectByPreviewToken` is intentionally **not** org-scoped (capability lookup).
- **Why this severity:** LOW: in any modern runtime `crypto.randomUUID` exists, so the fallback is effectively dead; and a guessed token's role is clamped to the project's `defaultRole` (commenter) by `normalizeRequestedReviewRole` — it cannot escalate to publisher/approve. **Consensus:** 2/2 real, both LOW. **Fix:** Mint the token server-side with a CSPRNG (`SecureRandom`) at project creation; at minimum drop the `Math.random()/Date.now()` fallback.

### [LOW] Generic project update silently discards client-requested `publishState` (server-owned merge ignores the `requested` argument)
- **Area:** data · **Files:** `services/chat/chat-gateway/.../CreativeWriteRepository.kt:514,448`
- **Evidence:** `updateLandingPageProject` calls `mergeLandingPagePublishState(current, requested, occurredAt)` at `:456`, but the function (`:514`) **ignores `requested`** after the null check and returns `base.copy(status=normalizedStatus, draftUpdatedAt=occurredAt)`. The client always sends `publishState`, but it is dropped. Intentional (comment `:519`: publish state is server-owned), so correct-by-intent.
- **Why this severity:** No data-loss/corruption — a deliberate guard; the dead `requested` parameter is a maintainability smell (a maintainer could believe client `publishState` is honored). **Consensus:** 2/2 real, both LOW. **Fix:** Remove the dead `requested` parameter or document why it is unused.

### [LOW] `saveProject` create-vs-update is a check-then-act (TOCTOU), but neutralized by client-random ids + a DB UNIQUE constraint
- **Area:** correctness · **Files:** `apps/creative-app/.../projectStorage.ts:702`, `services/chat/chat-gateway/.../CreativeWriteRepository.kt:24`, `apps/creative-app/db/postgres-schema/3005_creative_016_*.sql:26`
- **Evidence:** `saveProject` does `getProject` then branches update-vs-create (a TOCTOU). Backstopped by client-random `record_key`s, `createLandingPageProject`'s `require(!recordExists(...))`, and `UNIQUE (organization_id, record_key)` so a duplicate create fails with a DB violation rather than two rows; autosave also guards `if (!hasUnsavedChanges || !currentProjectId) return`.
- **Why this severity:** Worst case is a spurious error toast on a rare double-submit of a never-saved project; no duplicate row reaches the DB. **Consensus:** 2/2 real, both LOW. _(Correction: `require(!recordExists())` is not itself a concurrency guard — two concurrent creates can both pass it; the **only** true backstop is the DB UNIQUE constraint.)_ **Fix:** Optionally disable the save button while a create is in flight.

### [LOW] Optimistic write runner has no conflict detection and skips rollback when `optimistic()` returns `undefined` — and is currently unwired
- **Area:** data · **Files:** `apps/creative-app/src/app/hooks/creativeOptimisticWriteRunner.ts:34,55`
- **Evidence:** `runCreativeOptimisticWrite` is fire-and-forget — snapshots via `optimistic()`, awaits `mutation()`, rolls back only in `catch`; it carries no base-version/conflict token. Rollback is gated on `if (snapshot !== undefined)` (`:55`), so a `void`-rollback caller would skip rollback on error.
- **Why this severity:** No-conflict-detection is by-design for an optimistic-UI helper (server authoritative on refresh); the undefined-snapshot skip is a latent foot-gun. **Consensus:** 2/2 real, both LOW. _(Important correction: the runner/hook has **zero production callers** — only the definition + two test files reference it. The draft's "used for campaign/creative/asset CRUD" is wrong; it is currently unused scaffolding.)_ **Fix:** When wiring it, add a defined snapshot contract or guard on `snapshot !== undefined` more carefully; or delete the unused scaffolding.

### [LOW] Real behavioral test `src/lib/db/env.test.ts` lives outside the package test glob and never runs
- **Area:** tests · **Files:** `apps/creative-app/src/lib/db/env.test.ts:1`, `apps/creative-app/src/app/package.json:21`
- **Evidence:** `test="bun test ."` runs from `src/app`, so discovery is rooted there; `env.test.ts` is at `src/lib/db` (sibling of `src/app` under `src/`). Empirically, `bun test` from `src/app` discovers 0 files under `src/lib`. `lint` (`biome lint .`) is likewise rooted at `src/app` and excludes `src/lib`. The test is silently green-by-absence.
- **Why this severity:** A single tiny test on a build-excluded surface; value lost is minimal. **Consensus:** 2/2 real, both LOW. **Fix:** Move the test under the glob root or run `bun test src` from the app root; add `src/lib` to lint + tsc include.

### [LOW] `src/lib/db/env.test.ts` also fails to run standalone (missing `getDrizzleDatabaseUrl` export)
- **Area:** tests · **Files:** `apps/creative-app/src/lib/db/env.test.ts:3`, `apps/creative-app/src/lib/db/env.ts:1`
- **Evidence:** Running it directly fails: `SyntaxError: Export named 'getDrizzleDatabaseUrl' not found`. So the one real db-layer test is both excluded from the glob **and** non-green when invoked.
- **Why this severity:** A resolution/wiring wrinkle on a build-excluded surface. **Consensus:** 2/2 real, both LOW. **⚠️ Correction:** the draft's "the symbol exists in the canonical `libraries/contracts`" is **wrong** — there is no `@wa-aas/contracts` under `libraries/` (it lives at `apps/app-shell-app/platform/contracts`), and `getDrizzleDatabaseUrl` is **not exported by either** the stale or the canonical contracts package. The test cannot pass until that export is restored/located. **Fix:** Locate/define `getDrizzleDatabaseUrl` in the contracts package the alias resolves to, then re-include the test.

### [LOW] Smoke tests reach across the apps→services boundary by `readFileSync`-ing backend Kotlin sources
- **Area:** boundaries · **Files:** `apps/creative-app/src/app/asset-library-states.smoke.test.ts:21`, `apps/creative-app/src/app/landing-page-project-repository.smoke.test.ts:9`, `apps/creative-app/src/app/creative-api-contract.test.ts:18`
- **Evidence:** These tests compute `repoRoot` and `readFileSync` backend Kotlin (`AssetController.kt`, `CreativeLandingPageProjectRepository.kt`, `CreativeController.kt`, …), then assert `toContain` on Kotlin source. `boundaries.yml` forbids `apps/** → services/**`; this is a filesystem-read end-run that re-creates that coupling and breaks on any backend rename/move.
- **Why this severity:** Test-only `readFileSync` (not a real import, so no runtime boundary violation), but brittle. **Consensus:** 2/2 real, both LOW. _(Correction: it's **3** files, not 2 — the draft undercounts; `creative-api-contract.test.ts` does the same at larger scale across 9+ `.kt` files.)_ **Fix:** Replace cross-layer source greps with contract-level assertions against `@wa-aas/creative-contracts`, or move backend invariants into the owning service's Kotlin test suite.

---

## Positive Verifications (confirmed clean — recorded so prior `[done]`s are corroborated, not just trusted)

These were checked specifically because a false "secure/done" here could have exceeded LOW; verification confirmed each holds.

- **[CLEAN] Public renderer strips private `/backend/assets/.../download` URLs from published HTML** — `safePublicAssetUrl()` (`CreativeLandingPageRenderer.tsx:1737`) returns `""` for private backend asset URLs; a **real behavioral test** renders to HTML and asserts the string is absent (`:461-600`). This is on `apps/app-shell-app` (the mother app, **not** build-excluded) — the one place a regression would be a genuine public data exposure. (2/2 real, LOW/informational.)
- **[CLEAN] creative-app app-local type-check passes** (`tsc --noEmit` → EXIT 0; `tsconfig` extends an existing `tsconfig.frontend.base.json`). Note: green but **weak** — the base config sets `strict:false`, `skipLibCheck:true`, and (per the no-op finding above) covers ~2 files. (2/2 real, LOW.)
- **[CLEAN] `apps/** → services/**` boundary** — no ES `import`/`require` of `services/**` in app source; only string-literal paths in conformance tests. Cross-app and domains imports also clean. (2/2 real, LOW.)
- **[CLEAN] Contracts consumed from `@wa-aas/creative-contracts`, not hand-duplicated** — `write-api.ts`/`constants.ts` import API shapes from the contract package; `models/*` are thin re-exports. (2/2 real, LOW.)
- **[CLEAN] CSRF on creative mutations is on-by-default and fail-closed** — global `@ServerFilter("/backend/**")` enforces double-submit token + Origin validation; config defaults `enabled=true`, `localhost-bypass=false`. Only residual is operational misconfig (`localhost-bypass-enabled=true` in prod). (split 1–1; the dissent is "verified-negative, not a defect" — i.e. agrees it's secure.)
- **[CLEAN] No committed secrets; Cloudflare-for-SaaS is fail-closed** — secret scan found only design-token colors; the API token is `@Value`-injected with empty default; `cloudflare.saas.enabled` defaults `false`, so `provision()/refresh()` throw "not configured" by default; hostname provisioning is auth-gated (`requireLandingPagePublishAccess`) and org-stamped. (split 1–1; dissent = "verified-negative".)
- **[CLEAN] drizzle `schema.ts` is intentionally empty — no drizzle-vs-SQL drift possible** — SQL migrations are the sole source of truth and currently match Flyway `V98` byte-for-byte. (2/2 real, LOW.)
- **[NOTE] Preview-token lookup is org/workspace-unscoped by design** (`getProjectByPreviewToken`) — this is the standard public share-link pattern, re-checks the token in the write `WHERE`, and the primary token is a strong v4 UUID. Tenant isolation depends on token unguessability (see the weak-fallback LOW above). (2/2 real, LOW.)

---

## Rejected Findings (both lenses refuted)

- **[REJECTED] "Committed build artifact `tsconfig.tsbuildinfo` is tracked"** — FALSE. `git ls-files` returns **empty** for the path (exit 0 ≠ tracked); the file is untracked and already covered by `.gitignore` (`*.tsbuildinfo`, line 33). The draft misread `git ls-files`. (0/2 real.)
- **[REJECTED] "App-local `biome.jsonc` disables the recommended ruleset"** — FALSE. Biome's `linter.rules.recommended` **defaults to true** when unspecified, and root `biome.jsonc` sets `"root": false`, enabling the Biome 2.x config cascade into nested configs without `extends`. Empirically, the app's `biome lint .` fires recommended-only rules (`noExplicitAny`, `noTemplateCurlyInString`, …) absent from the app config. The app-local lint is **not** a weak ~14-rule gate. (0/2 real.)
- **[REJECTED] "App loads stale `@wa-aas/ui-kit` mirror copies at runtime for 4 components"** — FALSE at runtime. The mirror **is** stale for 4 files (Jun-11 vs app Jun-15), but `next.config.ts`'s `NormalModuleReplacementPlugin` (`:15,77-86`) rewrites every `@wa-aas/ui-kit/apps/creative-app/src/app/features/*` request **back to the app's own source** before resolution (webpack is forced by `run-next-subapp.mjs`), plus explicit aliases cover `landing-page-builder`/`roadmap-creative`. The running app loads the current code, not the stale mirror. (The dual-source ownership itself is the separate confirmed MEDIUM #16.) (0/2 real.)
- **[REJECTED] "Gap-analysis market-parity gaps (no CMS, no reusable class system, entry-only animations) are defects"** — FALSE as defects. The cited facts hold (`AnimationConfig` is entry-only; `collection` exists without a CMS model), but these are **forward-looking roadmap pillars** on a deliberately-scoped "best-in-class landing pages" target (recorded decision at `GAP_ANALYSIS:90-96`), not bugs in shipping code. (0/2 real; informational.)

---

## Methodology & Provenance

- **Workflow:** `wf_da4377a9-003` — pipeline of 6 dimension reviewers → per-finding 2-lens adversarial verification (started as each dimension completed). **82 agents, ~2,800k subagent tokens, 868 tool calls, ~39 min wall-clock.**
- **Severity calibration:** reviewers were told CRITICAL/HIGH require a live, shipping, exploitable, or data-loss defect; `apps/creative-app` is build-excluded/transitional, so frontend defects cap at MEDIUM unless their backend code ships (`chat-gateway`/`app-shell`).
- **Consensus rule:** a finding is *confirmed* when ≥1 lens rates it real; rejected when both refute. 3 findings (`XX`-junk framing, CSRF, secrets) were 1–1 splits where the dissent was "verified-negative, not a defect" — i.e. agreement on the facts.
- **Corrections incorporated:** lens corrections that materially change a claim are inlined per finding (notably: the `_advanced_dupe` dirs are **live routes** not junk; the optimistic-write runner is **unwired**; `creative-contracts` is mid-relocation on this `cleanup/app-shell-structure` branch; `getDrizzleDatabaseUrl` is **missing from both** contracts packages; `publishState` is merged not clobbered in the LWW path).
- **Prior reports re-verified:** `LANDING_PAGE_BUILDER_INDEX.md` (stale), `APP_SHELL_DRIFT_REPORT.md` (creative DB row obsolete), `CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS_2026-06-15.md` (current/authoritative), `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`.

### Suggested remediation order
1. **Promotion blockers (before creative-app enters the default build):** fix `check-types` to cover real source (#9) and run it green; it is the prerequisite that surfaces everything `ignoreBuildErrors` (#10) hides.
2. **Shipping-surface security (live `chat-gateway` — do first regardless of promotion):** add role/permission gates to creative record writes (#22); allow-list `getAssetContent` media types + reject `data:text/html` at write time + fix the open redirect (#23).
3. **Data integrity:** add optimistic-concurrency tokens to landing-page saves (#27).
4. **Lockfile correctness:** resolve `@wa-aas/creative-contracts` to a home that survives the `app-shell-next` deletion and regenerate `bun.lock` (#18).
5. **Test confidence:** add a DOM stack + behavioral tests for the top builder surfaces (#33–#35).
6. **Hygiene:** dedupe Flyway `V98/V108` (#3); remove the `XX.&4/XX.&5` plugin dirs (#11); decide the design-system mirror ownership (#16).
