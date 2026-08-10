# Algorithm Hardening — parsing / tokenizing / state machine

**Generated:** 2026-07-10 · **Category 11/19** · **14 algorithms · 99 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category parsing-tokenizing-state-machine`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Parsers must reject malformed input safely (no crash, no injection) and cover the full grammar. State machines need every transition tested, including illegal transitions. Fuzz the untrusted-input ones.

---

### TS→Kotlin model generator / TS inventory parser

- **Location:** `services/App-Shell/.../model-management/.../KotlinModelPlanner.kt:342` · **Layer:** svc
- **Strategy:** Bring **TS→Kotlin model generator / TS inventory parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **TS→Kotlin model generator / TS inventory parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **TS→Kotlin model generator / TS inventory parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook endpoint SSRF URL/IP parser

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookEndpointGuard.kt:28` · **Layer:** svc
- **Strategy:** Bring **Webhook endpoint SSRF URL/IP parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Webhook endpoint SSRF URL/IP parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Webhook endpoint SSRF URL/IP parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Automation side-effect update parser

- **Location:** `services/crm/.../automation/CrmAutomationSideEffectExecutor.kt:298` · **Layer:** svc
- **Strategy:** Bring **Automation side-effect update parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Automation side-effect update parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Automation side-effect update parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing session lifecycle FSM

- **Location:** `services/legal/.../documents/CrmDocumentsWriteRepository.kt:932` · **Layer:** svc
- **Strategy:** Bring **Signing session lifecycle FSM** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Signing session lifecycle FSM** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Signing session lifecycle FSM**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Copy generation / AI data-URL field parsers

- **Location:** `services/creative/.../CreativeCopyGenerationService.kt:137` · **Layer:** svc
- **Strategy:** Bring **Copy generation / AI data-URL field parsers** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Copy generation / AI data-URL field parsers** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Copy generation / AI data-URL field parsers**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Host caps file size parser

- **Location:** `services/tech/.../servers/HostCapsFileEditor.kt:279` · **Layer:** svc
- **Strategy:** Bring **Host caps file size parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Host caps file size parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Host caps file size parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Checkout origin parsing

- **Location:** `services/product/.../orders/CheckoutService.kt:587` · **Layer:** svc
- **Strategy:** Bring **Checkout origin parsing** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Checkout origin parsing** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Checkout origin parsing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Subscription payment-provider resolution

- **Location:** `apps/app-shell-app/src/lib/checkoutProvider.ts:25` · **Layer:** app
- **Strategy:** Bring **Subscription payment-provider resolution** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Subscription payment-provider resolution** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] RISK: name implies dynamic selection but it hard-pins to `whop` and suppresses legacy providers — rename or document the override-collapse intent; test the `ignoredProvider` telemetry path
  - [ ] Locate or create the test that covers **Subscription payment-provider resolution**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Feature-flag evaluation precedence engine

- **Location:** `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:86` · **Layer:** app
- **Strategy:** Bring **Feature-flag evaluation precedence engine** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Feature-flag evaluation precedence engine** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Feature-flag evaluation precedence engine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Recursive-descent arithmetic evaluator

- **Location:** `libraries/forms-schema/src/expr.ts:92` · **Layer:** lib
- **Strategy:** Bring **Recursive-descent arithmetic evaluator** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Recursive-descent arithmetic evaluator** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Recursive-descent arithmetic evaluator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Hotkey combo parser + chord-dispatch FSM

- **Location:** `apps/app-shell-app/platform/hotkeys/src/registry.ts:110` · **Layer:** lib
- **Strategy:** Bring **Hotkey combo parser + chord-dispatch FSM** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Hotkey combo parser + chord-dispatch FSM** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Hotkey combo parser + chord-dispatch FSM**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Animation state machine

- **Location:** `libraries/game/client-engine/src/animation/animation-controller.ts:75` · **Layer:** lib
- **Strategy:** Bring **Animation state machine** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Animation state machine** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Animation state machine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### server-launcher log/manifest/failure parsers

- **Location:** `server-launcher/src/app/src/main/launcher-core.ts:45` · **Layer:** tool
- **Strategy:** Bring **server-launcher log/manifest/failure parsers** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **server-launcher log/manifest/failure parsers** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **server-launcher log/manifest/failure parsers**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### CSS color-function tokenizer

- **Location:** `design_system/scripts/tokenize-app-css.mjs:40` · **Layer:** site
- **Strategy:** Bring **CSS color-function tokenizer** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **CSS color-function tokenizer** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **CSS color-function tokenizer**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
