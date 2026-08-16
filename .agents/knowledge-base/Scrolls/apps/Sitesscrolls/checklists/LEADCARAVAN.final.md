# LEADCARAVAN.final - Lead Caravan Site Completion Checklist Master Index

Generated: 2026-07-26
Last recounted from source: 2026-07-27
Owner source: `sites/leadcarvan`
Public host: `leadcaravan.com` / `www.leadcaravan.com`

This is the Lead Caravan-specific burn-down index. It does not replace the source
checklists; close implementation/proof rows in the owning checklist first, then
refresh this master when source state changes.

Counts are checkbox rows only (`- [ ]` / `- [x]`) from canonical active checklist
lanes. They are source-file counts, not intent-deduped counts, so duplicate
historical copies remain visible until the owning lane reconciles them — the
2026-07-27 direct site swarm was one such reconciliation and retired **165** rows
from source in two passes (143 in pass 1 across 12 owner checklists, a further 22
in pass 2 across 11; see the dated sections below), which is why the totals fell
rather than rose. Pass 2's 22 removals are proven row-by-row to be generated
`checklist-refresh:verification-follow-up` recheck rows, not body rows.

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

## 2026-08-16 DigitalOcean deployment ownership

Container builds, immutable image provenance, DigitalOcean deployment,
database migration/readback, and per-app backend population evidence are owned
by the
[DigitalOcean all-apps deployment checklist](../../../../../Scrolls/checklists/DIGITALOCEAN_ALL_APPS_LEADCARAVAN_DEPLOYMENT_CHECKLIST_2026-08-14.md).
That checklist derives the routed app inventory from the source manifest and
module catalog and fails closed when an app has not been promoted by its owner.

This master index still owns LeadCaravan public-site completion and all gates
that require an external owner or provider: authenticated browser behavior,
public route and DNS/TLS proof, payments, analytics dashboards, communications
providers, consent, content approval, and cross-app product-owner acceptance.
DigitalOcean infrastructure or container evidence may be linked from those
rows, but does not close them by itself. Historical Linode rows remain source
records; for current production-host proof, interpret their provider-specific
deployment portion through the DigitalOcean checklist while retaining their
public behavior and external-owner acceptance requirements here.

## Snapshot

| Bucket | Files | Done/Total | Open | Notes |
| --- | ---: | ---: | ---: | --- |
| Direct Lead Caravan site/source | 31 | 446/555 | 109 | `sites/leadcarvan` UX, checkout, content, forms, SEO, galleries, analytics, and site-generated rows |
| Runtime/App Shell/deploy support | 9 | 113/286 | 173 | Public host, login/launchpad, onboarding, Linode, Cloudflare, profile/team, and domain-separation support |
| Generated index/report checklists | 9 | 19/72 | 53 | Generated report/index execution rows that must be re-read, updated, or retired |
| Knowledge-base support | 6 | 124/147 | 23 | Stable support/legacy rows retained outside the active app lane |
| Cross-app Customer Success | 2 | 8/26 | 18 | Booking scheduler and launch-kit conversion checklists in the Customer Success lane |
| Cross-app CRM | 1 | 4/164 | 160 | CRM contacts integration checklist with Lead Caravan-specific UX/data rows |
| Report-shaped legacy artifact | 1 | 0/32 | 32 | Old report-lane checklist retained as source context, not the active owner |
| **Total filename-matched Lead Caravan checklists** | **59** | **714/1282** | **568** | Active/report lanes only; archive content refs are excluded |

Non-standard RYG markers are outside the table arithmetic: the same 59 sources
currently contain 21 partial `[~]` rows and 10 blocked `[!]` rows — both
unchanged by pass 2 and by the 2026-07-27 onboarding pass — for **599** total
non-complete rows across ordinary, partial, and blocked markers.

Recount status: on 2026-07-27, in a second reconciliation pass, every bucket
total, every per-checklist `Done/Total/Open` cell in P0/P1/P2, and the totals
line were re-derived directly from the 59 linked source files. The totals
**moved** from `704/1304` with 600 open to `705/1282` with 577 open; **eleven**
per-checklist cells were stale and are corrected below (pass 1 had corrected a
different set of twelve). All 59 relative links resolved; none is broken. The
counting rule is checkbox rows matched at line start allowing leading
indentation (`- [ ]`, `- [x]`, `- [~]`, `- [!]`, and `*`/`+`/numbered
bullet forms), which excludes `|`-prefixed table cells; no source in the set
actually contains a table-cell checkbox, so that exclusion is inert in practice.
One file still depends on the indentation tolerance:
`leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md` counts
`65/68` because its three indented option-selection rows (`0a`/`0b`/`0c`) are
real decision rows; an indentation-strict rule would report `64/65` for that
file alone (and `704/1279` repo-wide). Every other source is invariant under
both rules — re-confirmed against all eleven files pass 2 changed.

## 2026-07-26 Phase Execution Update

- P0 batch 1 retired 28 stale verifier follow-up rows after attaching row-local
  source evidence to the original conversion-tracking and Auth.net/NMI claims.
  The Meta/GA4/TikTok configuration row, both sandbox-charge rows, the Finance
  snapshot row, and both existing partial rows remain open.
- The App Shell auth test boundary no longer runtime-imports `next/server` from
  outside the Next package. Current-checkout proof is `29/29` focused
  signup/security/verification/accessibility tests, `26/26`
  handoff/password/onboarding tests, and a green App Shell `check-types`.
- Four create-account owner rows closed from that proof. The current-checkout
  Playwright smoke, duplicate production probe, configured-production
  bot/origin proof, and backend token lifecycle proof remain open.
- Current ordinary P0 source state is **205/671**, with **466 open**. P1 and P2
  counts remain at their frozen baseline until their owner batches execute.

## 2026-07-27 Direct Site Swarm Update — Pass 1

> Historical record. Every figure in this section was true when it was written
> (pass 1, ledger stamped 13:21). It is preserved verbatim and is **not**
> restated as current; the live numbers are in the Snapshot table above and in
> the Pass 2 section below.

> An earlier same-day entry under this exact heading claimed "0 rows flipped"
> and "the master index was already accurate". It came from a misfired run of
> this workflow whose per-checklist input list arrived empty, so it scouted and
> implemented nothing. That entry is **superseded and replaced** by the text
> below; it is not a separate finding, and git history should be read with that
> in mind. Only its site test/type/build gate was real, and this run's gate
> agrees with it in verdict.

- **Rows flipped: 66** across 12 owner checklists — header category variants 14,
  niche booking calendar 23, surveys improvement 8, animations gallery 6, charts
  page 5, live content editor 4, sites-match-look 3, design upgrades 2, site
  completion 1. Header/footer roadmap, CRM contact sync, and SEO guides flipped
  none.
- **Implementer claims disputed by independent verification: 107.** By lane:
  header/footer roadmap 46, design upgrades 24, SEO guides 19, live content
  editor 10, sites-match-look 5, and one each in site completion, surveys
  improvement, and charts page. Header category variants, animations gallery,
  niche booking calendar, and CRM contact sync drew no disputes. No checklist
  reached complete — **0 of 12**.
- **How 66 flips produce only +29 done.** Ordinary `done` moved `675` → `704`
  (+29) while ordinary `total` moved `1447` → `1304` (−143), so open fell by
  172 = 29 flipped in place + 143 removed from source. Roughly 37 of the 66
  flips and effectively all 107 disputes landed on auto-generated
  `<!-- checklist-refresh:verification-follow-up -->` recheck rows, which the
  verifiers retire by deletion rather than by ticking. All 143 removals sit
  inside the 12 swarm-touched files; the other 47 sources are stable in row
  count. The cleanest instance is the header/footer roadmap: 0 flips, 46
  disputes, `119` → `73`, open `54` → `8`, with its non-follow-up body
  unchanged at 65 done / 3 open. The reconciliation is approximate by a row or
  two, not exact — a `checklists:refresh` appended 3 fresh recheck rows to the
  charts-page checklist at 13:11 while this recount was running.
- **Stale per-checklist rows found: 12**, all corrected below — site completion,
  niche booking calendar, and CRM contact sync in P0; design upgrades,
  header/footer roadmap, header category variants, animations gallery, charts
  page, live content editor, SEO guides, surveys improvement, and
  sites-match-look in P1. Every other cell reproduced exactly. All 59 relative
  links resolved; none is broken. Current section subtotals — which supersede
  the figures quoted in the 2026-07-26 section above — are P0 `206/640` with 434
  open, P1 `324/376` with 52 open, and P2 `174/288` with 114 open (unchanged)
  — all three **as of Pass 1**; see Pass 2 below for the current figures.
  The whole movement is contained in the Direct Lead Caravan site/source bucket
  (`416/720` → `445/577`); the other six buckets are unchanged to the row.
- **Proof-gated rows: 114 of the 631 non-complete rows cannot close from
  source.** These are the open/partial/blocked rows whose text asserts
  live-host, public-DNS, Linode/Cloudflare/tunnel, deployed-production,
  real-login/session, payment-provider (Authorize.Net/NMI/Square/wallet),
  analytics-dashboard (GA4/Meta/TikTok/Clarity), webhook, or browser/E2E
  behavior. Per this file's Proof Rules, reading source cannot satisfy any of
  them; they need a live probe, a provider or analytics dashboard, or a browser
  run. This 114 is derived by keyword scan over the text of the 631 non-complete
  rows and is approximate, not row-audited, unlike the exact `704/1304` and 631
  figures above; it is also unrelated to the 172-row open decrease and should
  not be netted against it. The largest concentrations are the CRM contacts
  integration lane (19), the dynamic-onboarding implementation lane (17), the
  mobile-onboarding report lane (13), CRM contact sync (9), site completion (8),
  Linode serving (8), and dev-mode server (8). The entire 182-row open remainder
  of the Runtime/App Shell/deploy bucket is runtime-gated by construction.
- **Site gate: green on first run, no fixes applied.** `bun test
  sites/leadcarvan/src` passed `213/213` across 15 files with 817 `expect()`
  calls in 20.37s; `bun run --cwd sites/leadcarvan check-types` exited `0` with
  `0 errors, 0 warnings, 12 hints` over 174 files (the only hint in a
  swarm-touched file is the cosmetic `form-engine.js:729 ts(80006)`); `bun run
  --cwd sites/leadcarvan build` exited `0`, emitting 137 pages in 13.74s after
  the icon-index (55 icons / 154 usage sites) and sitemap-page-index (137 pages)
  prebuild generators ran. No file in the repo was modified by the gate.
  `sites/leadcarvan/dist` is current: written 13:07:58 today by the supported
  build path only, `find src public -type f -newer dist/index.html` is empty,
  and the swarm-touched `dist/form-engine.js` / `dist/styles.css` are
  byte-identical to their `public/` sources. Never hand-edited.
- **Gate coverage gap:** three swarm-changed files sit outside the verified
  surface — `sites/bookwithbenji/public/styles.css`,
  `sites/oneandonlybenji/public/styles.css`, and
  `sites/oneandonlybenji/src/components/SiteFooter.astro`. The `.astro` change
  would only be caught by that site's own build or `astro check`. Green here is
  a statement about `sites/leadcarvan` only.
- No umbrella row in the burn-down below was newly ticked. The recount shows no
  area fully closed — the closest are design upgrades `30/35`, animations
  gallery `16/19`, header/footer roadmap `65/73`, header category variants
  `14/20`, live content editor `24/32`, and SEO guides `30/40`, while whole
  lanes remain at `0/N` (Cloudflare state `0/8`, mobile onboarding `0/41`,
  booking scheduler `0/16`, state-of-the-art `0/32`).
- This pass counted rows only. It re-adjudicated no flip and no dispute, flipped
  no box in any source checklist, ran no checklist refresh or archive generator,
  and made no commit.
- Shared ledger:
  `.agents/reports/evidence-and-runs/leadcaravan-direct-site-swarm-2026-07-27.md`.

## 2026-07-27 Direct Site Swarm Update — Pass 2

Second real swarm pass of the day, over the same owner lane. Pass 1 above is a
separate, legitimate, preserved record; nothing below supersedes it.

- **Rows flipped: 1. Net change in checked rows: +1.** They agree exactly, so
  there is no gap to explain this time — unlike pass 1, whose headline "66
  flipped" netted to only +29 durable closures. The single flip is
  `leadcaravan-charts-page-improvements-2026-07-21.md`, row *"1. Palette
  contrast: raise dark chart-1 L and lower light chart-4 L"*, `[ ]` → `[x]`.
  Ordinary done moved `704` → `705`. Every other checklist flipped none.
- **The number that would overstate progress is the open count, not the flips.**
  Open fell 23 (`600` → `577`), but only **1** of those 23 is a genuine closure.
  The other **22** are generated
  `<!-- checklist-refresh:verification-follow-up -->` recheck rows that the
  verifiers retired by deletion. Read the durable figure as **+1**, not −23.
- **Baseline-diff proof that no substantive row was lost.** A pre-pass snapshot
  of all 45 target checklists was taken before this pass ran (pass 1 had none,
  because `.agents/Scrolls/` is gitignored). The snapshot's composite count
  reproduces the pass-1 totals **exactly** — `704/1304`, 600 open, 21 partial,
  10 blocked — so the master was accurate at pass 1 and every delta here is
  attributable to pass 2 alone. Row-by-row across the 11 changed files: **26
  generated recheck rows removed, 4 added (net −22, matching `1304` → `1282`);
  24 substantive rows "removed" and 24 substantive rows added, pairing 1:1 with
  the identical marker in the identical file** — those are rows *reworded in
  place* (evidence citations added, `HISTORICAL` scope caveats added, "stays
  OPEN — deploy/runtime gate" annotations added), not deletions. **No
  substantive body row was removed in this pass.** Nothing to name, because
  there is no loss to name.
- **Implementer claims disputed by independent verification: 4** — niche booking
  calendar 2, site completion 2. Nine of the eleven checklists drew none.
  **Deferred: 76** rows across the 11 — site completion 15, CRM contact sync 12,
  SEO guides 10, live content editor 8, header/footer roadmap 7, niche booking
  calendar 5, design upgrades 5, surveys improvement 4, charts page 4,
  sites-match-look 3, animations gallery 3. Deferred is a separate notion from
  proof-gated and must not be added to it. **No checklist reached complete — 0 of 11.**
  This pass counted rows; it re-adjudicated no flip and no dispute.
- **Stale per-checklist rows found: 11**, all corrected below — site completion,
  niche booking calendar, and CRM contact sync in P0; design upgrades,
  header/footer roadmap, animations gallery, charts page, live content editor,
  SEO guides, surveys improvement, and sites-match-look in P1. Header category
  variants, which pass 1 corrected, reproduced exactly this time. All 59
  relative links resolved; **none is broken**. Current section subtotals: P0
  `206/635` with 429 open (was `206/640`/434), P1 `325/359` with 34 open (was
  `324/376`/52), P2 `174/288` with 114 open (unchanged). As in pass 1 the whole
  movement is contained in the Direct Lead Caravan site/source bucket
  (`445/577` → `446/555`, open `132` → `109`); the other six buckets are
  unchanged to the row.
- **Proof-gated rows: 99 of the 608 non-complete rows cannot close from
  source.** These are the open/partial/blocked rows whose text asserts
  live-host, public-DNS, Linode/Cloudflare/tunnel, deployed-production,
  real-login/session, payment-provider (Authorize.Net/NMI/Square/wallet),
  analytics-dashboard (GA4/Meta/TikTok/Clarity), webhook, or browser/E2E
  behavior. Per this file's Proof Rules, reading source cannot satisfy any of
  them. Largest concentrations: Linode serving (12), dynamic-onboarding
  implementation (12), CRM contacts integration (12), site completion (9),
  dev-mode server (8), mobile-onboarding report (7), state-of-the-art (6), CRM
  contact sync (5). **This 99 is not a measured decrease from pass 1's 114**:
  it is a fresh keyword scan whose term list is not identical to pass 1's,
  which was not recoverable. Like pass 1's figure it is approximate and not
  row-audited, unlike the exact `705/1282`, 577, and 608 counts above, and it
  must not be netted against the 23-row open decrease.
- **Site gate: green on first run, no fixes applied, nothing modified.** `bun
  test sites/leadcarvan/src` passed **216/216** across 15 files with 835
  `expect()` calls in 22.17s (includes the swarm's new
  `src/header-menu-ux.test.ts`); `bun run --cwd sites/leadcarvan check-types`
  exited `0` with `0 errors, 0 warnings, 12 hints` over 174 files (all 12 hints
  pre-existing); `bun run --cwd sites/leadcarvan build` exited `0`, emitting
  **137 pages in 16.23s** after both prebuild generators ran.
  `sites/leadcarvan/dist` is current — all 207 files have mtime ≥ 15:10:56,
  `find dist -name '*.html' | wc -l` = 137 matching the build's page count, and
  it was regenerated only through the supported build path. Never hand-edited.
- **Gate coverage gaps carried on the record.** (a) The gate is
  `sites/leadcarvan`-only. (b) The swarm's
  `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanNicheCatalogRepositoryMergeTest.kt`
  (6 `@Test` methods) is `services/**`, not `apps/**`, and was **not** compiled
  by this gate; the swarm self-reported `:app-shell:compileKotlin` on its own
  row and that claim is unverified here. (c) `sites/leadcarvan/public/sitemap.xml`
  is hand-maintained, is *not* produced by `scripts/build-sitemap-index.mjs`,
  is 3 days stale, and carries 54 `<loc>` entries against 137 built HTML pages;
  `src/route-parity.test.ts` does not assert sitemap↔page parity. Pre-existing
  content drift, outside all three gate checks, unedited — flagged for the
  owning lane.
- No umbrella row in the burn-down below was newly ticked. The recount shows no
  area fully closed — the closest are design upgrades `30/34`, animations
  gallery `16/18`, header/footer roadmap `65/68`, header category variants
  `14/20`, live content editor `24/27`, charts page `6/8`, and SEO guides
  `30/39`, while whole lanes remain at `0/N` (Cloudflare state `0/8`, mobile
  onboarding `0/41`, booking scheduler `0/16`, state-of-the-art `0/32`).
- This pass flipped no box in any source checklist, ran no checklist refresh or
  archive generator, and made no commit.
- Shared ledger (Pass 2 appended, pass 1 preserved):
  `.agents/reports/evidence-and-runs/leadcaravan-direct-site-swarm-2026-07-27.md`.

## 2026-07-27 Dynamic Onboarding Implementation Pass

First pass against a non-Direct bucket. Scope was one owner checklist —
`leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md`, the
largest single file on this index — not the site lane.

- **Rows flipped: 9**, all independently verified. `18/157` → `27/157`, open
  `139` → `130`; `Partial:` notes `13` → `10` (each converted to `Evidence:`
  rather than left contradicting a checked box).
- Closed rows are Phase 1/3/4 contract and registry definitions: niche
  lifecycle/replacement with cycle detection, blueprint plan-eligibility plus
  missing-question and integration-prerequisite declarations, unknown/archived/
  merged niche behavior, slug and quiz-branch determinism, alias-collision
  proof, task-state semantics, registry onboarding descriptors, and their
  validation.
- Proof: `bun test apps/app-shell-app/contracts/platform/src` → `50 pass`,
  `0 fail`; package-scoped `tsc --noEmit` → exit `0`.
- **2 claims rejected** by independent verification and left open: the auth
  compatibility row (only the App Shell route layer was proven, and two of its
  five journeys depend on an open backend row in the same subsection) and the
  registry permission-preservation row (see the defect below).
- **Scouts found 13 reachable rows against 41 gated.** The conductor's
  pre-launch estimate of 25–35 was too high; recorded so the next pass sizes
  this file realistically.
- Bucket effect: Runtime/App Shell/deploy support `104/286` → `113/286`, open
  `182` → `173`. Totals `705/1282` → `714/1282`, open `577` → `568`. Total row
  count is unchanged at `1282` — no row was added or retired this pass, and the
  recount reproduces the delta exactly as +9 done / −9 open.

**Open defect found by this pass (not introduced wholesale by it).**
`apps/app-shell-app/src/lib/workspaceRegistry.test.ts` is red at `12 pass /
9 fail`. Attribution was measured, not assumed: with `HEAD` copies of
`services/App-Shell/platform/app-registry/apps.yml` and
`apps/app-shell-app/platform/app-shell-sdk/src/index.ts` restored, the same
suite runs `13 pass / 8 fail`. So **8 failures pre-date this work and are
untracked**, and this pass introduced exactly **one**, in permission mapping
(`requires platform admin for operations workspace grants` expects `tech`,
receives `["admin"]`). The registry additions extend core fields
(`tenantScope`, `mfaRequired`, `policyOwner`, `owner`, `backendService` across
12 apps), and `workspaceRegistry.ts` both imports that SDK and reads `apps.yml`
at runtime. The changes remain uncommitted on disk pending a decision to fix
the one regression or revert both files.

**Still blocked and unchanged by this pass.** Phase 0 runtime provenance is not
aligned — the App Shell container remains mounted from another checkout — so
every runtime, authenticated-browser, live/public, and database-readback row
stays open, along with all 8 `[gate]` rows. Backend Kotlin could not be
compiled in this environment: three attempts failed on offline plugin
resolution, a `fileHashes` lock held by a concurrent build, and finally KSP
`failed to make parent directories` after 18 minutes — a 9p filesystem failure,
not a source error. Rows whose only remaining gate is backend compile or
backend test therefore stay open by the checklist's own rules.

## Completion Burn-down

- [ ] Close the public/live serving spine: origin, fallback, Linode, Cloudflare, and `leadcaravan.com`/`www` route proof.
- [ ] Close the login, launchpad, create-account, onboarding, and profile/team support rows in their App Shell/runtime checklists.
- [ ] Close the money path: checkout UX, Authorize.Net/NMI provider proof, Square/wallet verification, and finance/tagging mirrors.
- [ ] Close conversion measurement: browser events, server-side dedup, GA4/Meta/TikTok/Clarity env IDs, consent banner, and dashboard confirmation.
- [ ] Close lead capture and booking: scheduler, launch-kit conversion, niche booking/calendar, CRM contact sync, smart fields, and survey flows.
- [ ] Close site content depth: live content editor, niche pages, SEO guides, charts page, high-traffic messaging, page index, and builder import.
- [ ] Close site design polish: design upgrades, animations, home motion, popup designs, asset audit/generation, header/footer roadmap, footer strategy, and header variants.
- [ ] Close generated report/index rows by re-reading the source reports, updating reality, and marking retired rows explicitly when the report is obsolete.
- [ ] Reconcile knowledge-base support rows and remove/convert duplicate active-vs-stable copies where the repo policy allows.
- [ ] Close cross-app Lead Caravan Customer Success and CRM rows in their owning app lanes; do not tick them from source inspection alone.
- [x] Run focused `sites/leadcarvan` build/test checks after source work and refresh `dist/` only through the supported site build path.
  - 2026-07-26 evidence: `bun test sites/leadcarvan/src` passed `190/190`; `bun run --cwd sites/leadcarvan check-types` completed with `0 errors`; the supported build generated 137 pages and current `sites/leadcarvan/dist`. Shared ledger: `.agents/reports/evidence-and-runs/leadcaravan-final-checklist-swarm-2026-07-26.md`.
  - 2026-07-27 re-proof (after the direct site swarm; replaces the misfired
    same-day entry): the gate re-ran green on first run with no fixes —
    `213/213` tests across 15 files with 817 `expect()` calls in 20.37s,
    `check-types` exit `0` with `0 errors, 0 warnings, 12 hints` over 174 files,
    build exit `0` emitting 137 pages in 13.74s, and `dist/` regenerated
    2026-07-27 at 13:07:58 through the supported build path only, with no source
    file newer than `dist/index.html`. Scope caveat: the gate is
    leadcaravan-only and does not cover the swarm's `sites/bookwithbenji` and
    `sites/oneandonlybenji` changes. Shared ledger:
    `.agents/reports/evidence-and-runs/leadcaravan-direct-site-swarm-2026-07-27.md`.
  - 2026-07-27 pass-2 re-proof (distinct run, larger test surface than the
    pass-1 entry above): green on first run with no fixes — `216/216` tests
    across 15 files with 835 `expect()` calls in 22.17s (now including
    `src/header-menu-ux.test.ts`), `check-types` exit `0` with `0 errors,
    0 warnings, 12 hints` over 174 files, build exit `0` emitting 137 pages in
    16.23s, and `dist/` regenerated through the supported build path only (207
    files all mtime ≥ 15:10:56; 137 `.html` files matching the build's page
    count). Scope caveats: leadcaravan-only; the swarm's
    `services/App-Shell/.../LeadCaravanNicheCatalogRepositoryMergeTest.kt` was
    not compiled by this gate; `public/sitemap.xml` is hand-maintained, stale by
    3 days, and unasserted by `src/route-parity.test.ts`. Shared ledger:
    `.agents/reports/evidence-and-runs/leadcaravan-direct-site-swarm-2026-07-27.md`.
- [ ] Run live/public/browser/provider proof before marking any row that claims deployed host, real checkout, real login, provider, or dashboard behavior.

## P0 - Live, Money, Auth, and Lead Capture

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [leadcaravan-site-completion-checklist-2026-07-01.md](../../../../../Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md) | 7/21 | 14 | global |
| [leadcaravan-linode-serving-checklist-2026-07-24.md](../../../../../Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md) | 6/21 | 15 | global |
| [LEADCARAVAN_CLOUDFLARE_STATE_2026_06_17_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARAVAN_CLOUDFLARE_STATE_2026_06_17_CHECKLIST_2026-07-23.md) | 0/8 | 8 | generated/global |
| [app-leadcaravan-subdomain-launchpad-checklist-2026-07-02.md](../../../../../Scrolls/checklists/app-leadcaravan-subdomain-launchpad-checklist-2026-07-02.md) | 12/14 | 2 | global |
| [leadcaravan-login-launchpad-diagnosis-2026-07-01.md](../../../../../Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md) | 11/15 | 4 | global |
| [leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md](../../../../../Scrolls/checklists/leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md) | 20/27 | 7 | global |
| [leadcaravan-dynamic-onboarding-audit-2026-07-22.md](../../../../../Scrolls/checklists/leadcaravan-dynamic-onboarding-audit-2026-07-22.md) | 6/7 | 1 | global |
| [leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md](../../../../../Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md) | 27/157 | 130 | global |
| [LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026_06_15_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026_06_15_CHECKLIST_2026-07-23.md) | 0/41 | 41 | generated/global |
| [leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md](../../../../../Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md) | 25/28 | 3 | global |
| [leadcaravan-checkout-ux-improvements-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md) | 9/9 | 0 | global |
| [leadcaravan-conversion-tracking-fix-2026-06-23.md](../../../../../Scrolls/checklists/leadcaravan-conversion-tracking-fix-2026-06-23.md) | 19/20 | 1 | global |
| [LEADCARAVAN_CLARITY_CONSENT_TRACKING_CHECKLIST_2026-07-24.md](LEADCARAVAN_CLARITY_CONSENT_TRACKING_CHECKLIST_2026-07-24.md) | 8/10 | 2 | Sitesscrolls |
| [LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md](../../CustomerSuccessscrolls/checklists/LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md) | 0/16 | 16 | CustomerSuccessscrolls |
| [LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md](../../CustomerSuccessscrolls/checklists/LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md) | 8/10 | 2 | CustomerSuccessscrolls |
| [leadcaravan-niche-booking-calendar-checklist-2026-06-20.md](../../../../../Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md) | 34/40 | 6 | global |
| [leadcarvan-crm-contact-sync-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md) | 19/27 | 8 | global |
| [crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md](../../CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md) | 4/164 | 160 | CRMscrolls |

## P1 - Site Experience, Content, and Design

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [LEADCARVAN_DESIGN_UPGRADES.md](../../../../../Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md) | 30/34 | 4 | global |
| [leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md) | 65/68 | 3 | global |
| [leadcaravan-footer-strategy-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md) | 14/14 | 0 | global |
| [LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026_07_10_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026_07_10_CHECKLIST_2026-07-23.md) | 14/20 | 6 | generated/global |
| [leadcaravan-animations-gallery-upgrade-2026-07-20.md](../../../../../Scrolls/checklists/leadcaravan-animations-gallery-upgrade-2026-07-20.md) | 16/18 | 2 | global |
| [leadcaravan-charts-page-improvements-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-charts-page-improvements-2026-07-21.md) | 6/8 | 2 | global |
| [leadcaravan-design-reference-improvements-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-design-reference-improvements-2026-07-21.md) | 10/10 | 0 | global |
| [leadcaravan-high-traffic-messaging-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-high-traffic-messaging-2026-07-21.md) | 7/7 | 0 | global |
| [leadcaravan-popup-designs-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-popup-designs-2026-07-21.md) | 5/5 | 0 | global |
| [leadcaravan-site-asset-audit-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-site-asset-audit-2026-07-21.md) | 5/5 | 0 | global |
| [leadcaravan-site-asset-generation-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-site-asset-generation-2026-07-21.md) | 6/6 | 0 | global |
| [leadcaravan-smart-fields-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-smart-fields-2026-07-21.md) | 5/5 | 0 | global |
| [leadcaravan-survey-experience-variation-2026-07-21.md](../../../../../Scrolls/checklists/leadcaravan-survey-experience-variation-2026-07-21.md) | 8/8 | 0 | global |
| [leadcarvan-home-redesign-motion-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-home-redesign-motion-2026-07-21.md) | 10/10 | 0 | global |
| [leadcarvan-live-content-editor-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcarvan-live-content-editor-checklist-2026-07-10.md) | 24/27 | 3 | global |
| [leadcarvan-niche-pages-improvement-checklist-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-niche-pages-improvement-checklist-2026-07-21.md) | 6/6 | 0 | global |
| [leadcarvan-seo-guides-checklist-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-seo-guides-checklist-2026-07-21.md) | 30/39 | 9 | global |
| [leadcarvan-survey-field-tiers-checklist-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-survey-field-tiers-checklist-2026-07-21.md) | 10/12 | 2 | global |
| [leadcarvan-surveys-improvement-2026-07-18.md](../../../../../Scrolls/checklists/leadcarvan-surveys-improvement-2026-07-18.md) | 17/18 | 1 | global |
| [leadcarvan-builder-import-all-pages-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcarvan-builder-import-all-pages-checklist-2026-07-10.md) | 8/8 | 0 | global |
| [leadcarvan-creative-builder-index-matrix-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-creative-builder-index-matrix-2026-07-21.md) | 5/5 | 0 | global |
| [leadcarvan-page-index-2026-07-21.md](../../../../../Scrolls/checklists/leadcarvan-page-index-2026-07-21.md) | 6/6 | 0 | global |
| [SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md](../../../../../Scrolls/checklists/SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md) | 18/20 | 2 | global/cross-site |

## P2 - Generated, Support, and Legacy Reference

| Checklist | Done/Total | Open | Owner lane |
| --- | ---: | ---: | --- |
| [SITES_LEADCARVAN_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/SITES_LEADCARVAN_CHECKLIST_2026-07-23.md) | 6/6 | 0 | generated/global |
| [INDEX_REPORTS_SITES_LEADCARVAN_INDEX_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/INDEX_REPORTS_SITES_LEADCARVAN_INDEX_REPORT_CHECKLIST_2026-07-23.md) | 0/8 | 8 | generated/global |
| [LEADCARAVAN_PRODUCT_GALLERY_INDEX_2026_07_10_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARAVAN_PRODUCT_GALLERY_INDEX_2026_07_10_REPORT_CHECKLIST_2026-07-23.md) | 0/9 | 9 | generated/global |
| [LEADCARVAN_CREATIVE_BUILDER_TESTING_MATRIX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_CREATIVE_BUILDER_TESTING_MATRIX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md) | 0/9 | 9 | generated/global |
| [LEADCARVAN_FOOTER_INDEX_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_FOOTER_INDEX_CHECKLIST_2026-07-23.md) | 0/10 | 10 | generated/global |
| [LEADCARVAN_FOOTER_INDEX_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_FOOTER_INDEX_REPORT_CHECKLIST_2026-07-23.md) | 0/8 | 8 | generated/global |
| [LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md) | 5/5 | 0 | generated/global |
| [LEADCARVAN_HEADERS_INDEX_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_HEADERS_INDEX_REPORT_CHECKLIST_2026-07-23.md) | 8/8 | 0 | generated/global |
| [LEADCARVAN_SURVEY_QUESTION_INDEX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md](../../../../../Scrolls/checklists/LEADCARVAN_SURVEY_QUESTION_INDEX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md) | 0/9 | 9 | generated/global |
| [dev-leadcaravan-dev-mode-server-checklist-2026-06-27.md](../../../checklists/dev-leadcaravan-dev-mode-server-checklist-2026-06-27.md) | 43/55 | 12 | knowledge-base |
| [leadcaravan-header-category-theming-checklist-2026-07-10.md](../../../checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md) | 23/23 | 0 | knowledge-base |
| [leadcaravan-image-gallery-upgrade-checklist-2026-07-19.md](../../../checklists/leadcaravan-image-gallery-upgrade-checklist-2026-07-19.md) | 25/25 | 0 | knowledge-base |
| [leadcaravan-product-gallery-checklist-2026-07-10.md](../../../checklists/leadcaravan-product-gallery-checklist-2026-07-10.md) | 19/19 | 0 | knowledge-base |
| [leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md](../../../checklists/leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md) | 11/12 | 1 | knowledge-base |
| [leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md](../../../../../Scrolls/checklists/leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md) | 16/22 | 6 | global |
| [leadcaravan-token-teal-rename-checklist-2026-07-10.md](../../../checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md) | 3/13 | 10 | knowledge-base |
| [wa-aas-leadcaravan-domain-separation-checklist.md](../../../../../Scrolls/checklists/wa-aas-leadcaravan-domain-separation-checklist.md) | 15/15 | 0 | global |
| [leadcaravan-state-of-the-art-checklist.md](../../../../../reports/checklists/leadcaravan-state-of-the-art-checklist.md) | 0/32 | 32 | report-shaped |

## Proof Rules

- Source review does not close live/public/payment/provider rows.
- A green DigitalOcean container/deployment gate does not close public-site,
  authenticated-browser, payment, analytics, communications-provider, content,
  or product-owner acceptance rows in this index.
- `dist/` freshness is proven by a current `sites/leadcarvan` build, not by editing built HTML directly.
- Public host claims require `leadcaravan.com` or `www.leadcaravan.com` HTTP/browser proof.
- Payment rows require sandbox or provider-dashboard proof with secrets redacted.
- App Shell rows under `apps/**` stay in their app/runtime owner checklists even when the host is `leadcaravan.com`.
