# Algorithm Hardening — pagination / cursor

**Generated:** 2026-07-10 · **Category 8/19** · **5 algorithms · 30 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category pagination-cursor`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Cursors must round-trip losslessly and be stable across inserts/deletes (keyset, not offset). Treat the cursor as untrusted input: validate and reject tampered/malformed values.

---

### Messages keyset cursor

- **Location:** `services/chat/.../chat/ChatService.kt:1213` · **Layer:** svc
- **Strategy:** Bring **Messages keyset cursor** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Messages keyset cursor** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Messages keyset cursor**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Notification cursor decode

- **Location:** `services/chat/.../notifications/ChatNotificationService.kt:118` · **Layer:** svc
- **Strategy:** Bring **Notification cursor decode** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Notification cursor decode** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Notification cursor decode**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Projects notification cursor

- **Location:** `services/project-management/.../ProjectsNotificationService.kt:92` · **Layer:** svc
- **Strategy:** Bring **Projects notification cursor** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Projects notification cursor** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Projects notification cursor**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Message virtualization row-size estimator

- **Location:** `apps/chat-app/chat_components/ChatArea.tsx:181` · **Layer:** app
- **Strategy:** Bring **Message virtualization row-size estimator** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Message virtualization row-size estimator** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Message virtualization row-size estimator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### List pagination (page clamp)

- **Location:** `apps/product-app/src/app/product-list-state.ts:143` · **Layer:** app
- **Strategy:** Bring **List pagination (page clamp)** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **List pagination (page clamp)** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **List pagination (page clamp)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
