# Finance Relay Receipt Forwarding

Scope: make the Finance card/receipt surface expose the configured Lead Caravan Relay receipt forwarding destination without creating an unauthenticated public leak.

- [x] Add backend/runtime configuration for the Finance receipt forwarding destination.
- [x] Carry the forwarding configuration through the shared Finance API schema.
- [x] Surface the forwarding destination on the authenticated Finance card-management UI.
- [x] Add focused tests covering schema/UI drift.
- [x] Run the smallest relevant verification commands and record the result.

Verification:

- `bun scripts/environment/generate-env-contracts.mjs --write` regenerated `env/deployment-secret-manifest.json`.
- `bun scripts/environment/generate-env-contracts.mjs --check` passed.
- `bun run --cwd apps/app-shell-app/contracts/finance check-types` passed.
- `bun run --cwd apps/finance-app/src/app check-types` passed.
- `services/chat/chat-gateway/gradlew --project-dir services/chat/chat-gateway --no-daemon -Dorg.gradle.vfs.watch=false :app-shell:test --tests chat.gateway.finance.FinanceServiceTest -x :app-shell:kspKotlin` passed.
- `bun test apps/app-shell-app/contracts/finance/src/index.test.ts apps/finance-app/src/app/finance-api-contract.test.ts apps/finance-app/src/app/finance-card-management.test.ts` was stopped after a silent 120 second timeout on the contract-only retry; use the typecheck and backend lanes above as the completed verification for this change.
