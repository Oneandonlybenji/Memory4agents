# PayFac Compliance and Tax Reference

## Purpose

Operating the finance app as a **managed payment facilitator** (accepting payments on behalf of
sub-merchants and paying them out via Stripe Connect — see
`.agents/Scrolls/architecture/adrs/adr-2026-07-05-payfac-managed-rail-stripe-connect.md`) carries
three compliance obligations beyond the engineering build: PCI scope, 1099-K tax reporting, and
merchant-facing legal terms. PCI scope has its own ADR
(`.agents/Scrolls/architecture/adrs/adr-2026-07-05-payfac-pci-scope-saq-a.md`). This doc covers the
other two — 1099-K reporting and the merchant ToS/platform-agreement outline — plus the funds-flow
disclosure that underpins both. It is the Phase 9 ("Compliance surface") reference for
`.agents/Scrolls/checklists/FINANCE_PAYFAC_FEATURE_GAP_CHECKLIST_2026-07-05.md`.

## Funds-Flow Disclosure

Plain statement of how money moves under the Stripe Connect destination-charge model:

- **Buyer → Stripe → connected account (sub-merchant).** The charge is created on the platform's
  Stripe account and the funds (minus the platform fee) are transferred to the sub-merchant's
  connected account. The platform's own bank account is never in the settlement path.
- **Platform fee** is taken via `application_fee_amount` at charge time — a split-off, not a
  separate transfer the platform has to collect.
- **The platform never custodies settlement funds.** Stripe holds and moves the money end to end;
  our database mirrors provider-reported state (ledger entries, payouts, disputes) — it does not
  represent money the platform controls or has claim on outside of its fee.
- **Reserves and holds are Stripe-side.** Any reserve percentage/hold-days configuration
  (`finance_merchant_payout_settings` — reserve_percent, reserve_hold_days) mirrors a Stripe-managed
  reserve; the platform does not separately custody withheld funds.
- This disclosure is the plain-language source for the merchant-facing funds-flow statement referenced
  in the ToS outline below — legal counsel should turn it into binding contract language, not ship it
  verbatim.

## 1099-K Reporting Plan

**Current federal threshold (verified 2026-07-05):** the IRS's own "Understanding your Form 1099-K"
guidance (page last updated 2026-06-28) states payment apps/marketplaces must issue a 1099-K when a
payee's payments for goods or services exceed **$20,000 and 200 transactions** in a calendar year —
the classic pre-ARPA threshold, confirmed current as of this writing. Source:
[IRS — Understanding your Form 1099-K](https://www.irs.gov/businesses/understanding-your-form-1099-k).
Stripe's own Connect tax-reporting docs state the identical $20,000/200-transaction figure as the
account-level criterion for automatic 1099-K issuance. Source:
[Stripe — US tax reporting for Connect platforms](https://docs.stripe.com/connect/tax-reporting).
Some states set materially lower state-specific thresholds (Stripe's tax reporting product handles
state filing where applicable) — not re-verified in depth here; treat as a follow-up if/when a
sub-merchant base concentrates in a low-threshold state.

**Who actually files — this is conditional, not automatic. Verify before assuming "Stripe handles
it."** Stripe's Connect tax-reporting docs specify that 1099-K filing responsibility for a
connected account is governed by that account's `controller.fees.payer` setting, not by "managed
payfac" alone:

- If the **connected account** bears Stripe's processing fees (`controller.fees.payer = account`,
  or `application_unified_accounts_beta` with the connected account paying fees), **Stripe
  auto-files the 1099-K** for that account.
- If the **platform** bears Stripe's processing fees (`controller.fees.payer = application`,
  `application_express`, or `application_custom`), **Stripe does not auto-file** — the platform is
  responsible for filing any relevant 1099 forms for that connected account.

**This matters concretely for our rail.** Per Stripe's destination-charges documentation, the
default destination-charge behavior (as decided in the Phase 0 ADR, without `on_behalf_of`) is:
"[the platform's] account balance is debited for the cost of the Stripe fees, refunds, and
chargebacks" — i.e. the platform bears Stripe's processing fees by default. That corresponds to the
**"Stripe does not auto-file" branch.** Under our current, as-decided configuration, **1099-K
filing responsibility likely falls to the platform, not Stripe**, unless the Stripe Connect account
is deliberately configured so the connected account bears Stripe's fees (a configuration/product
decision, not something destination charges impose automatically). Source:
[Stripe — Destination charges](https://docs.stripe.com/connect/destination-charges).

**What Stripe provides regardless of who is the filer:** Stripe's "1099 tax reporting" product — a
Dashboard-based tool to create, modify, file (e-file), and deliver 1099 tax forms for connected
accounts — is available to platforms and is the intended tool for the filer of record, whichever
party that is. "We may be the responsible filer" does **not** mean "we build a 1099-K generation
engine" — it means we use Stripe's platform-tax-reporting tooling and, per the boxes below, resolve
who bears fees before assuming which party owns delivery. Source:
[Stripe — Get started with tax reporting](https://docs.stripe.com/connect/get-started-tax-reporting).

**What we must do regardless of the open fees-payer decision:**

- Tax-ID collection (SSN/EIN) happens as part of Stripe-hosted/embedded Connect onboarding —
  no separate first-party tax-ID collection flow is needed or should be built.
- Surface Stripe-provided tax documents/status to merchants (a finance-app UI concern for Phase 10,
  not built yet) rather than re-implementing tax-document delivery.
- Do **not** attempt to build a from-scratch 1099-K generation/filing pipeline under the managed
  model — either Stripe auto-files (fees.payer = account) or the platform uses Stripe's tax
  reporting Dashboard/API as the filer of record (fees.payer = application/express/custom). There
  is no scenario under the managed model where we should be hand-rolling 1099-K forms outside
  Stripe's tooling.

**Open decision — launch gate, not yet resolved by this doc:** which side of the fees-payer split
this platform will configure connected accounts to use, since that decision determines whether
Stripe auto-files 1099-Ks or the platform must actively file them via Stripe's tax-reporting
product. This is a Phase 2 (onboarding) / Phase 3 (multi-tenant acceptance) engineering decision
that should be made explicitly, not left as an accidental default, and should be recorded in a
follow-up ADR or an update to the Phase 0 ADR once decided.

**Correction vs. the Phase 0 ADR:** `adr-2026-07-05-payfac-managed-rail-stripe-connect.md` states
"Stripe-issued 1099-K" as a Decision-section consequence, and the Phase 9 checklist item assumed
"provider-generated under managed model." Verification against Stripe's current documentation shows
this is **conditional on the fees-payer configuration**, not an automatic consequence of choosing
Stripe Connect / destination charges, and the platform's current default configuration puts the
obligation on the platform rather than Stripe. That ADR was not edited as part of this doc pass
(out of scope for this task); flagging here so the Phase 0 ADR gets a follow-up amendment.

**Trigger that would flip this responsibility structurally (not just via fees-payer configuration):**
becoming a **registered payfac** or otherwise **merchant of record** for sub-merchant transactions
(the graduation path to Finix recorded in the Phase 0 ADR) would make the platform itself the
IRS-facing filer for the underlying transactions in a way no fees-payer toggle can delegate back to
a processor — at that point this whole section needs a rewrite, not an update.

## Merchant ToS / Platform Agreement — Outline

**Outline only — requires legal counsel review before launch. Do not treat any text below as
binding contract language; it is a checklist of terms the eventual merchant agreement must cover.**

1. **Acceptance of the Stripe Connected Account Agreement.** Every sub-merchant must accept
   Stripe's own Connected Account Agreement as part of onboarding (Stripe requires this
   independently of our terms) — our onboarding flow must not let a merchant skip or bypass it.
2. **Platform fee schedule disclosure.** Clear, itemized disclosure of the platform's fee
   (`application_fee_amount` — percentage + fixed, per `finance_merchant_fee_schedules`) as
   distinct from Stripe's own processing fee, so merchants understand the total cost stack.
3. **Payout terms.** Payout schedule (daily/weekly/monthly/manual per
   `finance_merchant_payout_settings`), any reserve percentage/hold-days, and how payout failures/
   returns are handled and communicated.
4. **Dispute/chargeback liability.** Disputes and chargebacks are the sub-merchant's liability, not
   the platform's — debited against the connected account's balance (mirrored in
   `finance_merchant_ledger_entries` as `dispute_hold`/`dispute_loss` entries). The agreement must
   state this plainly so merchants aren't surprised by a debited balance.
5. **Prohibited/restricted businesses list.** Must mirror Stripe's own restricted-business list
   (Stripe will independently enforce this at the connected-account level via KYB/underwriting);
   our merchant-facing terms should reference it rather than duplicate/diverge from it.
6. **Termination/suspension rights.** The platform's right to suspend or terminate a merchant's
   access (independent of, and possibly triggered by, Stripe disabling the connected account), and
   what happens to funds/payouts in flight at that point.
7. **Funds-flow disclosure.** A merchant-facing version of the plain-language statement above:
   the platform is not the custodian of settlement funds; Stripe is.

**Legal review is a launch gate, not a nice-to-have** — this feature involves real money movement
and multi-party liability (platform / Stripe / sub-merchant); the outline above is a starting
checklist for counsel, not a substitute for counsel.

## Sources

- [IRS — Understanding your Form 1099-K](https://www.irs.gov/businesses/understanding-your-form-1099-k) (fetched 2026-07-05, page last updated 2026-06-28)
- [Stripe — US tax reporting for Connect platforms](https://docs.stripe.com/connect/tax-reporting)
- [Stripe — Destination charges](https://docs.stripe.com/connect/destination-charges)
- [Stripe — Get started with tax reporting](https://docs.stripe.com/connect/get-started-tax-reporting)
- `.agents/Scrolls/architecture/adrs/adr-2026-07-05-payfac-managed-rail-stripe-connect.md` (Phase 0 rail decision)
- `.agents/Scrolls/architecture/adrs/adr-2026-07-05-payfac-pci-scope-saq-a.md` (PCI scope)
