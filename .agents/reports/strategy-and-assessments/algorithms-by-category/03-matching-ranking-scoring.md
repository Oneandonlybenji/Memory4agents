# Algorithm Hardening — matching / ranking / scoring

**Generated:** 2026-07-10 · **Category 3/19** · **17 algorithms · 119 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category matching-ranking-scoring`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Rankers must be deterministic and stable: equal scores need a defined tiebreak, and weights need to be documented and tunable in one place. Guard against ties producing nondeterministic order across runs.

---

### CRM review queue ranking

- **Location:** `services/App-Shell/.../crm/review/CrmReviewQueueController.kt:523` · **Layer:** svc
- **Strategy:** Bring **CRM review queue ranking** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **CRM review queue ranking** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **CRM review queue ranking**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Sales leaderboard ranking + most-improved

- **Location:** `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:1144` · **Layer:** svc
- **Strategy:** Bring **Sales leaderboard ranking + most-improved** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Sales leaderboard ranking + most-improved** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Sales leaderboard ranking + most-improved**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Pipeline stage defaults / forecast categorization

- **Location:** `services/chat/.../airtable/frontend/CrmPipelineDefaults.kt:79` · **Layer:** svc
- **Strategy:** Bring **Pipeline stage defaults / forecast categorization** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Pipeline stage defaults / forecast categorization** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Pipeline stage defaults / forecast categorization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Message suggestion scoring

- **Location:** `services/chat/.../airtable/frontend/PostgresChatAppFrontendRepository.kt:379` · **Layer:** svc
- **Strategy:** Bring **Message suggestion scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Message suggestion scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Message suggestion scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Conversation-control rule decisioning

- **Location:** `services/chat/.../chat/control/ChatConversationControlDecisionService.kt:208` · **Layer:** svc
- **Strategy:** Bring **Conversation-control rule decisioning** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Conversation-control rule decisioning** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Conversation-control rule decisioning**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Contact enrichment score normalization

- **Location:** `services/chat/.../integrations/enrichment/CrmContactEnrichmentService.kt:877` · **Layer:** svc
- **Strategy:** Bring **Contact enrichment score normalization** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Contact enrichment score normalization** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Contact enrichment score normalization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Workflow dry-run condition matcher

- **Location:** `services/project-management/.../workflows/ProjectWorkflowDryRunMatcher.kt:20` · **Layer:** svc
- **Strategy:** Bring **Workflow dry-run condition matcher** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Workflow dry-run condition matcher** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Workflow dry-run condition matcher**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game leaderboard submit/top

- **Location:** `services/game/.../game/GameSessionService.kt:334` · **Layer:** svc
- **Strategy:** Bring **Game leaderboard submit/top** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Game leaderboard submit/top** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Game leaderboard submit/top**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Review-role rank / merges

- **Location:** `services/creative/.../creative/CreativeWriteService.kt:941` · **Layer:** svc
- **Strategy:** Bring **Review-role rank / merges** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Review-role rank / merges** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Review-role rank / merges**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Multi-armed bandit provider selection (UCB)

- **Location:** `apps/chat-app/chat_components/AssistantPanel.tsx:304` · **Layer:** app
- **Strategy:** Bring **Multi-armed bandit provider selection (UCB)** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Multi-armed bandit provider selection (UCB)** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Multi-armed bandit provider selection (UCB)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Fuzzy command ranking

- **Location:** `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts:132` · **Layer:** app
- **Strategy:** Bring **Fuzzy command ranking** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Fuzzy command ranking** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Fuzzy command ranking**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Registry-upgrade issue scoring

- **Location:** `apps/crm-app/src/app/crm-entity-registry-upgrades.ts:223` · **Layer:** app
- **Strategy:** Bring **Registry-upgrade issue scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Registry-upgrade issue scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Registry-upgrade issue scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Risk-driver derivation (rules engine)

- **Location:** `apps/customer-success-app/src/app/models/health-drivers.ts:71` · **Layer:** app
- **Strategy:** Bring **Risk-driver derivation (rules engine)** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Risk-driver derivation (rules engine)** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Risk-driver derivation (rules engine)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Owner portfolio-load + overload detection

- **Location:** `apps/customer-success-app/src/app/models/portfolio-capacity.ts:137` · **Layer:** app
- **Strategy:** Bring **Owner portfolio-load + overload detection** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Owner portfolio-load + overload detection** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Owner portfolio-load + overload detection**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Intake auto-routing rules engine

- **Location:** `apps/project-management-app/src/app/logic/intakeRouting.ts:66` · **Layer:** app
- **Strategy:** Bring **Intake auto-routing rules engine** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Intake auto-routing rules engine** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Intake auto-routing rules engine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cross-provider ranked merge

- **Location:** `libraries/search-contract/src/index.ts:129` · **Layer:** lib
- **Strategy:** Bring **Cross-provider ranked merge** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Cross-provider ranked merge** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Cross-provider ranked merge**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Title-match scoring

- **Location:** `libraries/pipeline-runtime/src/index.js:143` · **Layer:** lib
- **Strategy:** Bring **Title-match scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Title-match scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Title-match scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
