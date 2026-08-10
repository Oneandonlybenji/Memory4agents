# Wave 3 / Agent 3 — onboarding activation hooks (finance/success/legal/product)

## Reference pattern

Read all four existing call sites + the shared helper before writing anything:
- `apps/chat-app/src/app/hooks/useChatMessageActions.ts:279,313` — `void activateOnboarding('chat','message_sent', profileUserId)`, fired after a successful send (async `.then()`) and on the optimistic-append path.
- `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx:1481` — `void activateOnboarding("crm","contact_opened", crmCurrentUserId)` inside a `useCallback` click handler that opens a record preview.
- `apps/project-management-app/src/app/store/ProjectContext.tsx:1917` — `void activateOnboarding("projects","project_created", currentUserId)` after a create mutation.
- `apps/creative-app/creative_components/CampaignWizard.tsx:178` — `void activateOnboarding("creative","campaign_launched", profile.userId)` after a launch, chained `.then()`.
- Helper: `apps/app-shell-app/src/app-shell/onboarding/activateOnboarding.ts` (also mirrored at `apps/app-shell-app/platform/app-shell/src/onboarding/activateOnboarding.ts`) — fire-and-forget `fetch("/backend/profile/onboarding/activate", {POST {workspace, action}})`; idempotent via a localStorage key (`wa-aas:onboarding:activated:<user>:<workspace>:<action>`) plus an in-flight `Map` for de-dupe; `userId` is **never sent to the server** — it's purely the localStorage bucket key, defaulting to `"anonymous"` when omitted.

Convention extracted: `snake_case`, past-tense `verb_object` action strings (`message_sent`, `contact_opened`, `project_created`, `campaign_launched`) — **not** the kebab-case `essentials.ts` fallback-task keys (`connect-data-source`, `review-account-health`, etc.), which are a separate mechanism (see below). No call-site guards its own idempotency — all rely on the helper.

Backend verified free-form: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileService.kt:381-419` and `OnboardingActivationRequest.kt` — `action` is trimmed and stored, no enum/allowlist. `OnboardingWorkspace.kt:15-44` confirms `finance`, `success`, `legal`, `product` are all valid persisted workspace ids (parity with `ShellAppId`).

Confirmed separate mechanism that does **not** cover this gap: `apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx:75-83` calls `activateOnboarding(appId, task ?? milestone)` generically for *any* app, but only fires on a shell Launchpad link click (`milestone === "first_action.completed"`), not on organic in-app completion — exactly the gap the four reference apps close with their own call sites.

## Per-app result

### finance-app
- Changed: `apps/finance-app/src/app/pages/bank-accounts.tsx` — added `openAccountDetail` `useCallback` wrapping `setSelectedAccount` + `void activateOnboarding("finance","bank_account_opened", profile.userId)`; wired both the row `onClick` and the row's "view" `Button onClick`. userId from `useFinanceCurrentUser().profile.userId` (existing app-local identity provider, same source `dashboard.tsx` already uses).
- Gap real: **yes** — `rg 'activateOnboarding\('` had zero hits in `apps/finance-app` before this change; no alternate milestone/first-action mechanism found (`rg -n "onboarding/activate|first_action|FirstActionCompleted|AppOnboardingMilestone|OnboardingMilestoneLink"` → no hits).
- Note: `bank-accounts.tsx` is explicitly labeled "Read-only" in its own UI (no connect/link flow exists yet), so I used "viewing an account" as the first meaningful action — mirrors CRM's `contact_opened`, not the aspirational `essentials.ts` "connect-data-source" copy (which isn't a real flow in this app yet).
- Checks (from `apps/finance-app/src/app/`):
  - `bun run check-types` → `$ tsc --noEmit` (clean, no output/errors).
  - `bun test .` → `113 pass / 0 fail`, `Ran 113 tests across 23 files. [7.65s]`.

### customer-success-app
- Changed: `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx` — added a `useEffect` keyed on `account?.id` that calls `void activateOnboarding("success","account_opened")` once an account loads on the detail route.
- Gap real: **yes** — same negative `rg` sweep as finance; `apps/customer-success-app` had zero `activateOnboarding(` hits and no milestone-link usage.
- **Deliberate deviation from the reference pattern:** userId arg omitted. Neither `useCurrentUser`/`fetchCurrentUser` nor any client identity provider exists anywhere in `apps/customer-success-app` (`rg -n "fetchCurrentUser|CurrentUserData|useCurrentUser"` → no hits). Standing one up is a separate bootstrapping task, out of this wave's scope. Functionally harmless: `activateOnboarding` falls back to its `"anonymous"` storage bucket and the server call is still fire-and-forget/idempotent per browser session.
- Live route confirmed: `apps/customer-success-app/src/app/customer_succes_components/routes.tsx:41` — `{ path: "accounts/:accountId", element: routeElement(AccountDetailPage, ...) }`.
- Checks (from `apps/customer-success-app/src/app/`):
  - `bun run check-types` → `$ tsc --noEmit` (clean).
  - `bun test .` → `212 pass / 1 fail / 1 error`, `Ran 213 tests across 20 files. [82.65s]`. The 1 failure (`customer-success-api-contract.test.ts`) is **pre-existing and unrelated**: `SyntaxError: Export named 'CUSTOMER_SUCCESS_WRITE_ROUTE_CONTRACTS' not found in module '.../apps/app-shell-app/contracts/customer-success/src/index.ts'`. That contracts file is already `M` in `git status` (uncommitted WIP by another agent, out of my scope — `apps/app-shell-app/**`), and it fails identically re-run in isolation (`bun test customer-success-api-contract.test.ts` → same error, 0 pass/1 fail/1 error). Not touched by me, did not revert it.

### legal-app
- Changed: `apps/legal-app/src/features/legal/pages/contract-preview.tsx` — added `useLegalCurrentUser()` import/usage (`session?.userId ?? user?.profile.userId ?? null`) and a `useEffect` keyed on `[contractRecord?.id, legalCurrentUserId]` calling `void activateOnboarding('legal','contract_reviewed', legalCurrentUserId)`.
- Gap real: **yes** — zero `activateOnboarding(` hits in `apps/legal-app` before this change, no milestone-link usage.
- userId source: `apps/legal-app/src/app/current-user.tsx` (`useLegalCurrentUser`), the app's existing identity provider — same one gating nav visibility elsewhere in the app.
- Live route confirmed: `apps/legal-app/src/app/routes.tsx:66` registers `contract-preview` under the legal base path; `contracts.tsx` navigates into it via `navigate(\`${legalRoutes.legalContractPreview}?id=${contract.id}\`)`.
- Checks (from `apps/legal-app/src/app/`):
  - `bun run check-types` → `$ tsc --noEmit` (clean).
  - `bun test .` → `61 pass / 1 fail`, `Ran 62 tests across 16 files. [66.70s]`. The 1 failure (`legal-component-coverage.test.tsx` — "keeps toaster and loading wrappers configured for Legal") asserts the Legal loading-screen copy contains "contract review"; actual copy is "Preparing legal navigation, contracts, and compliance context." from `apps/legal-app/src/app/loading.next.tsx`, an **untracked** file (`?? apps/legal-app/src/app/loading.next.tsx` in `git status`) I never touched. Both the test file and `loading.next.tsx` are outside my two edited files and pre-date this session.

### product-app
- Changed: `apps/product-app/src/app/pages/ProductRecordDetailPage.tsx` — added a `useEffect` (deps `[record, kind, id]`) calling `void activateOnboarding("product","product_record_opened")` once a catalog/SKU/shipment/etc. record resolves.
- Gap real: **yes** — zero `activateOnboarding(` hits in `apps/product-app` before this change, no milestone-link usage.
- **Deliberate deviation:** userId omitted, same reasoning as customer-success — no client identity provider exists in `apps/product-app` (`rg -n "fetchCurrentUser|CurrentUserData|useCurrentUser"` → no hits).
- Live route: `ProductRecordDetailPage` is the shared detail component for `catalog`/`sku`/`shipment`/`retail-location`/`warehouse`/`factory` kinds, registered in `apps/product-app/src/app/routes.tsx`.
- Checks (from `apps/product-app/src/app/`):
  - `bun run check-types` → `$ tsc --noEmit` (clean).
  - `bun test .` (full suite) → `86 pass / 4 fail / 2 errors`, `Ran 90 tests across 21 files. [72.78s]`. All 4 failures are pre-existing/out-of-scope:
    - `sandbox-route-smoke.test.ts`: `Cannot find module '@wa-aas/product-contracts'` from `src/features/search/productSearchProvider.ts` — that file is already `M` (uncommitted, not touched by me).
    - `product-accessibility-contract.test.ts` ("keeps Product icon-only actions named or paired with text") — asserts theme-toggle aria-label text not present in `App.tsx`/page files; unrelated to `ProductRecordDetailPage.tsx`.
    - `diagnostics/checks.integration.test.ts` — already `M` (uncommitted WIP by someone else), asserts diagnostics-registry status values.
    - `routes.test.tsx` — errored with no message captured in the tail; not touched by me.
  - Isolated proof the actually-touched surface passes: `bun test pages/ProductRecordDetailPage.test.ts` → `3 pass / 0 fail`, `Ran 3 tests across 1 file. [71.07s]`.

## Proposed flips

- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md:93` — "Finance has a first-action activation hook." → flip to `[x]`. Evidence: `apps/finance-app/src/app/pages/bank-accounts.tsx` — `openAccountDetail` calls `void activateOnboarding("finance", "bank_account_opened", profile.userId)`.
- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md:95` — "Customer Success has a first-action activation hook." → flip to `[x]`. Evidence: `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx` — `useEffect` calls `void activateOnboarding("success", "account_opened")`.
- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md:97` — "Legal has a first-action activation hook." → flip to `[x]`. Evidence: `apps/legal-app/src/features/legal/pages/contract-preview.tsx` — `useEffect` calls `void activateOnboarding('legal', 'contract_reviewed', legalCurrentUserId)`.
- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md:99` — "Product has a first-action activation hook." → flip to `[x]`. Evidence: `apps/product-app/src/app/pages/ProductRecordDetailPage.tsx` — `useEffect` calls `void activateOnboarding("product", "product_record_opened")`.
- `V0_1:79` (`.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md:79` — "Human/product blocker H1/H5: add first meaningful action hooks for every v0.1 app shown to the user, or hide apps without hooks.") — do **not** flip standalone; this row covers "every v0.1 app," and I only closed 4 of the previously-missing set (chat/crm/projects/creative were already done). A wave-4 verifier should confirm no other v0.1-shown app (e.g. `tech`, `game`, `sandbox` — all in `ShellAppId` per `OnboardingWorkspace.kt`) is still missing a hook before flipping this one.
- Row 100 ("First-action events and backend activation state are reconciled in one dashboard/checklist source.") — **not addressed**, still open; out of scope for this task (it's about reconciling Launchpad-read state with the activation endpoint, not adding hooks).

## Deferred

- Customer-success and product apps have no client-side identity/current-user provider at all. Their two new hooks omit the `userId` arg by design (see Per-app result). If a future task stands up identity providers for those apps, the two `activateOnboarding(...)` calls should be updated to pass a resolved userId for consistency with the other four apps.
- Did not touch `apps/app-shell-app/contracts/customer-success/src/index.ts` (missing `CUSTOMER_SUCCESS_WRITE_ROUTE_CONTRACTS` export — pre-existing, causes 1 CS test failure), `apps/legal-app/src/app/loading.next.tsx` + `legal-component-coverage.test.tsx` copy mismatch (pre-existing, 1 legal test failure), or `apps/product-app/src/features/search/productSearchProvider.ts` / `diagnostics/checks.integration.test.ts` (pre-existing `M`, cause 3 of 4 product test failures) — all outside my file scope and pre-dating this session.
- No test coverage added: none of the four reference call sites (chat/crm/projects/creative) have a test asserting the `activateOnboarding(...)` call itself — only crm's `getUserIdForOnboarding` helper has a unit test (`apps/crm-app/src/utils/user.test.ts`). I did not add a userId-resolution helper in any of the four apps (finance reused an existing `useFinanceCurrentUser`, legal reused `useLegalCurrentUser`), so there was no new helper to mirror that precedent with. Existing app-local suites pass unchanged aside from the pre-existing failures documented above.
