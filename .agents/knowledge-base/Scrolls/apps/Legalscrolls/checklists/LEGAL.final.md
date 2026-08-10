# LEGAL.final — Legal App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Legal-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** Legal cannot be promoted out of `transitional` and served to a paying customer until these close. Production-runtime proof, backend write completion, deployed-staging `/legal/*` smoke, and the registry/feature-flag go-live flip all live here.
- **P1 — Core capability & experience.** Makes the Legal workspace genuinely useful and differentiated (real e-signature, real templates). Not the release gate, but the reason to build the contract surface at all.
- **P2 — Hygiene, polish, mechanical, and closed.** CSS tokenization and already-complete gap-closure work kept for the record.

Generated 2026-07-11 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total` over checkbox rows only
(`^\s*[-*] \[.\]`); refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md](./LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md) | 8/35 | 27 open — 7 backend write-route families + clean Flyway apply + live/browser proof |
| **P0** | [LEGAL_APP_COMPLETION_CHECKLIST.md](./LEGAL_APP_COMPLETION_CHECKLIST.md) | 0/18 | 18 open — `/backend/legal` read/action proof, deployed `/legal/*` smoke, telemetry mapping |
| **P0** | [LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md](./LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md) | 26/33 | 7 open — deployed staging smoke + registry/flag/catalog promotion flip |
| **P1** | [legal-builders-workflows-checklist-2026-07-10.md](./legal-builders-workflows-checklist-2026-07-10.md) | 0/4 | 4 open — wire real e-signature, replace hardcoded templates, dedupe sandbox twin |
| **P2** | [legal-app.md](./legal-app.md) | 0/20 | 20 open — CSS tokenization hygiene (already 0 raw colors) |
| **P2** | [LEGAL_TEAM_NEEDS_GAP_CLOSURE_CHECKLIST.md](./LEGAL_TEAM_NEEDS_GAP_CLOSURE_CHECKLIST.md) | 29/29 | ✅ closed — full product/workflow gap closure |

Totals across active checklists: **63 done / 139 tracked** (~76 open).

---

## P0 — Ship-blockers

Nothing about Legal is promotable to a paying customer until these three close. Legal is
still registry-disabled and `status: transitional`; the common thread is **backend write
completion + a running gateway + deployed-staging proof**, none of which green unit tests
substitute for. The three overlap heavily — all converge on the deployed `/legal/*` smoke.

### [LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md](./LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md) — 8/35
The substantive open P0. Source surface, Flyway location (migrations moved into the scanned chat-gateway root and applied to live `wa_aas`), data-ownership/module-catalog reconciliation, and TS/typecheck resolvers are all closed. What remains: **seven backend write-route families** (request intake, matter writes, contract-builder persistence, compliance, IP, litigation, legal operations) — each must either write durable Legal records or render a clearly-disabled tracked control; plus a **clean from-scratch Flyway apply**, **authenticated `GET /backend/legal[/status]` against a running gateway**, and the full **live/browser proof** section (all deferred, gateway not running — only `wa-aas-app-shell-bridge` is up). Close the write routes before the two promotion checklists can complete.

### [LEGAL_APP_COMPLETION_CHECKLIST.md](./LEGAL_APP_COMPLETION_CHECKLIST.md) — 0/18
The promotion-gate index (no rows checked yet — it restates gates tracked with evidence elsewhere). Open work: keep Legal reads/actions on `/backend/legal`, confirm `/legal` renders the backend-backed Legal Operations dashboard, **deployed staging smoke for every canonical route** (`/legal/contracts`, `/contracts/new`, `/contracts/preview`, `/compliance`, `/intellectual-property`, `/litigation`), verify contract-builder + preview/send actions POST to `/backend/legal/contracts/actions`, confirm `/legal/documents/*`→`/crm/documents/*` redirects, map `legal.route.*` telemetry to dashboards, keep `legal.backend.miss`/`legal.data.stale`/`legal.mutation.failed` hooks wired, and align the document-signing runbook.

### [LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md](./LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md) — 26/33
The literal go-live flip gate; 79% done. Backend test (`:legal-service:test` green), local runtime rows, CRM handoff HTTP probe, design-system QA, component coverage, and runbook cleanup are all recorded. The 7 open rows are the **release flip itself**: run deployed staging `/legal/*` smoke (harness `bun run test:e2e:legal:staging` exists but is skip-by-default and **unrun** against a real deployed target — no staging URL/session in-shell), then apply the three promotion diffs in one commit (`module-catalog.yml` `transitional`→`ga`, `apps.yml` `enabled: true`, `feature-flags.yml` `legal.enabled: true`) and re-verify registry/route tests, lint, and check-types after flipping.

---

## P1 — Core capability & experience

The reason to build the Legal contract surface: a real, end-to-end contract builder. Not the
release gate, but where the differentiated product value lives.

### [legal-builders-workflows-checklist-2026-07-10.md](./legal-builders-workflows-checklist-2026-07-10.md) — 0/4
The Legal Contract Builder (A29) is a real 4-step doc wizard but three things keep it partial: **signature routing is status-model only** (`ContractParty.signatureStatus` pending|signed|declined) with **no e-sign provider integration**; the **contract-template gallery is hardcoded** static thumbnails/clause-counts shown when the clause library is empty (should be backed by `useLegalWorkspaceModel`); the draft-write path (`submitLegalContractDraftWrite` → `postLegalWrite`) needs confirming as complete. Plus a cross-app dedupe: reconcile with the app-shell **SANDBOX twin** `ContractBuilderPage.tsx` (A23, mock) and decide the canonical one.

---

## P2 — Hygiene, polish, mechanical & closed

Keep Legal healthy and keep the record straight; none of these block promotion or capability.

### Open
- **[legal-app.md](./legal-app.md) — 0/20.** Strict CSS tokenization for `apps/legal-app` (single CSS file, already **0 raw colors / 0 raw effects / 0 raw typography**, 72 custom-property declarations, 1 lone raw unit). Open rows are the standard tokenization/acceptance matrix: color/surface/spacing/radius/shadow/typography/motion/z-index tokens, reduced-motion + forced-colors legibility, visual parity review, and a post-migration build/type check. Low risk, mechanical.

### Closed (retained for evidence)
- **[LEGAL_TEAM_NEEDS_GAP_CLOSURE_CHECKLIST.md](./LEGAL_TEAM_NEEDS_GAP_CLOSURE_CHECKLIST.md) — 29/29 ✅.** Full Legal team gap closure — intake queue, matter ownership, deadline calendar, privilege affordances, search, contract-edit modeling, CRM handoff bridge, compliance/IP/litigation depth, and the entire Legal Operations layer (outside counsel, governance, privacy/regulatory, legal hold, operational reporting, notification/escalation, attachments, AI assist, policy/attestation, cross-app risk) — all landed with focused frontend + backend proof. This is **product/workflow completeness, not staging promotion** (that stays in the P0 promotion checklists). Retained for the record.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded by the active checklists above.
- [legacy/COMPLETION_CHECKLIST.md](./legacy/COMPLETION_CHECKLIST.md) — 34/36. The original "Pass 2 → promotion" completion checklist; its remaining open work (deployed staging smoke, promotion metadata) was lifted into [LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md](./LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md), which names it as its source.

Related lanes outside this directory (Legal-adjacent, owned elsewhere — tracked in `CHECKLIST_RYG_INDEX.md`):
- Design-system: `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/legal-app.md` (16/35), `.../app-pages/apps/legal-app.md` (1/6), `.../app-components/legal-components.md` (5/12)

---

## Suggested burn-down order

1. **P0 backend + runtime spine** — `LEGAL_APP_SURFACE_COMPLETION` seven write-route families + clean Flyway apply, then start a gateway and record authenticated `GET /backend/legal[/status]` and the live/browser proof rows.
2. **P0 deployed proof** — once a deployed staging URL + session exist, run `bun run test:e2e:legal:staging` to close the `/legal/*` smoke that gates all three P0 checklists (`LEGAL_APP_COMPLETION` route smokes + telemetry mapping, `LEGAL_APP_FINISH_PROMOTION` staging row).
3. **P0 go-live flip** — apply the three `LEGAL_APP_FINISH_PROMOTION` promotion diffs in one commit (`module-catalog` GA, `apps.yml` enable, `feature-flags` default true) and re-verify registry/route/lint/type checks.
4. **P1 capability** — wire a real e-signature provider and real templates in `legal-builders-workflows`, and resolve the sandbox contract-builder twin.
5. **P2** — fold `legal-app` tokenization into whatever styling pass you're already doing; don't schedule standalone. `LEGAL_TEAM_NEEDS_GAP_CLOSURE` is closed — leave it.
