# Launchpad Sites Section Checklist

Owner: App Shell (`apps/app-shell-app`).
Scope: Add a Sites section under the launchpad Tools section with the same compact card layout, covering template, internal, and client site entrypoints.
Status: Complete for focused source/test verification; broader app-shell typecheck remains blocked by unrelated existing errors.

- [x] Confirm repo instructions, app-shell ownership, and that no focused existing checklist covers this launchpad Sites section.
- [x] Add the launchpad Sites section data and rendering using the existing compact card layout pattern.
- [x] Mount the Sites section directly underneath Tools on the launchpad.
- [x] Add or update focused source tests for the new launchpad section.
- [x] Run focused verification and record results.

2026-08-03 follow-up — expand Sites cards from workflow shortcuts to every current `/sites` registry row.

- [x] Confirm the current `/sites` registry and exclude only non-site implementation folders.
- [x] Replace the three shortcut cards with all current site entries while keeping the compact launchpad layout.
- [x] Update focused source tests so the launchpad section stays aligned with the site registry.
- [x] Run focused verification and record results.

Verification:

2026-08-03 follow-up:

- `bun test apps/app-shell-app/src/app/components/LaunchpadSitesSection.test.ts` passed: 3 tests, 35 assertions.
- `bun test apps/app-shell-app/src/app/components/LaunchpadSitesSection.test.ts apps/app-shell-app/src/app/components/LaunchpadPage.styles.test.ts` passed: 12 tests, 144 assertions.
- `rg -n "[ \t]+$" apps/app-shell-app/src/app/components/LaunchpadSitesSection.tsx apps/app-shell-app/src/app/components/LaunchpadSitesSection.test.ts .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/launchpad-sites-section-checklist-2026-07-30.md` found no trailing whitespace.
- `bun run --cwd apps/app-shell-app/src/app check-types` was attempted, but the sandboxed run produced no diagnostics for several minutes and was stopped; treat broad app-shell typecheck proof as not completed in this pass.

- `bun test apps/app-shell-app/src/app/components/LaunchpadSitesSection.test.ts apps/app-shell-app/src/app/components/LaunchpadPage.styles.test.ts` passed: 15 tests, 161 assertions.
- `bun run --cwd apps/app-shell-app/src/app check-types` failed on existing broad app-shell issues including missing dependencies such as `lucide-react`, `next-intl`, `drizzle-orm`, and unrelated launchpad/onboarding type errors; the rerun no longer reports `LaunchpadSitesSection`, `LaunchpadToolsSection`, or `SubAppTransitionLink` title prop errors.
- Route sanity confirmed the three Sites card destinations map to existing route files: `/tools/front-end/templates`, `/tools/front-end/imports`, and `/team`.
- Trailing-whitespace scan over the touched files found no matches.
- Scoped dev-server start in the sandbox failed with `listen EPERM` on `0.0.0.0:3000`; the escalated retry found `3000` already in use. Existing `http://127.0.0.1:3000/launchpad` responds with an app-shell `307` login redirect, but this is not authenticated browser proof of the fresh source state.
