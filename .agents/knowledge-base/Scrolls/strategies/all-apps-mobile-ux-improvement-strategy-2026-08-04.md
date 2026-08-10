# All Apps Mobile UX Improvement Strategy - 2026-08-04

Status: Ready for execution.

Source report: [`../../../reports/frontend-and-design/mobile-all-apps-ux-review-2026-08-04.md`](../../../reports/frontend-and-design/mobile-all-apps-ux-review-2026-08-04.md)

Execution checklist: [`../../../Scrolls/checklists/mobile-all-apps-ux-improvement-strategy-2026-08-04.md`](../../../Scrolls/checklists/mobile-all-apps-ux-improvement-strategy-2026-08-04.md)

Source checklist: [`../../../Scrolls/checklists/mobile-all-apps-ux-review-2026-08-04.md`](../../../Scrolls/checklists/mobile-all-apps-ux-review-2026-08-04.md)

Audit helper: [`../../../reports/scripts-and-tools/mobile-all-apps-audit.cjs`](../../../reports/scripts-and-tools/mobile-all-apps-audit.cjs)

## Objective

Make every App Shell manifest app produce a usable, trustworthy mobile first viewport, then standardize the shared mobile shell rules so each app can be improved without one-off navigation, touch target, degraded state, and proof logic.

The immediate target is not visual polish. The target is a reliable mobile route contract:

- every shell-manifest web app renders something branded and actionable at phone widths;
- direct app ports and shell-composed routes have separate proof lanes;
- unauthenticated, offline, backend-down, and denied states are compact and useful;
- shared shell chrome does not collide with app chrome;
- interactive controls fit the viewport and meet the mobile target-size standard;
- future mobile regressions fail a repeatable repo-owned gate.

## Scope

In scope:

- Shell-manifest web apps from `libraries/platform/app-shell/src/manifest/subapps.json`: Public Frontend, Chat, CRM, Projects, Customer Success, Finance, Creative, Product, Legal, Tech, and Game.
- App-owned source paths from `module-catalog.yml`, including `apps/chat-app`, `apps/crm-app`, `apps/customer-success-app`, `apps/finance-app`, `apps/product-app`, `apps/project-management-app`, `apps/tech-app`, `apps/game-app`, `apps/front-end/src/app`, and App Shell platform packages.
- Shared mobile shell policy in `libraries/platform/app-shell/src/mobile/mobileShellPolicy.ts` and the compatibility mirror at `apps/app-shell-app/platform/app-shell/src/mobile/mobileShellPolicy.ts`.
- Native companion source at `apps/app-shell-app/mobile-app/src/app`.
- Mobile proof tooling under `apps/app-shell-app/platform-ops/scripts/quality/` and `.agents/reports/scripts-and-tools/`.

Out of scope for this strategy:

- Standalone `sites/**` mobile audits.
- Docker-only tools and sandbox surfaces not present in the shell subapp manifest.
- Electron desktop behavior.
- Public production claims without a separate deployed/public proof pass.

## Current State From The Report

The mobile audit found three different classes of failure. They should not be handled in the same lane.

| Class | Apps | Symptom | Strategy response |
| --- | --- | --- | --- |
| P0 route failure | CRM, Customer Success, Finance, Creative, Product, Legal | 500, connection reset, blank page, or raw `Internal Server Error`. | Restore mobile first paint before any layout polish. |
| Degraded but noisy | Chat, Projects, Tech | Route returns 200, but auth/backend failures dominate the viewport or expose diagnostics. | Use compact branded degraded states and stop repeated unauthenticated fetch loops. |
| Usable but not phone-shaped | Public Frontend, Game, Tech | Undersized controls, desktop rail, overflow, or floating controls overlap content. | Apply shared mobile shell rules plus app-specific layout fixes. |

The proof lane also needs repair:

- Integrated Docker `app-shell` and `backend` containers were mounted to other checkouts during the report.
- Direct app ports were browser-tested, but process provenance was unresolved.
- `full-ga-mobile-smoke-list.mjs --json` failed before listing routes because of a CRM contract import resolution error.
- Expo companion `check-types` failed because mobile workspace cards expect registry exports and fields that are not present.

## Strategic Decisions

### 1. Renderability beats polish

Any app returning a raw 500/reset/blank page at a phone viewport blocks completion. The minimum acceptable mobile surface is a branded shell/app degraded state with app name, status, one primary recovery action, and optional diagnostics behind disclosure.

### 2. Proof lanes stay separate

Do not close a mobile row with the wrong kind of evidence. Track these independently:

| Proof lane | What it proves | Example signal |
| --- | --- | --- |
| Source | The intended route, policy, or component exists in the current checkout. | `subapps.json`, `mobileShellPolicy.ts`, app route files. |
| Direct-port browser | Each app can render independently at phone width. | Playwright against app ports such as `:3001/chat`. |
| Shell-composed browser | The App Shell can compose promoted apps with current auth/navigation chrome. | Browser route through shell host. |
| Authenticated browser | Real signed-in and permissioned paths work. | Auth session proof, not just 401 handling. |
| Runtime provenance | The process/container serving the UI matches the checkout under test. | bind mount, PID, command, commit/path capture. |
| Public/deployed | The externally reachable app matches the intended surface. | public URL plus route evidence. |

### 3. Mobile chrome is a shared shell policy

Do not solve every app's phone header, drawer, bottom nav, safe area, alert height, floating action, and target-size behavior independently. The platform mobile policy already exists; the strategy is to make apps consume it consistently and prove it with route checks.

### 4. Degraded states are part of the product

Backend-down, signed-out, denied, stale, and offline states are not debug screens. They must be designed as mobile product states: short status, clear next action, bounded height, no console fetch loops, and diagnostics available only on request.

### 5. Native companion follows the registry

The Expo companion should not hard-code a subset of workspaces while the shell manifest includes more apps. Mobile cards should render from the same registry model, with explicit handling for unavailable, denied, and disabled states.

## Workstreams

### Workstream A - Proof And Runtime Stabilization (P0)

Goal: make every future mobile claim point at the intended checkout and a repeatable browser harness.

Actions:

- Rebuild or restart the App Shell/backend runtime from the current checkout before using integrated shell proof.
- Record container bind mounts, working directories, commands, PIDs, and route ports in the mobile evidence JSON.
- Repair `apps/app-shell-app/platform-ops/scripts/quality/full-ga-mobile-smoke-list.mjs --json` so it can enumerate routes without the CRM contract module error.
- Promote the temporary audit script into a durable quality command or make the existing full-GA mobile smoke command consume the same checks.
- Add an evidence output directory that works outside the read-only `.agents` runtime constraint, then copy or reference artifacts intentionally.

Exit criteria:

- A single command lists all manifest apps and mobile routes.
- A single command captures Pixel 7 evidence for every direct app route.
- Evidence records current checkout path and serving process/container provenance.
- The harness fails on raw 500 text, blank pages, connection resets, horizontal overflow, undersized visible command controls, and visible interactive overlaps.

### Workstream B - P0 Route First Paint (P0)

Goal: no direct app route produces a white mobile error page.

Actions:

- Add one route-level mobile fallback test for CRM, Customer Success, Finance, Creative, Product, and Legal.
- Capture server-side exceptions for each current 500/reset route and fix the route boot failure at the app boundary.
- Add a branded degraded state for missing auth, unavailable backend, missing data, and unsupported runtime.
- Ensure fallback pages include app identity, status, retry/sign-in action, and non-blocking diagnostics.

Exit criteria:

- CRM, Customer Success, Finance, Creative, Product, and Legal return a usable first viewport at 390px width.
- The visible body never contains only `Internal Server Error`.
- Browser screenshot shows branded app context, not blank browser chrome.
- Route-level checks fail if the app title or degraded-state action is missing.

### Workstream C - Shared Mobile Shell Policy (P0/P1)

Goal: make the same mobile chrome rules apply across apps.

Actions:

- Treat `libraries/platform/app-shell/src/mobile/mobileShellPolicy.ts` as the canonical policy for compact headers, navigation, safe areas, status lines, drawer/bottom-nav behavior, and floating action placement.
- Keep the `apps/app-shell-app/platform/app-shell/src/mobile/mobileShellPolicy.ts` mirror synchronized until the compatibility path is removed.
- Add reusable primitives for compact status notices, mobile app headers, app drawers/bottom tabs, safe-area spacing, and floating action collision avoidance.
- Establish the default phone behavior: one column, bounded alert/status height, no desktop side rail, full-width form controls inside narrow cards, and 44px minimum command targets where the audit expects command controls.
- Include reduced-motion and keyboard/focus states in the shared policy, not only CSS breakpoints.

Exit criteria:

- Public Frontend, Tech, Game, Chat, and Projects use shared mobile primitives for route chrome or have documented exceptions.
- The harness checks `documentElement.scrollWidth <= clientWidth`.
- Visible app-level command controls meet the chosen target-size threshold.
- Floating controls do not overlap interactive content at 390x844.

### Workstream D - Compact Degraded States (P0/P1)

Goal: turn backend/auth failures into useful mobile states.

Actions:

- Collapse diagnostic text behind disclosure on Chat and Projects.
- Stop repeated unauthenticated fetch loops after a known 401/403 state is rendered.
- Compress Tech's backend-unavailable banner into a bounded status notice or move it below the page heading.
- Give every degraded state one primary action and at most one secondary action in the first viewport.
- Suppress raw stack, route, and resource diagnostics from first paint unless the route is explicitly in developer/debug mode.

Exit criteria:

- Chat shows signed-out recovery without a workspace-context 404 dominating the first viewport.
- Projects exits loader/raw diagnostic output into retry/offline/unavailable state after a bounded timeout.
- Tech's first viewport shows the page purpose before backend diagnostics.
- Console errors do not repeat the same unauthenticated request after the route has settled into a signed-out/degraded state.

### Workstream E - App-Specific Mobile Remediation (P1)

Goal: fix the current visible mobile defects once routes are reliable.

| App | Fixes | Acceptance proof |
| --- | --- | --- |
| Public Frontend | Replace plain inline nav with a real mobile header/drawer, convert command links into 44px controls, fix route-status wrapping, investigate five 500 resources. | Pixel 7 screenshot has styled header, no tiny command links, no route-status concatenation, and no blocking resource 500s. |
| Chat | Compact sign-in-required card, hide workspace-context failure behind diagnostics, make header actions square enough for touch, disable shader/WebGL work on mobile/reduced motion. | Signed-out mobile route is clean, quiet, and actionable. |
| Projects | Replace raw loading/diagnostic output with polished loader and terminal retry/offline path. | Mobile smoke asserts the route is not still loading after settle. |
| Tech | Move or compress backend alert, fix floating chat overlap with Page Index card, gate repeated 401 calls. | No overlap rectangles in audit output; page title and primary content visible first. |
| Game | Replace desktop left rail with drawer/bottom tabs, make form controls full-width, contain preset select, disable unauth create actions near the action. | 390px viewport has no horizontal overflow, no control overflow, and 44px command controls. |

Exit criteria:

- All currently 200 routes have phone-shaped navigation and controls.
- No visible select/input/button overflows its card.
- No desktop rail consumes primary content width on phone.
- First viewport exposes the app's primary task or a compact degraded state.

### Workstream F - Expo Mobile Companion (P1)

Goal: align native companion behavior with the shell registry and make it type-safe.

Actions:

- Fix `apps/app-shell-app/mobile-app/src/app/src/lib/workspaceCards.ts` type failures by aligning with the current registry export surface.
- Add or map required mobile card fields: launch href, access granted, effective enabled state, runtime status, summary, and display metadata.
- Replace the hard-coded `mobileWorkspaces` subset with registry-driven cards when online.
- Keep signed-out, offline, denied, disabled, and registry-unavailable states explicit.
- Add Expo web or component screenshot coverage for the core mobile states.

Exit criteria:

- `bun run --cwd apps/app-shell-app/mobile-app/src/app check-types` passes.
- The companion can represent every shell-manifest app or intentionally hidden app with a documented reason.
- Native mobile cards do not claim launchability when access or runtime status says otherwise.

### Workstream G - Quality Gate And Reporting (P0/P2)

Goal: prevent this audit from becoming a one-time report.

Actions:

- Convert the temporary mobile audit into a maintained command that reads `subapps.json`.
- Run Pixel 7 and iPhone SE viewports in unauthenticated direct-port mode.
- Add an authenticated shell-composed mode for promoted apps once auth proof is available.
- Emit JSON plus screenshots with app id, URL, status, title, overflow metrics, touch-target failures, overlap failures, console failures, and screenshot path.
- Backlink future mobile audit reports to this strategy and to app-specific execution checklists.
- Keep generated indexes/reports refreshed through the canonical strategy/report lanes when this strategy becomes part of a larger release track.

Exit criteria:

- Mobile audit output is machine-readable and human-readable.
- CI or a release gate fails on new 500/reset/blank route failures.
- App-specific checklists have enough evidence to close their rows without reinterpreting this strategy.

## Delivery Sequence

| Phase | Scope | Why this order | Completion signal |
| --- | --- | --- | --- |
| 0 - Proof reset | Current-checkout runtime provenance, route list repair, durable audit command. | Prevents current-checkout claims from relying on stale containers or broken route enumeration. | Audit command runs and records provenance for all manifest apps. |
| 1 - First paint | CRM, Customer Success, Finance, Creative, Product, Legal mobile fallback/renderability. | Blank and raw 500 pages are the highest user harm. | Every direct route renders branded mobile state. |
| 2 - Shared policy | Mobile shell primitives, target-size/overflow/overlap assertions, degraded-state contract. | Shared policy stops each app from inventing a different mobile fix. | Representative apps use shared rules and pass route checks. |
| 3 - App cleanup | Public Frontend, Chat, Projects, Tech, Game visible mobile defects. | Polish is useful once routes reliably render. | All 200 routes pass phone UX assertions. |
| 4 - Native companion | Expo registry model, typecheck, state coverage. | Native should follow the stable registry contract rather than the broken audit baseline. | Expo typecheck and mobile state screenshots pass. |
| 5 - Release proof | Authenticated shell-composed browser pass plus app-specific checklist closure. | Final completion requires the real composed surface, not only direct ports. | Report, screenshots, JSON, and checklist rows agree. |

## Implementation Backlog

1. Create a current-checkout mobile proof runbook: start commands, port map, container/process capture, and evidence directory rules.
2. Fix `full-ga-mobile-smoke-list.mjs --json` import resolution so it lists manifest routes again.
3. Promote `.agents/reports/scripts-and-tools/mobile-all-apps-audit.cjs` into a tracked quality command or merge its checks into the existing full-GA smoke script.
4. Add P0 direct-route tests for CRM, Customer Success, Finance, Creative, Product, and Legal that fail on raw errors and blank bodies.
5. Implement a shared compact degraded-state primitive and use it in Chat, Projects, Tech, and the P0 fallback routes.
6. Wire mobile target-size, overflow, and overlap assertions into the audit output.
7. Convert Game's desktop rail to phone drawer/bottom tabs and fix contained controls.
8. Fix Public Frontend mobile header/actions and resolve its resource 500s.
9. Fix Expo companion registry typing and replace hard-coded workspace cards where possible.
10. Run a fresh Pixel 7 pass, then an iPhone SE pass, then authenticated shell-composed proof for promoted apps.

## Closeout Definition

This strategy is green only when:

- the current-checkout proof lane is documented and repeatable;
- all 11 shell-manifest web apps render usable mobile first paint at 390px;
- no route shows raw `Internal Server Error`, blank body, or browser connection-reset chrome;
- all visible command controls fit the viewport and meet the agreed target-size threshold;
- shared mobile shell policy is the default for app chrome, status notices, and floating actions;
- the Expo companion typecheck passes and uses registry-aligned card data;
- route screenshots, machine-readable audit output, and active checklist rows point to the same evidence.

Yellow is acceptable only for authenticated/public proof gaps that are explicitly named with a next command or dependency. Red remains any raw mobile route failure, stale-runtime proof claim, or route enumeration failure.
