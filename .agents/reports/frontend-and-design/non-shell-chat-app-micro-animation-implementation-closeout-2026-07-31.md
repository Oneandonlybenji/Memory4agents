# Non-Shell Chat App Micro-Animation Closeout

Date: 2026-07-31

Checklist: `.agents/Scrolls/checklists/all-apps-micro-animation-implementation-checklist-2026-07-31.md`

Source audit: `.agents/reports/frontend-and-design/non-shell-chat-app-micro-animation-audit-2026-07-31.md`

## Scope

Implemented source-level microinteraction hooks and reduced-motion paths for the app surfaces reviewed outside the App Shell and Chat app. The pass kept global shell navigation and chat message surfaces out of scope and created separate deferred checklists for those lanes.

## Implemented Surfaces

- CRM: route orientation, detail/table focus states, write-action pending/complete/error cues, and stable existing sidebar motion.
- Projects: route orientation, board task insert/move/reorder/drop states, Scrolls approval decision feedback, report submit wait/success/error feedback, and reduced collaboration motion.
- Customer Success: route orientation, onboarding milestone, renewal risk, drill-in, and portal provisioning states.
- Finance: route orientation, runtime freshness, approvals, bank/accounting import, report export, and planning/forecast confirmation states.
- Creative: route orientation, canonical modal motion, active-only workflow connectors, builder selection/drop, upload, save, publish, and export confirmations.
- Product: route orientation, inventory movement, purchase order lifecycle, planning conversion, returns/RMA, and catalog/detail focus states.
- Legal: route orientation, preview/diff, signature queue, compliance completion, clause focus/validation, and auditable status text.
- Tech: route/data wait states, Docker diagnostic refresh/stale/unavailable states, action pending/complete/error states, and copy/export confirmations.
- Game: command feedback, reduced-motion gated scrolling, static playback/live frames, and no decorative canvas motion.
- Public Frontend: public route status confirmation only, separate from protected workspace motion and standalone site ownership.
- Mobile Companion: React Native `AccessibilityInfo` reduced-motion detection, press/launch feedback, and registry status fade fallback.
- Desktop Media Organizer: Electron/Vite CSS states for scan, duplicate reveal, rename preview/confirmation/error, operation history, and backup creation.
- Standalone Sites: ownership confirmed. The non-canonical Astro proof-of-concept was not expanded; canonical public runtime remains `sites/wa-aas/src/app`.

## Verification

Passed:

- `bun run --cwd apps/customer-success-app/src/app check-types`
- `bun run --cwd apps/finance-app/src/app check-types`
- `bun run --cwd apps/product-app/src/app check-types`
- `bun run --cwd apps/legal-app/src/app check-types`
- `bun run --cwd apps/front-end/src/app check-types`
- `bun run --cwd apps/creative-app/src/app check-types`
- `bun run --cwd apps/game-app/src/app check-types`
- `bun run --cwd apps/crm-app/src/app check-types`
- `bun run --cwd apps/desktop check-types`
- `node_modules/.bin/biome lint` on focused CRM, Projects, Customer Success, Finance, Creative, Product, Legal, Tech, Game, Mobile, and Desktop touched files. Some app stylesheets retain existing `noImportantStyles` warnings in reduced-motion or legacy style blocks.
- `node design_system/scripts/check-motion-system.mjs`
- `bun run quality:app-style-contracts`
- `git diff --check` on tracked touched files.

Blocked or incomplete:

- Projects app-wide `check-types` is blocked by existing unrelated dependency and test typing issues outside the touched motion files.
- Tech app `check-types` is blocked by unresolved `next` and `next/server` types in this checkout.
- Mobile companion `check-types` is blocked by existing `workspaceCards.ts` contract drift outside `App.tsx`.
- Canonical `sites/wa-aas/src/app check-types` is blocked by unresolved `lucide-react` types.
- Desktop focused typecheck passed; focused Biome lint is still noisy on existing label/control and Tailwind at-rule diagnostics.
- Browser default-motion and `prefers-reduced-motion: reduce` verification was not run across all apps in this pass.

## Follow-Up

- Run authenticated browser proof for each protected app route once the local app stack is available.
- Resolve app-local dependency/typecheck blockers before using Projects, Tech, Mobile, or canonical Sites typecheck as a promotion gate.
- Keep App Shell and Chat motion work in their separate checklists so global navigation and message-stream motion do not mix with app-owned surface work.
