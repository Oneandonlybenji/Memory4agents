# Loading Experience Improvement Strategy - 2026-07-17

Status: Ready for execution.

Source index: [`../indexes/LOADING_ANIMATION_INDEX.md`](../indexes/LOADING_ANIMATION_INDEX.md)

Source report: [`../../../reports/frontend-and-design/LOADING_EXPERIENCE_IMPROVEMENT_REPORT_2026-07-17.md`](../../../reports/frontend-and-design/LOADING_EXPERIENCE_IMPROVEMENT_REPORT_2026-07-17.md)

Execution checklist: [`../../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md`](../../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md)

Standing App Shell checklist: [`../apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md`](../apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md)

## Objective

Make every real wait across apps and sites feel shorter, remain understandable, and end in a useful outcome. Preserve the shared workspace entry experience while extending its strongest properties—truthful copy, stable layout, status semantics, reduced motion, slow/stalled escalation, and recovery—to route content, local actions, mobile flows, and public sites.

This strategy does not seek animation uniformity. A fast static page with no loading UI is better than a loader flash. Consistency means applying the same decision rules to equivalent waits.

## Target Outcomes

1. Users never wait longer because of a cosmetic minimum delay.
2. One operation produces one coherent loading transition, not stacked or sequential loaders.
3. Every visible wait explains what is happening without claiming unproven success.
4. Every wait exits to content, empty, denied, offline/stale, retry/error, unavailable, or cancelled state.
5. Loading preserves context and layout without implying unfinished controls are interactive.
6. Motion preferences and assistive-technology status are correct across shared and app-local indicators.
7. Engineers can identify the canonical loader for each surface and verify it with a repeatable guard or browser test.

## Strategic Decisions

### 1. Keep a tiered loading system

| Tier | Use | Canonical treatment |
| --- | --- | --- |
| 0 - Instant | Work normally finishes before about 150 ms. | Keep the current frame; render no loading UI. |
| 1 - Action | Submit, save, resend, publish, simulate, refresh, or upload within one control/region. | Compact pending indicator, stable label/accessibility, duplicate-submit prevention, local error/retry. |
| 2 - Content | A panel, list, chart, editor, or route body is being replaced. | Stable content-shaped skeleton or compact route panel. |
| 3 - App handoff | Initial workspace or protected app boot. | `WorkspaceSubAppLoading` and shell-preserving orientation. |
| 4 - Slow/stalled | Work exceeds normal duration. | Explanatory slow copy, then explicit recovery/terminal state. |

### 2. Do not hold completed work

The shared anti-flicker delay/minimum is sufficient for visual stability. Fixed floors such as Chat's 2.4-second bootstrap delay should be removed unless a measured product requirement is recorded. A minimum display window must never become a minimum time-to-interactive.

### 3. Use one loading authority per transition

Route code, data-state wrappers, and content panels may share configuration, but only one should own the full-page transition. Finance is the first consolidation target because both current families are live and can appear sequentially.

### 4. Preserve shared entry identity; keep content shapes local until reuse is real

The App Shell owns entry/handoff structure and status semantics. Apps own route vocabulary and content shapes. Promote a content skeleton into `@wa-aas/ui` only when at least two active consumers need the same pattern.

### 5. Treat no-loader sites as intentional until latency proves otherwise

Do not add loaders to static sites for cosmetic parity. Add feedback around verified asynchronous booking, checkout, auth, upload, or form waits. The static state remains the reduced-motion fallback.

### 6. Keep proof lanes separate

Source conformance, unit tests, browser-throttled behavior, performance measurement, and deployed/public verification are distinct. No source-only pass closes browser or public-host rows.

## Target State Model

Every asynchronous surface should implement or inherit this state progression:

```text
idle -> pending -> visible -> slow -> stalled
  |        |         |        |        |
  +--------+---------+--------+--------+-> content | empty | stale/offline
                                             | denied | unavailable
                                             | error/retry | cancelled
```

Rules:

- `pending` may remain visually silent during the anti-flicker window.
- `visible` must expose readable status and stable layout.
- `slow` must describe the work without pretending it is complete.
- `stalled` must provide a next action or explain why none is safe.
- Terminal states replace the loading animation; they do not sit behind it.

## Workstreams

### Workstream A - Perceived speed and transition ownership (P0)

Goal: eliminate waiting caused by the interface itself.

Actions:

- Remove or reduce `CHAT_MINIMUM_LOADER_MS = 2_400` to the shared anti-flicker policy.
- Consolidate Finance's router and data-state loading families behind one configuration and one full-page owner.
- Add an assertion that one navigation cannot show two full-page loader transitions.
- Review any other fixed loader timeouts discovered during runtime instrumentation.

Exit criteria:

- Chat reveals ready content without the 2.4-second floor.
- Finance presents one coherent transition and one vocabulary per navigation.
- No other fixed delay holds resolved content without an approved, documented reason.

### Workstream B - Terminal states and recovery (P0)

Goal: prevent indefinite or ambiguous waits.

Actions:

- Add deterministic delay and failure modes to the browser proof harness.
- Verify all protected routes and meaningful site async flows reach an allowed terminal state.
- Standardize slow copy around 4 seconds and stalled recovery around 12 seconds, adjusting only with measured evidence.
- Ensure denied, unpaid, unsupported, and offline routes do not masquerade as loading.

Exit criteria:

- Every tested loader resolves or escalates.
- Every stalled state has retry, reload, cancel, offline continuity, or a clear unavailable explanation.
- A loader persisting beyond the stalled threshold without action fails the acceptance test.

### Workstream C - Pending-action accessibility and motion (P0)

Goal: bring local spinners, buttons, overlays, refresh controls, and site actions up to the shared route-loader standard.

Actions:

- Define a small pending-action contract using existing Button, Spinner, status, and busy-region primitives.
- Inventory active raw `animate-spin`, `Loader2`, `LoaderCircle`, `ActivityIndicator`, and local spinner CSS call sites.
- Preserve accessible action names, apply `aria-busy` to the owner, and expose errors/retry next to the initiating action.
- Stop indefinite animation for `prefers-reduced-motion` while retaining static status.
- Verify focus remains stable during pending-to-terminal transitions.

Exit criteria:

- All active pending-action indicators meet the contract or have a documented exception.
- Reduced-motion, forced-colors, keyboard, and screen-reader checks pass on representative app, mobile, and site flows.

### Workstream D - Context preservation and layout stability (P1)

Goal: show the smallest useful placeholder while minimizing layout shift.

Actions:

- Keep the App Shell skeleton for protected app handoff.
- Use compact route panels for route-body replacement and content-shaped skeletons for predictable complex layouts.
- Validate Product and Creative as reference patterns before expanding them.
- Ensure skeletons are `aria-hidden` when status is announced elsewhere and do not resemble enabled controls.
- Measure loading-to-content CLS on representative desktop and mobile routes.

Exit criteria:

- Tested loading transitions meet `CLS <= 0.1`.
- No loading placeholder traps focus, causes major reflow, or appears interactive.
- Shared abstractions have at least two active consumers.

### Workstream E - Canonical ownership and cleanup (P1)

Goal: make the live implementation obvious and guard it from drift.

Actions:

- Convert required compatibility loaders to thin re-exports of canonical sources.
- Consolidate the two live Finance families.
- Wire or remove the unused Game route loader.
- Remove or explicitly document CRM's non-canonical `src/app/index.html` boot loader.
- Remove or document unused starter-template skeleton copies.
- Expand the machine-readable loading registry to apps, App Shell-owned surfaces, sites, owner, tier, terminal-state policy, and proof status.

Exit criteria:

- Every indexed surface has one canonical implementation or an explicit no-loader decision.
- Compatibility paths contain no divergent loading JSX.
- Source guards validate both expected canonical paths and forbidden duplicate paths.

### Workstream F - Site and mobile fit (P1)

Goal: apply the same behavior contract without importing workspace chrome into standalone products.

Actions:

- Lead Caravan: unify checkout, form, booking, and payment pending/error semantics.
- WA-AAS site: unify cart, auth submit, and resend indicators; preserve reduced motion.
- Book With Benji: keep the static `aria-busy` state unless measurement justifies richer progress.
- Mobile: align `ActivityIndicator` and `RefreshControl` labels, refresh ownership, and failure states.
- No-loader sites: add feedback only when a verified asynchronous flow is introduced.
- Starter template: provide one accessible, reduced-motion example and remove unexplained unused copies.

Exit criteria:

- Each real site/mobile wait has local status, terminal-state behavior, and reduced-motion handling.
- Static and synchronous pages remain loader-free.

### Workstream G - Measurement and regression protection (P0/P2)

Goal: manage loading as a user-visible performance and reliability behavior.

Actions:

- Record `loading_started`, `loading_visible`, `loading_slow`, `loading_stalled`, and terminal outcome without storing sensitive payloads.
- Measure visible loading duration and time-to-terminal at P50/P95 by surface and transition tier.
- Add throttled Playwright coverage for representative entry, route, content, action, and site flows.
- Keep `bun run check:app-loaders` as the fast source guard and extend it only where it can prove current source truth.
- Add a CI/browser failure for any tested loader that remains active beyond its allowed stalled state.

Exit criteria:

- A dashboard or durable run artifact reports loading duration, stalled rate, and terminal outcomes.
- Regression tests cover one representative flow per tier and every P0 exception.
- Telemetry contains no tenant IDs, raw payloads, credentials, or sensitive error bodies.

## Delivery Sequence

| Phase | Scope | Why this order | Completion signal |
| --- | --- | --- | --- |
| 0 - Baseline proof | Deterministic delay/failure harness, metric schema, current screenshots/timings. | Prevents “improvements” from being judged only by source shape. | Reproducible before-state evidence exists. |
| 1 - Immediate user harm | Chat floor, Finance double transition, stalled-state acceptance test. | Removes known waiting and ambiguity first. | Measured visible wait decreases and transitions remain correct. |
| 2 - Shared local contract | Pending actions, motion, busy semantics, focus, error/retry. | Creates a reusable rule before touching many call sites. | Representative app/site/mobile examples pass. |
| 3 - Fleet adoption | App, site, and mobile call-site updates; terminal-state matrix. | Applies the proven contract without broad speculative abstraction. | All P0/P1 surface rows are closed or explicitly excepted. |
| 4 - Cleanup and guardrails | Dead/duplicate removal, registry, source/CI checks. | Cleanup follows behavior decisions so live code is not removed accidentally. | Canonical ownership is machine-checkable. |
| 5 - Runtime/public proof | Desktop/mobile/browser/deployed verification and metrics review. | Final closeout requires the actual user surfaces. | All closeout gates pass in named proof lanes. |

## Ownership Model

| Lane | Primary responsibility |
| --- | --- |
| App Shell/shared platform | Tier-3 handoff family, timing defaults, slow/stalled support, shared status and spinner primitives, source guard. |
| App owners | Route vocabulary, content-shaped placeholders, local action states, terminal outcomes, app tests. |
| Site owners | Standalone pending/error patterns without importing protected workspace chrome. |
| Mobile owner | Native indicator/accessibility behavior and refresh terminal states. |
| QA/performance | Deterministic latency/failure harness, screenshots, CLS/timing measurement, resolution assertions. |
| Observability | Privacy-safe state-transition metrics and stalled-rate reporting. |

## Verification Gates

Source and focused tests:

```bash
bun run check:app-loaders
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts apps/app-shell-app/src/app/loading.test.ts
```

Documentation and generated control surfaces:

```bash
bun run checklists:refresh
bun run strategy:report:index
git diff --check
```

Implementation batches should additionally run the owning app/site typecheck, lint, and focused tests. Shared component changes widen to `bun run check:repo-structure` and the shared package checks. Browser/runtime and deployed-host proof remain mandatory separate lanes.

## Closeout Gates

- No P0 checklist row remains open.
- Every active loader has a terminal-state proof or an explicit scoped exception.
- Chat and Finance known perceived-speed defects are measured and closed.
- Active inline animations meet the pending-action, accessibility, and reduced-motion contract.
- Tested transitions meet the layout-stability target.
- Every site has either verified async feedback or a documented no-loader decision.
- Duplicate/dead candidates are resolved and canonical ownership is indexed.
- Source, browser, performance, and public/deployed evidence are reported separately and honestly.
