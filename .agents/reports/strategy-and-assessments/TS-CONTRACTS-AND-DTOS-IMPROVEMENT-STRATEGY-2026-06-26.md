# TS Contracts & DTOs — Improvement Strategy

_Companion to `TS-CONTRACTS-AND-DTOS-INVENTORY-2026-06-26.md`. Turns that inventory's 6 findings into a sequenced, enforcement-backed plan. 2026-06-26 · branch `cleanup/app-shell-structure`._

## Guiding principles

1. **One source of truth.** `apps/app-shell-app/contracts/<domain>/` is canonical; `libraries/contracts` is a symlink alias. Every consumer goes through the published `@wa-aas/*-contracts` package name — never a file path, never the symlink.
2. **Every fix ends in a gate.** A one-time cleanup that nothing enforces drifts back within weeks. Each phase below names the check that keeps it fixed, and we update the guardrail flag (🟢/🟡/🔴) in the same change (per the `update-guardrail-flag` skill).
3. **Lean on what already exists.** There is a live nightly **contract gate** (`contract:check --fail-on-stale`, `contract:gate` → `backed`/`drifted`/`unbacked`) and a `domains-are-pure-contracts` boundary rule. Wire into these; don't build parallel tooling.
4. **Smallest blast radius first.** Mechanical, reversible hygiene before structural moves before semantic (runtime-validation) changes.

## Decisions required before Phase 2+ (surface to owner)

- **D1 — Runtime validation:** Do contract DTOs need runtime parsing (Zod/valibot/generated validators), or is compile-time typing the intended contract? This is the single biggest fork; it sizes Phase 3. _Recommendation: adopt runtime validation only at trust boundaries (inbound API request bodies, external/webhook payloads), not for internal type-only DTOs._
- **D2 — Layout normalization:** Is uniform `data-models.ts` + `api-contract.ts` worth churning the 4 monolithic packages (customer-success, legal, game, product, ~3,500 L total)? _Recommendation: do it opportunistically (when a package is next edited), not as a big-bang refactor._
- **D3 — Generated-over-hand-written scope:** All contracts are hand-written today, yet the boundary rule prefers generated. Which domains are meant to be generator-backed vs legitimately hand-authored? Needed to interpret `contract:gate` `unbacked` output as signal vs noise.

---

## Phase 0 — Lock the current state (½ day, no risk)

Cheap, makes everything after it safe.

- **0.1** Write a 1-line note + short ADR that `libraries/contracts` is an intentional symlink → `apps/app-shell-app/contracts` (alias for the old layer path), so no one "deduplicates" it. Place in `apps/app-shell-app/contracts/README.md` and reference from `module-catalog.yml`. _(Finding 3)_
- **0.2** Capture the inventory's per-app import/declare matrix as the baseline so Phase 1 progress is measurable.
- **Verify:** `bun run memory:refresh` so `.agents/MEMORY.md` reflects the canonical path.

## Phase 1 — Dependency & import hygiene (1–2 days, low risk) ← start here

Pure mechanical correctness; high value, reversible.

- **1.1 Declare what you import.** For each app, add every imported `@wa-aas/*-contracts` to its `package.json` as `workspace:*`. Worst offenders first: `tech-app` (0 declared / 5 imported), then the 5-undeclared apps (creative, crm, customer-success, finance, legal, product, project-management). _(Finding 1)_
- **1.2 Kill deep relative imports.** Replace `../../../../libraries/contracts/<domain>/src/<file>` and `app-shell-app/contracts/<domain>/src/...` reaches with the package-name import. If a needed symbol (e.g. `feature-flags`, `routes`) isn't on the package barrel, **add it to the domain `index.ts`** first, then import by name. Affects creative, finance, product, project-management, chat. _(Finding 2)_
- **1.3 Enforce.** Wire two gates so this can't regress:
  - a **dependency check** (`depcheck`/`knip`, or extend `check:repo-structure`) that fails on imported-but-undeclared `@wa-aas/*` packages;
  - an **ESLint/Biome `no-restricted-imports`** rule banning relative paths into `**/contracts/**/src/**` and any `libraries/contracts/*` path — apps must use the package name.
- **Verify:** `bun run check-types` + `bun run check:repo-structure` + each touched app's local `test`; update the relevant guardrail flag to 🟢.

## Phase 2 — Structure & ownership (3–5 days, medium risk) — gated on D2

Do per-package, opportunistically; never all at once.

- **2.1 Normalize monolithic packages** (D2): split each of customer-success / legal / game / product `index.ts` into `data-models.ts` (DTOs) + `api-contract.ts` (+ `routes.ts`), keeping `index.ts` as a barrel so **no consumer import changes**. _(Finding 4)_
- **2.2 Promote shared local DTOs.** Audit app-local DTO files — notably `crm-app/src/app/models/crm-core-dtos.ts` and `crm-feature-dtos.ts` — and move any type that's genuinely shared (or duplicates a contract type) into `@wa-aas/crm-contracts`; leave truly app-private view-models local. _(Finding 1/4)_
- **Verify:** barrel-exports unchanged → `check-types` clean across all consumers; the domain package's `index.test.ts` passes.

## Phase 3 — Correctness & generator alignment (size depends on D1/D3, medium–high risk)

- **3.1 Runtime validation (D1).** If adopted: add validators **only at inbound trust boundaries**. Prefer a single mechanism (Zod schemas co-located with the DTO, or generator-emitted validators) so the contract stays the source of truth and the type is `z.infer`'d, not hand-duplicated. _(Finding 5)_
- **3.2 Generated-over-hand-written (D3).** Run `contract:gate` and triage the `unbacked` list: for domains meant to be generator-backed, migrate the hand-written DTO to the generated model (`services/App-Shell/model-management`); for legitimately hand-authored domains, record an allowlist so the gate's signal stays meaningful. Then flip `contract:check`/`contract:gate` from advisory to **blocking** on those domains. _(Finding 6)_
- **Verify:** nightly `contract-pipeline-nightly.yml` green; `contract:gate` shows 0 unexpected `unbacked`/`drifted`.

## Phase 4 — Make it stick

- Update the 4 guardrail docs (`.agents/knowledge-base/guardrails/`) flags for every gate touched (Phase 1 depcheck/import-lint, Phase 3 contract-gate-blocking).
- Add a short "contracts hygiene" section to the nearest README and the `contracts` skill so the next author follows the package-name-only + barrel-export rules by default.

---

## Sequencing at a glance

| Phase | Theme | Effort | Risk | Blocks on | Lands a gate? |
|---|---|---|---|---|---|
| 0 | Document symlink + baseline | ½ d | none | — | doc only |
| 1 | Declare deps + package-name imports | 1–2 d | low | — | ✅ depcheck + import lint |
| 2 | Split monoliths, promote shared DTOs | 3–5 d | med | D2 | barrel tests |
| 3 | Runtime validation + generator backing | varies | med–high | D1, D3 | ✅ contract:gate blocking |
| 4 | Guardrail flags + docs | ½ d | none | 1–3 | flag updates |

**Recommended first PR:** Phase 0 + Phase 1.1 (declared deps) + 1.3 (depcheck gate). Small, mechanical, immediately enforced, and turns the inventory's biggest gap into a CI failure instead of a latent risk. Phases 2–3 follow once D1–D3 are answered.

_No code changed by this strategy; it is a plan. Effort estimates assume one engineer familiar with the monorepo._
