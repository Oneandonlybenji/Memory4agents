---
status: active
source-report: .agents/reports/strategy-and-assessments/TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md
source-basename: TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/TS_CONTRACTS_AND_DTOS_INVENTORY_2026_06_26_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# TS_CONTRACTS_AND_DTOS_INVENTORY_2026_06_26 — execution checklist

Source report: `TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md` (`.agents/reports/strategy-and-assessments/TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** TS Contracts & DTOs — All-Apps Inventory — sections: TL;DR; 1. The contract packages (canonical home: apps/app-shell-app/contracts/); 2. The aggregator — @wa-aas/contracts; 3. Per-app consumption map; 4. Findings & recommendations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/TS_CONTRACTS_DTOS_HYGIENE_CHECKLIST_2026-06-26.md` — 35/62 done (56%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **One canonical contract tree:** `apps/app-shell-app/contracts/<domain>/`, published as **14 `@wa-aas/<domain>-contracts` workspace packages** + 4 sub-packages under `contracts/data/`.
- [ ] Assess & close: **`libraries/contracts` is a git symlink** → `../apps/app-shell-app/contracts` (mode `120000`). It is **not** a duplicate and there is **no drift / no sync script**. Workspace globs (`apps/app-shell-app/contracts/*`, `/*/*`) register only the app-shell path. This symlink is the structural change introduced on this cleanup branch (commit `c76f526c`).
- [ ] Assess & close: **DTOs** live in each package's `data-models.ts` (or inline in a monolithic `index.ts`). They are **plain TypeScript `interface`/`type` definitions — compile-time only, no Zod / no runtime validation** in the contract layer (verified: zero `zod` references across the whole tree). All hand-written; no codegen feeds these TS packages today.
- [ ] Assess & close: **Aggregator:** `apps/app-shell-app/platform/contracts` = `@wa-aas/contracts`, which re-exports all domain packages and adds cross-cutting schemas (chat/crm/creative events, task/handoff/context JSON schemas).
- [ ] Assess & close: **Biggest hygiene gaps:** apps import 5–7 contract packages but most declare only their **own** in `package.json` (transitive imports resolved implicitly by the workspace), and several apps reach into contract **source** via deep relative paths (`../../../../libraries/contracts/<domain>/src/...`) instead of the package name. `tech-app` declares **zero** contract deps despite importing 5.

### Phase 3 — 2. The aggregator — @wa-aas/contracts

- [ ] Assess & close: TS: `app-data-models.ts`, `chat-events.ts`, `crm-events.ts`, `creative-events.ts`, `billing-credit-contract.ts`, barrel `index.ts`.
- [ ] Assess & close: JSON schemas: `chat-api-contract.json`, `task-schema.json`, `handoff-schema.json`, `context-schema.json` (+ examples).

### Phase 4 — 4. Findings & recommendations

- [ ] Assess & close: **Declared-dependency hygiene (medium).** Most apps import 5–7 contract packages but declare only their own. It works because Bun workspaces hoist everything, but it hides the real dependency graph and would break a stricter `boundaries`/isolation check or any non-hoisted install. `tech-app` (0 declared, 5 imported) is the worst case. → Add the imported `@wa-aas/*-contracts` to each app's `package.json` as `workspace:*`.
- [ ] Assess & close: **Deep relative imports into contract source (medium).** creative / finance / product / project-management / chat reach into `…/contracts/<domain>/src/<file>` by relative path instead of the package name (sometimes via the `libraries/contracts` symlink, sometimes via `app-shell-app/contracts`). This bypasses the package's public barrel and couples apps to internal file layout. → Export those symbols from the package `index` and import by package name (e.g. `feature-flags`, `routes`).
- [ ] Assess & close: **`libraries/contracts` symlink — document, don't "fix" (low).** It is intentional (back-compat alias for the old `libraries/`-layer path). Anyone running a "deduplicate contracts" pass should know it's a symlink, not a copy. Worth a one-line note in `apps/app-shell-app/contracts/README` and `module-catalog.yml`.
- [ ] Assess & close: **Layout uniformity (low).** Consider splitting the four monolithic `index.ts` packages (customer-success, legal, game, product) into `data-models.ts` + `api-contract.ts` to match the rest, so "the DTOs" are findable in a consistent place.
- [ ] Assess & close: **No runtime validation at the contract boundary (medium, by-design call-out).** DTOs are compile-time TypeScript only — there is no Zod/schema parsing in the contract packages. Untrusted payloads (API responses, request bodies) are trusted structurally at the type level; any runtime guard lives in app/service code, not the shared contract. Fine if intentional, but worth an explicit decision — if runtime safety is wanted, the contract layer is the natural place to add it (e.g. paired Zod schemas or generated validators).
- [ ] Assess & close: **Codegen (informational).** Despite a Kotlin/TS model generator under `services/App-Shell/model-management`, these TS contract packages are hand-written. `apps/app-shell-app/model-inventory/out/contracts` holds JSON introspection artifacts only — it does not emit these packages. If/when generated-over-hand-written is enforced for the TS surface, this is the gap.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
