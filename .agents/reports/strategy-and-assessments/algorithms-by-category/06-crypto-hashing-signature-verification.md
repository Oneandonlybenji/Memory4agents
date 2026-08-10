# Algorithm Hardening — crypto / hashing / signature verification

**Generated:** 2026-07-10 · **Category 6/19** · **15 algorithms · 121 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category crypto-hashing-signature-verification`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Security-critical. Signature checks MUST use constant-time comparison and reject on any parse failure (fail-closed). Webhook verifiers need a replay window; hashes need pinned test vectors. Never log secrets.

---

### Stripe webhook signature verify

- **Location:** `services/App-Shell/.../finance/FinanceStripeWebhookVerifier.kt:66` · **Layer:** svc
- **Strategy:** Bring **Stripe webhook signature verify** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Stripe webhook signature verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Stripe webhook signature verify**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Canonical idempotency hash

- **Location:** `services/App-Shell/.../finance/FinanceService.kt:4254` · **Layer:** svc
- **Strategy:** Bring **Canonical idempotency hash** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Canonical idempotency hash** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Canonical idempotency hash**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Square webhook verify

- **Location:** `services/App-Shell/.../integrations/square/SquareWebhookVerifier.kt:12` · **Layer:** svc
- **Strategy:** Bring **Square webhook verify** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Square webhook verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Square webhook verify**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)

- **Location:** `services/chat/.../integrations/*/*WebhookVerifier.kt` · **Layer:** svc
- **Strategy:** Bring **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Confirm EVERY provider (Stripe/Paddle/Whop/Sezzle/Square/Mailgun) does constant-time compare + replay window — add a per-provider signature test-vector matrix
  - [ ] Locate or create the test that covers **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Inbound webhook HMAC verify/sign

- **Location:** `services/crm/.../crm/inbound/CrmInboundWebhookVerifier.kt:16` · **Layer:** svc
- **Strategy:** Bring **Inbound webhook HMAC verify/sign** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Inbound webhook HMAC verify/sign** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Inbound webhook HMAC verify/sign**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Outbound webhook HMAC signing

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1380` · **Layer:** svc
- **Strategy:** Bring **Outbound webhook HMAC signing** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Outbound webhook HMAC signing** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Outbound webhook HMAC signing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Telephony shared-secret constant-time compare

- **Location:** `services/crm/.../telephony/TelephonyService.kt:217` · **Layer:** svc
- **Strategy:** Bring **Telephony shared-secret constant-time compare** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Telephony shared-secret constant-time compare** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Telephony shared-secret constant-time compare**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing OTP/access-code hash compare

- **Location:** `services/legal/.../documents/CrmDocumentsService.kt:403` · **Layer:** svc
- **Strategy:** Bring **Signing OTP/access-code hash compare** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Signing OTP/access-code hash compare** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Signing OTP/access-code hash compare**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### GitHub App JWT signing (RSA)

- **Location:** `services/project-management/.../github/ProjectsGitHubIntegration.kt:242` · **Layer:** svc
- **Strategy:** Bring **GitHub App JWT signing (RSA)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **GitHub App JWT signing (RSA)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **GitHub App JWT signing (RSA)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game asset ingest constant-time token

- **Location:** `services/game/.../game/GameAssetController.kt:188` · **Layer:** svc
- **Strategy:** Bring **Game asset ingest constant-time token** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Game asset ingest constant-time token** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Game asset ingest constant-time token**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Visitor fingerprint / directory content hash

- **Location:** `services/creative/.../CreativeVisitorFingerprintDemoRepository.kt:442` · **Layer:** svc
- **Strategy:** Bring **Visitor fingerprint / directory content hash** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Visitor fingerprint / directory content hash** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Visitor fingerprint / directory content hash**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### FNV-1a rollout hashing

- **Location:** `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagHash.ts:16` · **Layer:** app
- **Strategy:** Bring **FNV-1a rollout hashing** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **FNV-1a rollout hashing** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **FNV-1a rollout hashing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Stable content-hash IDs (SHA-256)

- **Location:** `libraries/pipeline-runtime/src/index.js:122` · **Layer:** lib
- **Strategy:** Bring **Stable content-hash IDs (SHA-256)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Stable content-hash IDs (SHA-256)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Stable content-hash IDs (SHA-256)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Migration body SHA-256 duplicate detection

- **Location:** `scripts/db/migration-doctor.mjs:137` · **Layer:** tool
- **Strategy:** Bring **Migration body SHA-256 duplicate detection** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Migration body SHA-256 duplicate detection** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Migration body SHA-256 duplicate detection**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### agents-context per-doc SHA-256 sync

- **Location:** `launch/cloudflare/workers/agents-context-api/scripts/sync-agents-context.mjs:281` · **Layer:** tool
- **Strategy:** Bring **agents-context per-doc SHA-256 sync** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **agents-context per-doc SHA-256 sync** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **agents-context per-doc SHA-256 sync**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
