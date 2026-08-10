# Contracts Next Improvements

Date: 2026-04-29

This note captures the next practical improvements after adding the shared billing/credit contract used by Token Manager, Bill Boy, Front Man, and Code Pipeline.

## Current Contract Surface

- `packages/libraries/platform/contracts/billing-credit-contract.cjs`: runtime helpers for CommonJS services.
- `packages/libraries/platform/contracts/billing-credit-contract.ts`: typed constants, interfaces, and helper parity for TypeScript consumers.
- `services/finance-app/token-manager`: creates token billing ledgers with shared allocation rules.
- `services/finance-app/bill-boy`: creates invoices, receivables, payment schedules, and client billing ledger entries.
- `services/finance-app/front-man`: converts token billing ledger allocations into scoped credit usage.
- `services/project-management/code-pipeline`: writes token spend, token ledger, Bill Boy invoice, receivable, and client billing ledger artifacts.

## Immediate Improvements

1. Add JSON Schemas for billing artifacts.

   Create stable schemas for:

   - `TokenBillingLedger`
   - `ClientBillingLedgerEntry`
   - `CreditUsageRecord`
   - `BillBoyInvoice`
   - `ReceivablesLedger`
   - `PaymentSchedule`

   These should live in `packages/libraries/platform/contracts` and be exported from `package.json`.

2. Validate service artifacts against the schemas.

   Add schema checks to smoke tests for:

   - `services/finance-app/token-manager/scripts/smoke-test.js`
   - `services/finance-app/bill-boy/scripts/smoke-test.js`
   - `services/finance-app/front-man/scripts/smoke-test.js`
   - `services/project-management/code-pipeline/scripts/smoke-test.js`

   This will catch drift when one service changes an artifact shape without updating the shared contract.

3. Add contract fixtures.

   Add canonical examples under `packages/libraries/platform/contracts/examples/`:

   - approved token billing ledger
   - pending approval token billing ledger
   - client billing ledger entry
   - split allocation credit usage
   - instant invoice
   - net 30 invoice

4. Add contract version fields everywhere.

   Current client billing ledger entries include `metadata.contractVersion`. Extend the same version marker to token ledgers, invoices, payment schedules, receivables, and Front Man credit ledgers.

5. Add backward compatibility checks.

   Contract tests should assert:

   - required fields stay present
   - enum values do not silently change
   - invoice/client ledger links remain stable
   - split allocation totals sum to the exact invoice amount
   - split credit usage totals sum to the exact token count

## Billing Ledger Improvements

1. Add client billing ledger rollups.

   Bill Boy currently emits one client ledger entry per invoice. Add a rollup artifact for client-level totals:

   - total open amount
   - total paid amount
   - overdue amount
   - next due date
   - invoice count by status

2. Add aging buckets.

   Add standard receivable aging buckets:

   - current
   - 1-30
   - 31-60
   - 61-90
   - 90+

3. Add payment event contracts.

   Define payment events before integrating a payment provider:

   - `billing.invoice.created`
   - `billing.invoice.scheduled`
   - `billing.invoice.paid`
   - `billing.invoice.overdue`
   - `billing.payment.failed`
   - `billing.credit.applied`
   - `billing.receivable.closed`

4. Add adjustment and credit memo contracts.

   The next ledger shape should support:

   - manual adjustment
   - credit memo
   - refund
   - write-off
   - disputed invoice

## Front Man Improvements

1. Add real credit balance snapshots.

   Front Man can infer pools from token ledgers, but it needs source-of-truth balance snapshots for accurate top-up planning.

2. Add action execution contracts.

   Define the shape for executable credit actions:

   - transfer credits
   - add credits
   - release inactive user credits
   - reserve credits

3. Add policy presets.

   Create named policy presets:

   - conservative
   - balanced
   - growth
   - strict-cost-control

4. Link Front Man actions back to the client billing ledger.

   Credit usage should carry `clientLedgerId` when it comes from Bill Boy or Token Manager billing artifacts. This makes it possible to trace credit optimization decisions back to the client invoice.

## Code Pipeline Improvements

1. Validate all emitted artifacts against contracts.

   Code Pipeline should fail its smoke test if any generated billing or credit artifact violates the shared contract schemas.

2. Emit a single billing handoff bundle.

   Add a bundled artifact such as `billing-handoff-bundle.json` that includes:

   - token spend request
   - token billing ledger
   - invoice
   - payment schedule
   - receivable
   - client billing ledger entry

3. Add contract compatibility metadata.

   Each Code Pipeline run should include:

   - `contractVersion`
   - `contractPackage`
   - `generatedAt`
   - `sourceService`

## What Else We Should Do

1. Create a contract-change checklist.

   Every contract change should answer:

   - Which services read this shape?
   - Which services write this shape?
   - Is the change backward compatible?
   - Are fixtures updated?
   - Are smoke tests updated?

2. Add a CI target for contract safety.

   Add a root script that runs:

   ```bash
   bun run --cwd packages/libraries/platform/contracts check-types
   bun run --cwd packages/libraries/platform/contracts test
   node services/finance-app/token-manager/scripts/smoke-test.js
   node services/finance-app/bill-boy/scripts/smoke-test.js
   node services/finance-app/front-man/scripts/smoke-test.js
   node services/project-management/code-pipeline/scripts/smoke-test.js
   ```

3. Add owner notes.

   Contracts should have an owner area and review rule. Billing and credit contracts should be treated as Platform/Finance contracts, not service-private details.

4. Add migration guidance.

   When contracts change, include a small migration note:

   - old field
   - new field
   - compatibility window
   - service changes required

## Recommended Next Step

Start with JSON Schemas and fixture validation. That gives the highest leverage because it will make Token Manager, Bill Boy, Front Man, and Code Pipeline fail fast when their artifact shapes drift.
