# Card Management Systems Best Practices Research

Date: 2026-06-06

This note summarizes provider and compliance guidance relevant to turning Finance card management from a sandbox-only UI into a provider-neutral, auditable card program service.

## Local Repo Baseline

- `apps/finance-app/src/app/pages/sandbox-finance/CardManagementPage.tsx` keeps `mockCards` and `mockTransactions` in local React state. Add, edit, delete, freeze, and unfreeze actions mutate the page state only.
- `apps/finance-app/src/app/finance_components/CardModal.tsx` models card fields as local `CardData`, including last four, expiry, status, spend limit, rewards, and notes. It does not call a backend route and it is not a safe issuing contract.
- `libraries/contracts/finance/src/api-contract.ts` currently covers Finance snapshot reads, employee expenses, approvals, reports, tax exports, runtime status, and snapshot ingestion. It does not define card issuing, authorization, transaction, lifecycle, or webhook contracts.
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceController.kt` exposes `/backend/finance` routes for overview, accounts, cash-flow, vendors, employees, employee expense submission, approval review, reports, report exports, status, and snapshot ingestion. There are no `/backend/finance/cards` or `/backend/finance/card-authorizations` routes yet.

## Provider Findings

### Stripe Issuing

- Stripe Issuing spending controls can apply to both cards and cardholders, covering merchant categories, merchant countries, merchant IDs, card presence, per-authorization limits, and interval-based limits.
- Stripe documents that spending controls run before real-time authorization webhooks and can decline before an `issuing_authorization.request` is sent.
- Stripe authorization handling includes a real-time webhook path where the integrator can approve or decline synchronously. If the decision is not returned within 2 seconds, Stripe uses the configured timeout behavior.
- Stripe authorization records carry outcome reasons such as spending controls, card inactive/canceled/expired, insufficient funds, webhook declined, webhook error, and webhook timeout. Finance should store provider decline reasons and a normalized internal decision reason.
- Replacement-card handling differs by reason:
  - Expired or damaged replacements can keep the same card number but receive renewed expiry/security code values.
  - Lost or stolen replacements get a new card number, expiry, and security code and require the original card to be canceled first.
  - Stripe states that it does not automatically replace expiring cards; the program must detect upcoming expirations and create replacements.

Sources:

- Stripe Issuing spending controls: https://docs.stripe.com/issuing/controls/spending-controls
- Stripe Issuing authorizations: https://docs.stripe.com/issuing/purchases/authorizations
- Stripe Issuing replacement cards: https://docs.stripe.com/issuing/cards/replacements

### Marqeta

- Marqeta's card model supports physical and virtual cards, card lifecycle transitions, limits on spend, limits on card uses, and limits on active cards.
- Marqeta card lifecycle guidance distinguishes reversible temporary states from permanent termination. Suspended or limited cards can return to active; terminated cards cannot be reactivated.
- Marqeta recommends lost/stolen handling that reissues with a new PAN and suspends or terminates the previous card according to the incident type.
- Marqeta velocity controls limit both amount and transaction count over a time window and can apply at user, card product, or program scope.
- In Managed JIT Funding, Marqeta handles authorization decisions using spend controls configured at the card-product or card level. Finance should still persist the resulting authorization, funding, and decision evidence.

Sources:

- Marqeta About Cards: https://www.marqeta.com/docs/developer-guides/about-cards
- Marqeta Cards API: https://www.marqeta.com/docs/core-api/cards
- Marqeta Velocity Controls: https://www.marqeta.com/docs/core-api/velocity-controls
- Marqeta Managed JIT Funding: https://www.marqeta.com/docs/developer-guides/configuring-managed-jit-funding
- Marqeta Platform Overview: https://www.marqeta.com/docs/developer-guides/platform-overview

### Adyen Issuing

- Adyen Issuing uses balance platform webhooks to report resource changes, authorization or refund initiation, funds movement, and disputes.
- Issuing webhook categories include configuration, payment method, transfer, dispute, negative balance warning, and report events.
- Dispute webhooks cover dispute creation and status updates for Adyen-issued card transactions.
- Report webhooks notify the integration when a generated report is ready for download.
- Transfer and negative-balance event handling should be part of production hardening even if the first Finance implementation chooses another provider, because these events represent common card-program operating responsibilities.

Sources:

- Adyen Issuing webhook types: https://docs.adyen.com/issuing/webhook-types
- Adyen webhook structure and types: https://docs.adyen.com/development-resources/webhooks/webhook-types/

### PCI SSC Tokenization And Scope

- PCI SSC tokenization guidance says the tokenization system, de-tokenization process, PAN storage, and any system with access to those capabilities are in PCI DSS scope.
- Systems that only store, process, or transmit tokens can be considered outside the cardholder data environment only when adequately segmented and unable to retrieve PAN or sensitive authentication data.
- The Finance card service should not store PAN, CVV, PIN, or magnetic stripe/chip sensitive authentication data. Public and frontend contracts should use provider IDs, internal IDs, token references, masked display values, last four, card brand/network, and lifecycle metadata.
- Any future feature that displays or retrieves full PAN/CVV must be treated as a separate PCI-scoped capability with explicit approval, isolated architecture, logging, and assessor review. It must not be added as a routine Finance frontend route.

Sources:

- PCI DSS Tokenization Guidelines Information Supplement: https://www.pcisecuritystandards.org/documents/Tokenization_Guidelines_Info_Supplement.pdf
- PCI Tokenization Product Security Guidelines: https://www.pcisecuritystandards.org/documents/Tokenization_Product_Security_Guidelines.pdf

## Provider-Neutral Design Implications

- Keep provider-specific IDs and payloads in backend metadata. The public Finance contract should expose neutral card, spend-control, authorization, transaction, lifecycle-event, and webhook-event shapes.
- Require provider webhook signing, idempotency keys, replay defense, raw payload retention policy, and normalized event storage before processing live events.
- Treat status transitions as service-owned commands, not direct frontend edits. Freeze, unfreeze, terminate, replace, and control updates need RBAC checks and audit events.
- Persist authorizations separately from cleared transactions. Reconciliation should account for pending, captured, reversed, expired, refunded, disputed, and charged-back states.
- Store every provider event and normalized service decision immutably. Correction workflows should append events instead of mutating history.
- Keep the sandbox card page behind preview until it reads backend cards, writes through session-authenticated commands, enforces card-admin roles, and proves no full card number leakage in browser tests.

## Provider Responsibility Matrix

This matrix applies while the first implementation remains provider-neutral. Replace "selected issuing provider" with the named provider during provider selection, and record any provider-specific exception before production credentials are configured.

| Responsibility | Owner | WA-AAS duty before promotion |
| --- | --- | --- |
| Issuer program compliance | Selected issuing provider | Record program terms, supported geographies, funding model, and production approval owner. |
| KYC/KYB | Selected issuing provider, unless a provider contract delegates collection to WA-AAS | Keep any delegated identity workflow out of Finance card UI until Security and Legal approve data handling. |
| Cardholder terms and disclosures | Selected issuing provider with Legal review | Link provider terms in cardholder communications; do not author substitute terms in the app. |
| Physical card fulfillment | Selected issuing provider | Store fulfillment status and provider IDs only; never store PAN, CVV, PIN, or sensitive authentication data. |
| Virtual card token issuance | Selected issuing provider | Store provider card IDs, token references, masked display, last four, and lifecycle metadata only. |
| Spend-control configuration | WA-AAS Finance service | Persist neutral controls, evaluated-control IDs, audit events, and provider sync metadata. |
| Real-time authorization decisioning | WA-AAS Finance service when provider supports synchronous decisions; selected provider for managed decision modes | Record SLA, timeout fallback, provider outcome reason, and immutable decision evidence. |
| Cardholder support triage | WA-AAS Finance Platform Operations | Verify tenant/cardholder, show masked data only, route provider-owned issues through the provider owner. |
| Lost/stolen/damaged/expired replacement operations | WA-AAS command workflow plus selected provider lifecycle API | Append lifecycle/audit evidence, link replacement cards, and hide provider same-PAN/new-PAN behavior behind neutral metadata. |
| Disputes and chargebacks | Selected issuing provider owns network process; WA-AAS owns evidence tracking and Finance visibility | Store provider dispute IDs, deadlines, statuses, and report visibility gates after implementation. |
| Refunds and transaction corrections | Selected issuing provider emits events; WA-AAS reconciles Finance records | Link refunds to original authorizations/transactions and keep correction history append-only. |
| Negative-balance, reserve, and funding warnings | Selected issuing provider emits balance/funding events; WA-AAS owns alerting and fallback behavior | Freeze issuing or decline authorizations according to the approved funding posture runbook. |

## Candidate Provider Selection Questions

- Which provider supports the needed geography, business entity type, card network, physical/virtual issuance, funding model, and compliance posture for WA-AAS?
- Which sandbox gives signed webhooks, test authorizations, replacement-card flows, disputes, reports, and negative-balance or funding simulations?
- Who owns issuer program compliance, KYC/KYB, cardholder terms, cardholder support, chargebacks, and card fulfillment?
- What PCI scope does the chosen provider expect for the proposed architecture, and can Finance remain token-only outside the provider-controlled environment?
- What SLA exists for real-time authorization decisions, webhook retries, provider outages, and timeout defaults?
