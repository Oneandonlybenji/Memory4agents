---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/06-crypto-hashing-signature-verification.md
source-basename: 06-crypto-hashing-signature-verification.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/06_CRYPTO_HASHING_SIGNATURE_VERIFICATION_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# 06_CRYPTO_HASHING_SIGNATURE_VERIFICATION — execution checklist

Source report: `06-crypto-hashing-signature-verification.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/06-crypto-hashing-signature-verification.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — crypto / hashing / signature verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/06-crypto-hashing-signature-verification.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **Stripe webhook signature verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
- [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
- [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
- [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
- [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
- [ ] Locate or create the test that covers **Stripe webhook signature verify**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Canonical idempotency hash** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
- [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
- [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
- [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
- [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
- [ ] Locate or create the test that covers **Canonical idempotency hash**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Square webhook verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
- [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
- [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
- [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
- [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
- [ ] Locate or create the test that covers **Square webhook verify**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
- [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
- [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
- [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
- [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
- [ ] Confirm EVERY provider (Stripe/Paddle/Whop/Sezzle/Square/Mailgun) does constant-time compare + replay window — add a per-provider signature test-vector matrix

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/06-crypto-hashing-signature-verification.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
