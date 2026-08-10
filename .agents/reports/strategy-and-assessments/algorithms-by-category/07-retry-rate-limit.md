# Algorithm Hardening — retry / rate-limit

**Generated:** 2026-07-10 · **Category 7/19** · **5 algorithms · 35 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category retry-rate-limit`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Limiters and backoff must define their behavior under store outage (fail-open vs fail-closed) and cap growth. Backoff needs a ceiling and (ideally) jitter; lockouts need a documented reset.

---

### Fixed-window API rate limiter

- **Location:** `services/App-Shell/.../http/ratelimit/ApiRateLimiter.kt:46` · **Layer:** svc
- **Strategy:** Bring **Fixed-window API rate limiter** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Fixed-window API rate limiter** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Fixed-window API rate limiter**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook exponential backoff

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1374` · **Layer:** svc
- **Strategy:** Bring **Webhook exponential backoff** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Webhook exponential backoff** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Webhook exponential backoff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### AI generation rate-limit + backpressure

- **Location:** `services/creative/.../CreativeAiGenerationRepository.kt:382` · **Layer:** svc
- **Strategy:** Bring **AI generation rate-limit + backpressure** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **AI generation rate-limit + backpressure** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **AI generation rate-limit + backpressure**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing failed-attempt lockout

- **Location:** `services/legal/.../documents/CrmDocumentsService.kt:416` · **Layer:** svc
- **Strategy:** Bring **Signing failed-attempt lockout** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Signing failed-attempt lockout** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Signing failed-attempt lockout**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Conversation-control cooldown windows

- **Location:** `services/chat/.../chat/control/ChatConversationControlDecisionService.kt` · **Layer:** svc
- **Strategy:** Bring **Conversation-control cooldown windows** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Conversation-control cooldown windows** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Conversation-control cooldown windows**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
