# Product Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Product work.

## App Ownership

- Current source: `apps/product-app/src/app`
- Backend service: `services/product/product-service`
- Scrolls lane: `.agents/apps/Productscrolls`
- Key entry points:
  - `readiness/PRODUCTION_READINESS.md`
  - `readiness/ALPHA_READINESS.md`
  - `checklists/PRODUCT_APP_CHECKLIST.md`
  - `checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md`
  - `checklists/PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md`
  - `runbooks/PRODUCT_APP_LOCAL_DATA_PROOF.md`
  - `runbooks/PRODUCT_OBSERVABILITY_ROLLOUT_THRESHOLDS.md`

## Spark-Safe Work

- Read-only alpha/production readiness and ERP checklist scans.
- App-local tests:
  - `product-accessibility-contract.test.ts`
  - `product-api-contract.test.ts`
  - `product-list-state.test.ts`
  - `product-route-data-state.test.ts`
  - `route-contract.test.ts`
  - `route-registry.test.ts`
  - `sandbox-route-smoke.test.ts`
- Local data proof planning from `PRODUCT_APP_LOCAL_DATA_PROOF.md`.

## Main-Agent Owned Work

- Product service backend behavior, ERP handoff, migrations, and data proofs.
- App Shell registry/data boundary changes.
- Live inventory/procurement/returns/planning persistence and observability rollout.

## Standard Agent Split

- Checklist Scout: rank alpha, production, ERP, local-data, and observability rows.
- Source Scout: identify app-local contract tests safe for Spark.
- Verification Scout: map source tests, backend Gradle tests, SQL proofs, and live runtime proof.
- Main Orchestrator: owns data, backend, ERP, and production evidence.

## Verification Gates

- `bun run --cwd apps/product-app/src/app lint`
- `bun run --cwd apps/product-app/src/app check-types`
- `bun run --cwd apps/product-app/src/app test`
- `bun run --cwd apps/product-app/src/app build`
- Product-service Gradle tests when backend behavior changes.
- SQL proofs from `runbooks/PRODUCT_APP_LOCAL_DATA_PROOF.md` for data-backed rows.

## Closure Rules

- UI contract rows can close with app-local tests/build.
- Product data rows require row-count/source/persistence proof.
- ERP or backend rows remain open until the owning service and runtime evidence are recorded.
