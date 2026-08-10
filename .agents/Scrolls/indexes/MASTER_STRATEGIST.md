# Master Strategist — Strategy Control Surface

> **What this is.** One control layer over every strategy/plan doc in the repo and
> the execution checklists they drive. It groups strategy by the **five work
> categories** the machine indexes already use, pins the **roadmap** those
> categories burn down, and links to the backing indexes for live numbers. Use it
> to decide *what strategy we're pushing on* and *which checklists move the needle*.
>
> **This doc is a control layer, not a data source.** It intentionally does **not**
> re-list every per-checklist percentage — those go stale the moment anyone runs a
> refresh. Top-line and roadmap structure are inlined with an explicit as-of stamp;
> everything volatile is a link down to the generated index that owns it.
>
> **Snapshot stamp:** structural numbers below are **as of 2026-07-11**. Refresh the
> live numbers with `bun run checklists:refresh`, then re-read the backing indexes.

---

## How to use this

1. **Set direction** — pick the pillar (one of the five categories below) you want to
   advance this cycle. Each pillar names its headline strategies and current posture.
2. **Find the work** — follow a strategy's link into
   [`STRATEGY_DOC_INDEX.md`](./STRATEGY_DOC_INDEX.md) for its attached checklist(s) and
   the live completion split.
3. **Sequence it** — the [Roadmap](#roadmap--what-gets-worked-next) section orders the
   untouched (red) work into milestones and lists the active (yellow) work in flight.
4. **Drive it** — use the `/red`, `/yellow`, `/green` checklist commands to advance and
   verify boxes; `bun run checklists:refresh` re-derives every number this doc points at.

## Source-of-truth map

This doc sits **above** the generated indexes. Trust the backing index for any number;
trust this doc for *grouping and priority*.

| Backing index | Owns | Regenerate | Notes |
| --- | --- | --- | --- |
| [`CHECKLIST_RYG_INDEX.md`](./CHECKLIST_RYG_INDEX.md) | Every checklist's R/Y/G state, the "Everything In Progress" dashboard, roadmap milestones | `bun run checklists:refresh` (**live** — wired) | The authority for completion %. |
| [`STRATEGY_DOC_INDEX.md`](./STRATEGY_DOC_INDEX.md) | 168 strategy docs under `.agents/**` → attached checklist(s) → dual GYR (implementation vs checklist) | `bun run strategy:verify:write` (**live** — wired 2026-07-11) | `strategy:verify` = report-only; `:write` regenerates + snapshots; `:check` fails on broken links or any red (CI gate). Implementation GYR is hand-authored in `strategy-impl-ratings.json` — the script only carries it through. |
| [`REPORT_DOC_INDEX.md`](./REPORT_DOC_INDEX.md) | Same checklist roll-up over `.agents/reports/**` | `scripts/quality/strategy-report-index.mjs` | Report-lane companion. |
| [`strategies/INDEX.md`](../strategies/INDEX.md) | Older flat "Master Index" of 120 strategy docs by lane (incl. `apps/`, `sites/`, `services/`) | static snapshot (2026-06-26) | **Stale predecessor.** Useful only because it also lists strategy docs *outside* `.agents/` that `STRATEGY_DOC_INDEX.md` does not cover. Prefer this doc. |

**Coverage caveat.** `STRATEGY_DOC_INDEX.md` is scoped to `.agents/**`. A handful of
strategy docs live under `apps/`, `sites/`, and `services/` (see `strategies/INDEX.md`
lanes) and are **not** in its counts. Where a pillar depends on one of those, it's linked
directly.

---

## Top-line dashboard — Everything In Progress

**4,757 / 8,580 (55%) tracked checkbox rows complete** across all app/tool/site roll-ups
(as of 2026-07-11, from [`CHECKLIST_RYG_INDEX.md`](./CHECKLIST_RYG_INDEX.md#everything-in-progress)).
One row per surface; each links its `*.final.md` master roll-up. **These move — re-read the
backing index for current numbers.**

| Surface | Progress (2026-07-11) | Roll-up |
| --- | --- | --- |
| **Sites** | 704 / 948 (74%) | [SITES.final.md](../../knowledge-base/Scrolls/apps/Sitesscrolls/checklists/SITES.final.md) |
| **Tech** | 97 / 116 (84%) | [TECH.final.md](../../knowledge-base/Scrolls/apps/Techscrolls/checklists/TECH.final.md) |
| **Finance** | 198 / 296 (67%) | [FINANCE.final.md](../../knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE.final.md) |
| **CustomerSuccess** | 146 / 233 (63%) | [CUSTOMER_SUCCESS.final.md](../../knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS.final.md) |
| **Product** | 276 / 436 (63%) | [PRODUCT.final.md](../../knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT.final.md) |
| **Chat** | 595 / 957 (62%) | [CHAT.final.md](../../knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT.final.md) |
| **Sandbox** | 66 / 107 (62%) | [SANDBOX.final.md](../../knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/SANDBOX.final.md) |
| **Shell** | 577 / 989 (58%) | [shell.final.md](../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/shell.final.md) |
| **PM** | 701 / 1290 (54%) | [PM.final.md](../../knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md) |
| **Creative** | 1026 / 2252 (46%) | [CREATIVE.final.md](../../knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE.final.md) |
| **Legal** | 63 / 139 (45%) | [LEGAL.final.md](../../knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL.final.md) |
| **CRM** | 300 / 675 (44%) | [CRM.final.md](../../knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md) |
| **TOOLS** | 8 / 142 (6%) | [TOOLS.final.md](../../knowledge-base/Scrolls/apps/Toolsscrolls/checklists/TOOLS.final.md) |

**Checklist population (2026-07-11):** 28 Green (archived complete) · 168 Yellow (in flight) ·
41 Red (untouched). **Strategy population** (live, `bun run strategy:verify`): of 168 tracked
strategy docs, checklist-completion GYR is 🟢 6 · 🟡 77 · 🔴 11 · ⚪ 74 (no/empty checklist);
implementation GYR (agent-judged) is 🟢 28 · 🟡 29 · 🔴 8 · ▫️ 103 unrated. **97/168 strategies
are attached to ≥1 checklist; 71 are unlinked** — an unlinked strategy is a real gap, listed in
`STRATEGY_DOC_INDEX.md → Unlinked strategies`.

---

## Strategy portfolio — grouped by work category

Five categories, matching the grouping in `CHECKLIST_RYG_INDEX.md` so the numbers reconcile.
Each row's **Impl** / **Checklist** flags are the frozen 2026-07-10 GYR from
`STRATEGY_DOC_INDEX.md`; follow the link there for the live checklist split. `▫️` = implementation
unrated. Rows are the headline strategies per pillar, not the full set — the backing index has all 160.

### 1. App & Product Completion
*Customer-facing app finish work, feature parity, product completion.*

| Strategy | Impl | Checklist | Read |
| --- | :--: | :--: | --- |
| Web Apps Production-Readiness Strategy | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Service & App-Shell Development Strategy | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Revenue Wait Swarm Pack (12 checklists, revenue push) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Sub-Accounts Strategy (agency → client accounts) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Chat — Omni-App Orchestration & Tool-Use | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Chat — Experience Improvement | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| CRM — Production Readiness Plan | 🟡 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| CRM — Company Enrichment (93%) / Contact Enrichment | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| CRM — Conversation-Tree Agentic Optimization / Redesign / Sales Merge | ▫️ | 🟡/🔴 | [detail](./STRATEGY_DOC_INDEX.md) |
| PM — Collaboration IA / Dashboard Redesign / Launch Stabilization | ▫️ | 🟡 (21% / 9% / 1%) | [detail](./STRATEGY_DOC_INDEX.md) |
| Creative — Image Generation (90%) / Copy-Generation (88%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Creative — Animation Generation (0%, blocked/worktree) | ▫️ | 🔴 | [detail](./STRATEGY_DOC_INDEX.md) |
| Shell — Onboarding Activation / App Loading Experience | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Sandbox — Initial Stage Finish (84%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| 30-Day Tooltip Onboarding (per-app ×7, very early) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |

Cross-cutting completion trackers (not single-strategy): **`MUST_FINISH_MATRIX.md`** (GA
must-finish by module), **`PM_ROADMAP.md`** (Projects app phased roadmap), and the per-app
`*.final.md` roll-ups linked in the dashboard above.

### 2. Design System & UI Quality
*DS coverage, components, tokenization, styling, public-page quality.*

| Strategy | Impl | Checklist | Read |
| --- | :--: | :--: | --- |
| Design System Optimization Strategy (3 phases, ~2%) | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Design Tokenization Migration Plan | 🟡 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Component State Coverage Strategy (64%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| CSS & HTML Structural Cleanup Strategy (72%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Stylesheet & Token Management Strategy | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Loading Experiences Baseline Uniformity (100%) | ▫️ | 🟢 | [detail](./STRATEGY_DOC_INDEX.md) |
| App Header Class Strategy (55%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Keyboard Shortcuts Unification (91%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| app-shell-app — Folder-Structure + DS Consolidation (63%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| App-Shell & Apps — File-Structure Cleanup (1%) | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Frontend Feature API Refactor Plan | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Lead Caravan header/footer/product-gallery strategies | ▫️ | 🟡/🟢 | [detail](./STRATEGY_DOC_INDEX.md) |

> **Biggest single bucket:** `DS-checklists/app-components/*` (189/184 open on app-shell alone,
> plus per-app component sheets) is the largest open surface in the whole repo. See
> `CHECKLIST_RYG_INDEX.md → Design System & UI Quality`.

### 3. Platform, Runtime & Infrastructure
*Build, runtime source, production readiness, migration, launch, repo topology.*

| Strategy | Impl | Checklist | Read |
| --- | :--: | :--: | --- |
| Docker Volumes & Images Improvement (100%) | ▫️ | 🟢 | [detail](./STRATEGY_DOC_INDEX.md) |
| DOCKER_STRATEGY — container topology (76%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| CI/CD Blue/Green + Weekly Release Train | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Service Optimization Strategy (72%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Bun Build All-Scope Drift Elimination (76%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Bun Scripts — Dev-vs-Feature / Simplify & Test (75%) | 🔴/🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Root Start Scope Alignment (93%) / bun-run-dev Improvement (61%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Launchpad All Apps Load Strategy (9%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Server End-to-End Strategy (0%) | 🟢 | 🔴 | [detail](./STRATEGY_DOC_INDEX.md) |
| Server Launcher — Log UX / Shell UX / Agentic Browser VM | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Rust Browser Buildout Plan (79%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Cloudflare Buildout (0%) / Domain Strategy Review (68%) | 🟢/🟡 | 🔴/🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Build System Polyglot Plan (0%) | 🔴 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| .agents Markdown Reorganization (4 phases, 50%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Backend Migration Plan / Package Structure Migration | 🟢/🟡 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |

### 4. Security, Auth & Compliance
*Authentication, access control, guardrails, hardening, compliance, type-safety gates.*

| Strategy | Impl | Checklist | Read |
| --- | :--: | :--: | --- |
| RLS Tenant Isolation — Phased Implementation (72%) | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Auth Bot-Control Decision (80%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Full GA Audit Trail Policy | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Frontend Strict Mode Plan (9%) | 🔴 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Lead Caravan Auth.Net + NMI Payments (47%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| TS Contracts & DTOs — Improvement (56%) / Hygiene | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Unit Testing Strategy (proposal, unapplied) | 🔴 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Security Hardening Plan / CSRF & Origin Strategy | ▫️ | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |

### 5. Data, Automation & Integrations
*Data services, automation, eventing, communications, external integrations.*

| Strategy | Impl | Checklist | Read |
| --- | :--: | :--: | --- |
| Data Strategy (data-ownership contracts) (100%) | 🟢 | 🟢 | [detail](./STRATEGY_DOC_INDEX.md) |
| Database Migration Tooling Strategy (100%) | 🟢 | 🟢 | [detail](./STRATEGY_DOC_INDEX.md) |
| Database Upgrade Strategy (33%) | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| SQL Schema Improvement (99%) / SQL File Port-App Naming (99%) | 🟡 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Asset Storage Implementation (46%) | 🟢 | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Platform Events Strategy (live system; checklist 0%) | 🟢 | 🔴 | [detail](./STRATEGY_DOC_INDEX.md) |
| Redpanda Event Strategy | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Search Platform Strategy (75%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| WA-AAS Data Layer Population (67%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Config & User-Targeting Strategy (30%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Workflow Builder Strategy (34%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Temporal — Build Plan / Impl Spec / Workflow Packs | 🟡 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Agentic Swarm Daily Usage Strategy (60%) | ▫️ | 🟡 | [detail](./STRATEGY_DOC_INDEX.md) |
| Email Builder — Klaviyo/Beehiiv Parity (built) | 🟢 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |
| Controller Data-Flow Migration Backlog | 🟡 | ⚪ | [detail](./STRATEGY_DOC_INDEX.md) |

> **Watch the disagreements.** Rows where **Impl 🟢 but Checklist 🔴/⚪** (Platform Events,
> Cloudflare Buildout, Server End-to-End, Email Builder) mean *the thing is built but the
> checklist was never checked off* — cheap green wins, run `/red` or `/yellow` to reconcile.
> Rows where **Impl 🔴 but Checklist 🟡** mean *boxes checked without the code landing* — audit
> before trusting the %.

---

## Roadmap — what gets worked next

The roadmap lives in [`CHECKLIST_RYG_INDEX.md`](./CHECKLIST_RYG_INDEX.md) and is derived from
checklist state, so it re-sequences on each `bun run checklists:refresh`. Structure below is
stable; the counts are the 2026-07-11 snapshot.

### Red — untouched, sequenced into milestones (easiest → hardest)

41 red checklists, grouped into five roadmap milestones plus a verify/filter holding lane.

| Milestone | Checklists | Open tasks | Rough scale | Avg ease |
| --- | ---: | ---: | --- | :--: |
| **1** (quick wins) | 8 | 41 | ~9 days | 4.0/5 |
| **2** | 8 | 72 | ~4 weeks | 3.8/5 |
| **3** | 8 | 195 | ~6 months | 2.4/5 |
| **4** | 7 | 341 | ~11 months | 2.0/5 |
| **5** (hardest) | 7 | 551 | ~36 months | 1.0/5 |
| Verifying & filtering | 3 | 54 | ~4 weeks | 3.0/5 |

> **Start here each cycle:** Roadmap Milestone 1 (8 checklists / 41 tasks, ease 4/5) is the
> cheapest untouched work. Drive it with `/red`. Full per-checklist breakdown is under
> `CHECKLIST_RYG_INDEX.md → Red`.

### Yellow — in flight now

168 yellow checklists. **Yellow 1 – active** (20 checklists edited in the last 7 days, 548/1184
≈ 46%) is what's genuinely being worked right now — including
`sites-animation-improvements`, the leadcaravan checkout/header/footer set, the finance payfac
& provider-rotation work, and `DS-checklists/app-components/app-shell-components` (the single
largest open sheet). **Yellow 2 – stalled** (148 checklists) is prior work with no edit in 7
days — the re-activation backlog. Both are split across the same five categories in
`CHECKLIST_RYG_INDEX.md → Yellow`.

### Green — done & archived

28 archived-complete checklists (`CHECKLIST_RYG_INDEX.md → Green`). To archive a fully-complete
active checklist: `bun run checklists:refresh -- --archive-complete`.

---

<!-- strategy-reroll:auto:start -->

## Strategy re-roll attachments

- [strategy-reroll-2026-07-25.md](../../knowledge-base/Scrolls/strategies/rerolls/strategy-reroll-2026-07-25.md) — 208 strategy documents, generated 2026-07-25T19:58:17.794Z.

- [index-reroll-2026-07-25.md](../../knowledge-base/Scrolls/indexes/rerolls/index-reroll-2026-07-25.md) — 109 index document(s), generated 2026-07-25T20:30:19.311Z.
- [checklist-reroll-2026-07-25.md](../../knowledge-base/Scrolls/checklists/rerolls/checklist-reroll-2026-07-25.md) — 1378 checklist document(s), generated 2026-07-25T20:30:58.945Z.
- [report-reroll-2026-07-25.md](../../knowledge-base/Scrolls/reports/rerolls/report-reroll-2026-07-25.md) — 947 report document(s), generated 2026-07-25T20:31:48.380Z.
- [strategy-reroll-2026-08-01T11-50-51-151Z.md](../../knowledge-base/Scrolls/strategies/rerolls/strategy-reroll-2026-08-01T11-50-51-151Z.md) — 219 strategy document(s), generated 2026-08-01T11:50:51.151Z.
- [strategy-reroll-2026-08-03T09-41-58-252Z.md](../../knowledge-base/Scrolls/strategies/rerolls/strategy-reroll-2026-08-03T09-41-58-252Z.md) — 222 strategy document(s), generated 2026-08-03T09:41:58.252Z.
- [strategy-reroll-latest.md](../../knowledge-base/Scrolls/strategies/rerolls/strategy-reroll-latest.md) — 217 strategy document(s), generated 2026-08-03T10:52:41.211Z.
<!-- strategy-reroll:auto:end -->

## Governance

- **Refresh the numbers:**
  - `bun run checklists:refresh` — re-derives the dashboard, R/Y/G buckets, and roadmap milestones.
  - `bun run strategy:verify:write` — regenerates `STRATEGY_DOC_INDEX.md` (+ timestamped snapshot
    and digest); `bun run strategy:verify` is report-only. `bun run strategy:verify:strict` exits 1
    on broken strategy links **or any red checklist** — a "fully green?" gate, so it fails by design
    while reds remain (not a routine CI check). Drift over time:
    `bun run strategy:verify -- --horizon week|month|quarter|year`.
  - `bun run strategy:report:index` — regenerates the report-lane companion `REPORT_DOC_INDEX.md`.

  Re-read the backing indexes afterward.
- **Advance checklists:** `/red` (untouched roadmap milestones), `/yellow` (worked-on buckets),
  `/green` (drive toward done) — each adversarially verifies before checking a box.
- **Known drift to fix at source, not here:**
  1. `strategies/INDEX.md` is a 2026-06-26 static snapshot superseded by this doc + the
     generated indexes; it survives only for its non-`.agents/` coverage.
  2. 71 strategy docs have **no linked checklist** (`STRATEGY_DOC_INDEX.md → Unlinked`) — each
     is unaccountable strategy until a checklist is attached.

_Maintained by hand as a control layer. Last curated: 2026-07-11. When the pillar groupings or
source-of-truth map change, update this doc; the per-checklist numbers it points at update
themselves via `checklists:refresh`._
