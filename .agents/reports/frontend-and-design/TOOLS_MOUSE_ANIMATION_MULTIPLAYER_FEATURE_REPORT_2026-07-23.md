# Tools Mouse Animation And Multiplayer Feature Report

Date: 2026-07-23

Owner surface: App Shell Tools/Sandbox (`apps/app-shell-app`)

Execution checklist: `.agents/Scrolls/checklists/tools-mouse-animation-multiplayer-report-2026-07-23.md`

## Executive Recommendation

Add this in three lanes:

1. **Immediate mouse polish:** pointer-aware hover/press/focus, drag affordances, click confirmation, spotlight rows, and canvas pan/zoom helpers using existing design-system motion primitives and installed `motion`.
2. **Near-term collaborative Tools:** live presence, remote cursors, shared comments, activity feed, and "who is editing this" status using the repo's existing Ably footprint and Projects collaboration contracts as the first backend pattern.
3. **Larger multiplayer engines:** CRDT document/canvas sync with Yjs or Automerge, or hosted collaboration with Liveblocks. Cloudflare Durable Objects are the best self-hosted edge coordination option if WA-AAS wants room-owned realtime state without adopting a collaboration SaaS.

Do not add decorative cursor trails globally. They are high-risk in dense business tools. Keep mouse motion local to canvases, cards, rows, toolbars, drag targets, and success/error states.

## Repo Fit

Local evidence:

- App Shell owns the merged Tools/Sandbox workspace at `apps/app-shell-app/src/sandbox/src`, mounted through `/sandbox`.
- The canonical rendered Tools catalog is `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`.
- The workbench model already has stages: `working`, `making`, and `next` in `apps/app-shell-app/src/app/components/tools/toolWorkbenchModel.ts`.
- Shared motion primitives already exist in `apps/app-shell-app/shell_components/motion.tsx`: `DesignSystemMotionProvider`, `MotionBox`, `FadeIn`, `SlideIn`, `ScaleIn`, `Stagger`, `RevealOnScroll`, and `PressableMotion`.
- Motion tokens and CSS primitives already exist in `design_system/tokens/CSS/primitives/motion.css` and `design_system/tokens/CSS/global/motion-primitives.css`.
- Repo policy caps motion: microinteractions at 240ms, UI transitions at 360ms, scroll choreography at 700ms, with reduced-motion equivalents required.
- `motion`, `gsap`, `@formkit/auto-animate`, and `ably` are already present in parts of the app/platform package surface. `@liveblocks`, `yjs`, `automerge`, `socket.io`, Rive, and Lottie are not current repo-wide standard dependencies from the focused package scan.

## Mouse Animation Features To Add

| Feature | Where it fits | Implementation | Priority | Notes |
| --- | --- | --- | --- | --- |
| Pointer-aware press feedback | All Tools cards, workbench rows, icon buttons, segmented controls | `PressableMotion`, CSS `transform`, `opacity`, token durations | P0 | Confirms click/tap without moving targets away from the pointer. |
| Hover spotlight rows | Tools catalog, Workbench, Data Room, Analytics, CRM matrix tools | CSS custom props from `pointermove`, background radial highlight | P0 | Use only inside row/card bounds and disable for reduced motion. |
| Click ripple or pulse confirmation | Save, run, copy, export, duplicate, connect actions | CSS/WAAPI one-shot animation | P0 | Pair with text/icon state; motion cannot be the only success cue. |
| Drag handles and drop targets | Workflow Builder, Agent Builder, Creative Builder, Data Room, Media Organizer | `motion/react` drag controls or existing canvas library events | P0 | Show grab cursor, active handle, drop zone, and reorder settle. |
| Layout reflow animation | Workbench stage changes, selected tool lists, route/category filtering | Existing `motion` layout animations or `@formkit/auto-animate` adapter | P1 | Good for moving a tool between `working`, `making`, and `next`. |
| Cursor-follow tooltips | Dense icon-only toolbars | CSS transform tied to pointer, or existing tooltip with subtle follow offset | P1 | Keep tooltip stable enough to read; no chase behavior. |
| Pointer heat/inspect mode | Analytics, UX audit, WCAG audit, Responsive QA Lab | Pointer event sampling in local state plus canvas overlay | P1 | Useful as a tool feature, not a global site effect. |
| Canvas pan/zoom affordance | Workflow, world builder, mind map, whiteboard, video editor | Canvas library controls, cursor state, viewport mini-map | P1 | Motion should explain viewport changes and selection, not decorate. |
| Magnetic snap guides | Builders, layout editors, email/landing-page tools | Canvas geometry plus guide-line opacity/scale | P1 | Adds professional builder feel; use deterministic snapping rules. |
| Pointer trail only in demos | Game, creative playgrounds, animation gallery | Canvas or CSS particles with static fallback | P2 | Keep out of CRM, finance, legal, and project task surfaces. |

Implementation rule: default to CSS primitives or `@wa-aas/ui-kit` motion wrappers. Use app-local `motion/react` only for gestures, layout reflow, drag, and complex state choreography. Use GSAP only for scroll-tied or sequenced scenes that cannot be expressed with the shared primitives.

## Multiplayer Features To Add

| Feature | Tools to target first | Backend/runtime fit | Priority | Notes |
| --- | --- | --- | --- | --- |
| Live presence chips | Tools workbench, Projects, CRM pipeline, Creative Builder, Workflow Builder | Ably channels or App Shell realtime package | P0 | Shows who is in a tool, idle/active, and current section. |
| Remote cursors | Workflow Builder, Data Room, Creative Builder, Whiteboard/Mind Map, Responsive QA Lab | Ably presence payloads or Liveblocks cursors | P0 | Throttle pointer updates and hide in reduced-motion or focus-heavy modes. |
| Shared comments and annotations | Video editor, media organizer, data room, landing/email builders | Projects collaboration pattern, Liveblocks comments, or app-owned comments tables | P0 | Higher value than simultaneous editing because it supports review workflows. |
| Follow mode | Operators watching another user's cursor/viewport in builders | Presence state plus viewport events | P1 | Add explicit consent/visible state; never silently follow. |
| Shared selection and locking | Workflow nodes, media assets, docs, tasks | App-owned locks with optimistic updates | P1 | Prevents destructive concurrent edits without requiring full CRDT sync. |
| Collaborative whiteboard/mind map | Project Management, Creative planning, Workflow design | Existing Projects collaboration contract, Yjs, or Liveblocks storage | P1 | Start with room state, comments, presence, and version snapshots. |
| Multiplayer workflow editing | Workflow Builder, Agent Builder | CRDT graph document or server-authoritative operation log | P1 | Needs conflict rules for node edits, edge edits, validation, and runs. |
| Shared playback/review room | Video editor, screen recording, media organizer | Ably or WebSocket room plus persisted comments | P1 | Sync playhead, pause, timestamp comments, approval state. |
| Multiplayer QA sessions | Responsive QA Lab, WCAG Audit, Prototype Library | Presence plus shared findings list | P1 | Lets one person drive viewport/device while others annotate issues. |
| Agent as collaborator | Workflow Builder, Data Room, Docs, Analytics | Liveblocks agent hooks or repo-owned event stream | P2 | Make AI activity visible as a participant with audit logs. |
| Offline-first collaborative docs | Docs, notes, task plans, playbooks | Automerge or Yjs with persisted update log | P2 | Useful when local-first behavior matters more than central realtime control. |
| Self-hosted multiplayer rooms | Games, whiteboards, builders, rooms with strict tenancy | Cloudflare Durable Objects or service-owned WebSocket runtime | P2 | Best when WA-AAS needs room authority, hibernation, and no SaaS dependency. |

## Stack Choices

| Stack | Use for | Fit | Caveat |
| --- | --- | --- | --- |
| CSS motion primitives | Fade, slide, scale, pulse, click feedback | Best default | Keep within token timings and reduced-motion policy. |
| `motion/react` | React gestures, layout animation, drag, shared element transitions | Already installed on key apps | Use through shared wrappers where possible. |
| GSAP/ScrollTrigger | Complex scroll scenes, sequenced demos, motion galleries | Already installed in several app packages | Avoid in task-heavy SaaS pages unless sequence is truly needed. |
| Web Animations API | One-shot pointer/click feedback without React state churn | Native browser API | Keep cancel/cleanup explicit. |
| Rive | Interactive state-machine illustrations | Good for onboarding, empty states, game/tool demos | New dependency and asset pipeline needed. |
| Lottie | Designer-exported lightweight loops | Good for wait/delight assets with poster fallback | New dependency and governance needed; do not use for core status alone. |
| Ably | Presence, channels, chat/realtime notifications | Already in repo packages and backend concepts | Need clear channel naming, auth tokens, and tenant scope. |
| Liveblocks | Hosted comments, presence, cursors, collaborative storage | Fastest productized multiplayer UX | Adds SaaS dependency and permission mapping work. |
| Yjs | CRDT shared text, graph, and awareness | Strong open-source fit for editors/builders | Requires storage/update persistence design. |
| Automerge | Local-first/offline-first multiplayer documents | Strong for offline merge and versioned data | Heavier product model shift than presence/commenting. |
| Socket.IO | Low-latency event rooms on Node | Familiar for custom realtime servers | Less aligned if the runtime stays Kotlin/Micronaut plus Ably. |
| Cloudflare Durable Objects | Self-hosted room coordination at edge | Strong for server-authoritative multiplayer rooms | Requires Workers architecture, tenant routing, and state model decisions. |

## Recommended Rollout

### Phase 1: Mouse Polish Foundation

- Add shared pointer interaction recipes to Tools cards, workbench rows, icon buttons, and command buttons.
- Use `PressableMotion` and CSS `[data-motion]` primitives for press, reveal, and confirmation.
- Add a reduced-motion QA checklist for every motion recipe.
- Add one canonical "interactive tool card" pattern to avoid every tool inventing its own hover motion.

Acceptance proof:

- `node design_system/scripts/check-motion-system.mjs`
- Tool page/unit tests for selection and stage changes.
- Browser inspection for default motion and `prefers-reduced-motion: reduce`.

### Phase 2: Realtime Presence And Comments

- Start with Ably-backed presence because the repo already has Ably dependencies and chat/project realtime concepts.
- Add tenant-scoped channel naming: `workspace:{workspaceId}:tool:{toolId}:room:{roomId}`.
- Add UI primitives for participant chips, remote cursors, "editing section" labels, and connection state.
- Add shared comments/annotations to video editor, data room, workflow builder, and media organizer before full co-editing.

Acceptance proof:

- Auth token route validates organization/workspace membership.
- Presence expires cleanly on disconnect.
- Comments persist through refresh and appear in audit/activity history.
- Standard users cannot see privileged tool rooms.

### Phase 3: Collaborative Editing

- Use Yjs for shared editors/canvases when open-source control matters.
- Use Liveblocks when speed of productized comments, cursors, and storage matters more than owning the realtime backend.
- Use Durable Objects when room authority, edge coordination, and self-hosting are required.
- Keep server-authoritative operation logs for destructive operations like workflow run changes, database writes, billing changes, and permissions.

Acceptance proof:

- Concurrent edit tests for node create/update/delete, comments, undo/redo, and reconnect.
- Version restore and audit log proof.
- Explicit conflict behavior for privileged operations.

## Best First Targets

1. **Tools Workbench:** animate stage assignment, selection, export, and filters. Add local presence chips for selected tools.
2. **Workflow Builder / Agent Builder:** add drag/drop polish, remote cursors, shared selection, comments, and later CRDT graph sync.
3. **Creative Builder / Video Editor:** add timestamp comments, shared playback, remote cursors, review approvals, and Rive/Lottie only for media-specific delight.
4. **Data Room / Media Organizer:** add hover spotlight, compare/select motion, file review comments, and collaborator activity.
5. **Responsive QA Lab / WCAG Audit:** add inspector pointer overlay and multiplayer review sessions where one user drives and others annotate.

## Guardrails

- No global decorative cursor trails in operator SaaS surfaces.
- No motion-only status, selection, navigation, or progress cue.
- No large-field parallax, surprise zoom, or scroll hijacking in task pages.
- No realtime channel without tenant/workspace authorization and expiry.
- No multiplayer write path without audit logs and conflict behavior.
- No CRDT adoption for billing, permissions, auth, or destructive backend actions.

## Sources

- Motion for React documentation: https://motion.dev/docs/react
- Motion layout animation documentation: https://motion.dev/docs/react-layout-animations
- GSAP ScrollTrigger documentation: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- MDN Pointer Events: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- MDN Web Animations API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- Rive React runtime documentation: https://rive.app/docs/runtimes/react/react
- Rive state machine documentation: https://rive.app/docs/runtimes/state-machines
- Lottie Web repository: https://github.com/airbnb/lottie-web
- Ably presence documentation: https://ably.com/docs/presence-occupancy/presence
- Ably channel concepts: https://ably.com/docs/channels
- Liveblocks documentation: https://liveblocks.io/docs
- Liveblocks multiplayer overview: https://liveblocks.io/multiplayer
- Yjs documentation: https://docs.yjs.dev/
- Yjs homepage: https://yjs.dev/
- Automerge homepage: https://automerge.org/
- Socket.IO documentation: https://socket.io/docs/v4/
- Socket.IO connection state recovery: https://socket.io/docs/v4/connection-state-recovery
- Cloudflare Durable Objects overview: https://developers.cloudflare.com/durable-objects/
- Cloudflare Durable Objects WebSockets: https://developers.cloudflare.com/durable-objects/best-practices/websockets/
