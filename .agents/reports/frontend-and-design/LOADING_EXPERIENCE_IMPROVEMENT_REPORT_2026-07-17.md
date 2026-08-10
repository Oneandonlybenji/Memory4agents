# Loading Experience Improvement Report - 2026-07-17

Status: Complete as a source-grounded assessment. Runtime, browser, performance, and deployed-host proof remain open execution lanes.

Scope: every top-level `apps/*` package, App Shell-owned Mobile and Tools/Sandbox surfaces, all seven deployable sites in `sites/README.md`, and `sites/_starter-template`.

Source index: [`../../knowledge-base/Scrolls/indexes/LOADING_ANIMATION_INDEX.md`](../../knowledge-base/Scrolls/indexes/LOADING_ANIMATION_INDEX.md)

Follow-on strategy: [`../../knowledge-base/Scrolls/strategies/LOADING_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-07-17.md`](../../knowledge-base/Scrolls/strategies/LOADING_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-07-17.md)

Execution checklist: [`../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md`](../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md)

Historical app-only references:

- [`APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md`](APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md)
- [`LOADING_EXPERIENCES_BASELINE_STRATEGY.md`](LOADING_EXPERIENCES_BASELINE_STRATEGY.md)
- [`../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md`](../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md)

## Executive Summary

The workspace-app entry experience is structurally stronger than the fleet-wide user experience. The 10 protected workspace subapps now share the App Shell loader family, preserve orientation, expose status semantics, and use canonical `loading.next.tsx` boundaries. The public frontend and selected site flows also have intentional reduced-motion-aware loading states.

The remaining user risk is concentrated after entry and outside that shared baseline:

1. Loading is not yet proven to terminate correctly under real latency, failure, denied access, offline state, or stale data across every surface.
2. Chat deliberately holds its bootstrap loader for at least 2.4 seconds, while Finance can show two different loading messages during one navigation. Both make the product feel slower than the underlying work.
3. Inline action spinners and local skeletons do not consistently inherit the shared status, `aria-busy`, reduced-motion, stable-layout, and retry rules.
4. Public sites use three different policies: animated loading on two sites, static loading text on one, and no loading UI on four. That is not automatically wrong, but the repo lacks a documented rule that distinguishes instant/static pages from real asynchronous waits.
5. Duplicate, unused, compatibility, and non-canonical loader implementations increase the chance that a future fix lands in code users never see.

The recommended outcome is not “put an animation everywhere.” It is to shorten or eliminate unnecessary waits, reserve space when a wait is real, use the smallest truthful indicator for the task, and always replace loading with a clear terminal state.

## Current Fleet Assessment

| Area | Current condition | User impact | Priority |
| --- | --- | --- | --- |
| Protected workspace entry | Shared shell-preserving loader is present across 10 subapps; source guard is green. | Consistent orientation and identity at entry. | Preserve |
| Slow/stalled/failure behavior | Shared support exists, but per-route browser proof is incomplete. | A route can appear indefinitely busy or fail without a recovery path. | P0 |
| Chat bootstrap | `CHAT_MINIMUM_LOADER_MS = 2_400`. | Fast responses are intentionally delayed; perceived performance is worse than actual performance. | P0 |
| Finance navigation | Two live `FinanceRouteLoadingState` families can render sequential messages. | One navigation can look like two separate waits. | P0 |
| Inline actions | Many app-local `animate-spin`, icon-spinner, button-text, and overlay patterns. | Pending state, accessible name, motion preference, and retry behavior vary by feature. | P0 |
| Public/site flows | Lead Caravan checkout and WA-AAS auth/cart animate; Book With Benji is static; four sites have no loading UI. | Some real waits are clear, while others may lack feedback; instant pages should stay animation-free. | P1 |
| Content-shaped placeholders | Product and Creative have strong examples; adoption is uneven. | Generic cards can preserve less context than the content users expect. | P1 |
| Duplicate/dead candidates | Chat, Finance, Game, CRM, and starter templates contain duplicate, unused, or non-canonical candidates. | Maintenance effort can target the wrong implementation and reintroduce drift. | P1 |
| Runtime measurement | The source index explicitly does not prove browser visibility, resolution, CLS, or deployed behavior. | Current quality cannot be ranked by actual user wait time. | P0 proof gap |

## User-Centered Loading Contract

Every loading state should meet the following contract.

| Situation | Preferred treatment | Avoid |
| --- | --- | --- |
| Work finishes under about 150 ms | Keep the current frame; do not flash a loader. | Instant spinner flashes. |
| Route/app handoff | Preserve shell orientation and show app-specific, truthful status. | Blank screens or unrelated branding. |
| Content fetch | Use a stable, content-shaped skeleton when it helps users understand what is coming. | Skeletons that look interactive. |
| Single action | Keep the label, mark the owning control or region busy, and show a compact indicator. | Replacing the whole page with a loader. |
| Measurable upload/import/export | Show real progress and allow safe cancellation when supported. | Indeterminate animation for measurable work. |
| Slow work | Explain what is still happening without claiming success. | Repeating generic “Loading...” forever. |
| Stalled or failed work | Replace loading with retry, reload, offline/stale, denied, or unavailable state. | Infinite animation with no next action. |
| Reduced-motion preference | Stop sweeps, spins, pulses, and shader loops; retain a clear static status. | Making status disappear with the motion. |

The existing shared timing model is a useful default: delay loader visibility around 150 ms, preserve a visible state long enough to avoid flicker, show slow copy around 4 seconds, and escalate to a stalled/recovery state around 12 seconds. Fixed artificial delays should not extend real completion.

## Findings And Recommendations

### F1 - Terminal-state behavior is the largest unproven risk (P0)

The shared App Shell components support slow, stalled, retry, stale, empty, denied, and error states, but the current index proves source presence rather than actual transitions. Public sites and inline action loaders have even less centralized coverage.

Recommendation:

- Build a throttled browser matrix that proves each meaningful loader becomes content, empty, denied, offline/stale, retry/error, or intentional unavailable state.
- Add deterministic delay and failure controls to browser tests instead of relying on lucky network timing.
- Treat a loader that remains visible after the stalled threshold without a next action as a release-blocking defect.

### F2 - Remove self-inflicted waiting and double transitions (P0)

Chat's 2.4-second bootstrap floor is the clearest artificial delay in the fleet. Finance has two distinct live route-loading implementations, so a single navigation can communicate “Opening” and then “Loading” as if work restarted.

Recommendation:

- Remove the Chat fixed floor or reduce it to the shared anti-flicker minimum; measure the before/after loading-visible duration.
- Select one Finance route-loading authority and make router, data-state, and panel callers share the same copy/configuration.
- Add a test that one navigation produces at most one full-page loading transition.

### F3 - Standardize local pending-action behavior (P0)

The shared workspace route loader is accessible and reduced-motion aware, but local buttons, overlays, imports, publishing actions, simulations, auth submits, and cart fallbacks use different spinner contracts.

Recommendation:

- Define a small shared pending-action contract using existing `Spinner`, status, and button primitives.
- Keep the original action label or expose an equivalent accessible name.
- Apply `aria-busy` to the owning region, not indiscriminately to the whole document.
- Disable duplicate submission without hiding cancel, retry, or navigation when those actions remain safe.
- Require a static reduced-motion rendering for every indefinite animation.

### F4 - Preserve context with the right level of skeleton (P1)

Product and Creative demonstrate useful content-shaped loading. The shared App Shell family is appropriate for app handoff, but a full shell loader is too heavy for small in-page actions and a generic spinner is too weak for complex content replacement.

Recommendation:

- Keep `WorkspaceSubAppLoading` as the entry/handoff family.
- Use compact route panels for page-area replacement.
- Promote content-shaped skeleton patterns only after a second real consumer exists; avoid speculative shared abstractions.
- Reserve dimensions and match the eventual layout closely enough to minimize layout shift.

### F5 - Remove maintenance traps (P1)

The source index identifies these candidates:

- `apps/chat-app/chat_components/loading.tsx`: compatibility implementation that repeats canonical JSX and omits an explicit namespace.
- `apps/game-app/src/app/game_components/GameRouteLoadingState.tsx`: no external runtime import found.
- Two live Finance route-loading families.
- `apps/crm-app/src/app/index.html`: rich boot loader not referenced by the current Next configuration.
- Copied, unimported starter-template skeleton primitives.

Recommendation:

- Prefer thin re-exports for required compatibility paths.
- Delete dead candidates after focused import/build verification, or wire them with a named user need.
- Document intentionally retained demos/templates so audits do not mistake them for production behavior.

### F6 - Give sites an explicit policy, not mandatory animation (P1)

Two deployable sites have animated loading states, one has static loading text, and four have no loading UI. Static marketing pages may render quickly enough that a loader would make them feel slower.

Recommendation:

- Do not add loaders to `keystroke-lock`, `oneandonlybenji`, `yourhvacinfo`, or `yoursolarinfo` solely for visual consistency.
- Add feedback only around verified asynchronous waits such as checkout hosting, booking availability, authentication, upload, or form submission.
- Make Lead Caravan form/booking/payment states share the checkout skeleton's status and recovery quality.
- Make WA-AAS auth/cart indicators use one reduced-motion and accessible-name contract.
- Keep Book With Benji's static `aria-busy` treatment unless runtime measurement shows a need for stronger progress feedback.

## Surface Improvement Map

| Surface | Recommended next improvement |
| --- | --- |
| App Shell | Prove root and protected handoffs under throttle; keep public startup separate from workspace chrome. |
| Chat | Remove/reduce the 2.4-second floor; consolidate compatibility loading JSX; replace bare-text fallbacks with status-aware compact states. |
| Creative | Verify builder/content skeleton layout stability and reduced motion; retain feature-local skeletons while they have one consumer. |
| CRM | Confirm startup and route variants resolve correctly; remove or explicitly document the non-canonical `index.html` boot loader. |
| Customer Success | Prove lifecycle profiles and cross-app handoffs reach honest terminal states. |
| Desktop | Measure library scan/open latency; add feedback only when work is long enough to need it. |
| Finance | Consolidate the two live route-loading families and eliminate sequential loading copy. |
| Front End | Preserve the lean reduced-motion-aware public loader; avoid protected workspace chrome. |
| Game | Add clear busy/progress treatment for simulation/import/drive operations; wire or remove the unused route component. |
| Legal | Browser-verify legal tone, route profiles, and terminal-state handling. |
| Product | Preserve content-shaped skeletons and verify they match final layouts without interactive-looking placeholders. |
| Projects | Add specific slow/stalled/retry copy and prove the shell handoff exits loading reliably. |
| Tech | Preserve the Tech-local loader identity; test provider startup failure and unsupported-route outcomes. |
| Mobile | Align `ActivityIndicator` and `RefreshControl` with accessible labels, nonblocking refresh behavior, and terminal errors. |
| Tools/Sandbox | Prove unsupported/internal routes become unavailable or error states rather than indefinite loading. |
| `_starter-template` | Define one accessible, reduced-motion template pattern; remove or document copied unused skeletons. |
| Book With Benji | Preserve static status unless booking latency justifies a richer state; prove failure and empty availability outcomes. |
| Keystroke Lock | No loader work unless a real asynchronous flow is introduced. |
| Lead Caravan | Unify checkout, form, booking, and payment pending/error semantics. |
| One and Only Benji | No loader work unless a real asynchronous flow is introduced. |
| WA-AAS site | Unify auth, resend, and cart spinner semantics; preserve reduced-motion behavior. |
| Your HVAC Info | No loader work unless a real asynchronous flow is introduced. |
| Your Solar Info | No loader work unless a real asynchronous flow is introduced. |

## Success Measures

The improvement program should close against observable user outcomes:

- Every tested loader reaches an intentional terminal state.
- No fixed minimum delay holds completed work longer than the shared anti-flicker window without a documented product reason.
- One navigation produces no more than one full-page loading transition.
- Slow states explain the wait by about 4 seconds; stalled states offer a next action by about 12 seconds.
- Loading-to-content transitions stay within the product's CLS budget, with a target of `CLS <= 0.1` for the tested flow.
- All status-bearing loaders expose a readable status; owning controls or regions expose busy state; focus is not trapped or reset by loading UI.
- Reduced-motion users receive static status rather than sweeps, spins, pulses, or shader motion.
- Static/instant pages remain free of unnecessary loader flashes.
- Duplicate or dead loader candidates are removed, re-exported, wired, or explicitly documented.

## Proof Boundary

This report derives recommendations from the 2026-07-16 source inventory and current artifact history. It does not claim current runtime visibility, timing, Core Web Vitals, browser accessibility, local-stack readiness, or deployed-host parity. Those are explicit open rows in the companion execution checklist.
