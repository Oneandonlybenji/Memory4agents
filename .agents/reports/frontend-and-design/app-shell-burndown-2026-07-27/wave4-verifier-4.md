# Wave 4 / Verifier 4

## Canvas verdicts
All wave-2 claims confirmed by direct source read of `WorkflowBuilderRuntimePage.tsx` (2363 lines,
dirty in working tree). `nodeTypes`/`edgeTypes` genuinely wired (`:1890-1891`), not registered-but-unused.
xyflow/elkjs/dnd/fitView/manual-v1-positions all pre-existing and re-confirmed. `@wa-aas/workflow-contract`
real (package.json name confirmed), used by CRM, not by this file; `apps/tech` confirmed absent.

## ProfilePage verdicts
aria-invalid/aria-describedby/role="alert" confirmed real and correctly associated for New Password
(:3857), TOTP code (:3977), Danger Zone keyword (:4244), via `Field`'s `attachFieldIdToFirstControl`
(merges, doesn't clobber). Banner role/aria-live now error-conditional (:3435-3439). MFA blocker
toggle aria-disabled + aria-describedby confirmed (:652, :3910, :3934).
Judgment: REJECTED flipping rows 46/47/49 — each row's own wording demands full-page coverage
("All mutable fields", "last-updated or provenance detail", "audited, reversible, or blocked by
org policy") that the 3-field pass does not deliver (confirmed by grep: zero hits for
audited/reversible/org policy language; zero provenance/last-updated UI; ~15+ untouched fields).

## Rows flipped
`canvas-stack-implementation-checklist.md`: Stack Decision xyflow (L14), elkjs (L15); Phase 2
install+stylesheet (L43), custom node components (L44), palette drag/drop (L46),
connect/disconnect/delete/duplicate/rename (L47), fit-view/zoom/minimap/hotkeys (L48); Phase 3
preserve manual positions (L55). 8 rows, all with line-cited evidence appended in a dated
"Wave 4 verifier-4" section.
`user-profile-page-benchmark-checklist.md`: 0 rows flipped (appended dated verdict section only).

## Rows rejected + why
- Canvas: Phase 2 custom edge components (missing "error/fallback branch" — data model has no 4th
  edge kind); Phase 3 ELK "initial load...branch reflow" (only the manual auto-layout button
  exists); Stack Decision zustand (not adopted) and UI-primitives compound row (react-hook-form/
  TanStack Query absent from this file).
- ProfilePage: rows 46, 47, 49 — partial fixes real but rows demand full-page/full-clause coverage
  not delivered. Row 53 left open (path drift + unaudited section-model claim).

## New findings confirmed
`@wa-aas/workflow-contract` (`apps/app-shell-app/contracts/workflow/package.json`) is real, has
`src/{index,catalog,validate}.ts`, consumed by `apps/crm-app/.../automationWorkflowGraph.ts`, NOT
by `WorkflowBuilderRuntimePage.tsx`. `apps/tech` does not exist. Mirrored ProfilePage.tsx under
`design_system/base/mirrored-components/**` untouched, correctly excluded as evidence.
