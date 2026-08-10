# Libraries Directory Report — 2026-07-22

Assessment of `libraries/`, the shared-runtime layer. Durable companions live in Scrolls:
index `.agents/knowledge-base/Scrolls/indexes/libraries-directory-index-2026-07-22.md`,
strategy `.agents/knowledge-base/Scrolls/strategies/libraries-directory-strategy-2026-07-22.md`,
checklist `.agents/knowledge-base/Scrolls/checklists/libraries-directory-cleanup-checklist-2026-07-22.md`.

## Headline findings

1. **The layer is one-third alias.** `libraries/content`, `libraries/contracts`, and `libraries/platform` are symlinks into `apps/app-shell-app/`. The module catalog registers 7+ modules under the `libraries/...` alias paths (app-shell-sdk, public-ui, control-plane-services, platform/game/experience/checkout contracts) while the physical files live under `apps/`. Anyone taking `boundaries.yml`'s "apps must not import services" literally should know the control-plane facades apps consume are physically inside an app tree.
2. **Six real packages, two unregistered.** Workspace members are `forms-schema`, `forms-react`, `search-contract`, `pipeline-runtime`, `game/asset-pipeline`, `game/client-engine`. `@wa-aas/pipeline-runtime` and `@wa-aas/game-client-engine` have **no `module-catalog.yml` entry** — they are invisible to ownership/status tooling and to `.agents/MEMORY.md`.
3. **~92MB of run artifacts live inside a source layer.** `tmp/` 53M, `test-results/` 19M, `artifacts/` 9.8M, `output/` 7.9M, `reports/` 2.2M. Ignore coverage is partial: `tmp/`, `test-results/`, `reports/` are gitignored, but `libraries/output/` (~100 tracked Playwright screenshots) and `libraries/artifacts/` are **committed**, and `libraries/playwright-cli/` console logs are untracked-but-not-ignored.
4. **The healthy packages are exemplary.** `forms-schema`'s codegen+vendor+drift-gate pattern (`bun run forms:check`), `search-contract`'s pure-contract split, and `client-engine`'s server-authoritative rendering split are the patterns the strategy doc canonizes for future shared code.

## Detail: package quality

| Package | Catalog | README | Notes |
| --- | --- | --- | --- |
| `@wa-aas/forms-schema` | ✅ active | ✅ | Drift-gated vendoring into sites + backend; model citizen. |
| `@wa-aas/forms-react` | ✅ active | ✅ | Clean renderer split from schema. |
| `@wa-aas/search-contract` | ✅ active | ✅ | Pure; ADR + strategy doc linked. |
| `@wa-aas/game-asset-pipeline` | ✅ experimental | ✅ | Producer half only; R2 upload/CI follow-up open per ADR. |
| `@wa-aas/game-client-engine` | ❌ missing | ✅ (thorough) | Full subsystem table in README; just unregistered. |
| `@wa-aas/pipeline-runtime` | ❌ missing | ❌ | CommonJS helpers for planner/artifact CLIs; carries `src/crm-contract.js` (CRM function-script contract) — highest doc debt. |

## Risk notes

- `libraries/contracts/checkout` is a hand-synced Kotlin↔TS seam (no generator) guarded only by `index.test.ts` — flagged in the catalog notes; keep the guard when touching `LeadCaravanPaymentModels.kt`.
- Binary screenshots in `libraries/output/playwright/` grow git history permanently; each re-run that gets committed compounds it. Closing the ignore gap is the cheapest high-value fix on the checklist.

## Recommended order of work

Checklist items in this order: (1) close the `output`/`playwright-cli` ignore gaps, (2) register the two missing packages + `memory:refresh`, (3) write the two missing READMEs, (4) decide the `libraries/artifacts` data-lane question, (5) `bun run index:check:write`.
