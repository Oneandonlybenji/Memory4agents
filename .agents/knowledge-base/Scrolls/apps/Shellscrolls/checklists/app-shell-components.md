# App Shell Component Checklist

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Reconciliation notice (2026-08-03, P1-01)

This file was an orphaned hand-copy: every `apps/app-shell-next/**` link below 404s
because the app directory was renamed to `apps/app-shell-app` (confirmed: `ls apps/`
has no `app-shell-next`, only `app-shell-app`). The live generator
(`design_system/scripts/generate-app-component-checklists.mjs`, id `app-shell-app`)
now writes the canonical inventory to
`design_system/checklists/app-components/app-shell-app-components.md` — **276** files
listed there as of last regeneration, but a fresh in-memory run of
`buildAppInventories()` today counts **285** files / **9** roots, so even that
canonical file is itself 9 files stale (add wave since last regen; not this lane's
call to bulk-regenerate mid-swarm — see Residual risk). Do not hand-edit either
generated file; re-run the generator script (not in write mode during an active
swarm — it `rmSync`s and rewrites all 13 apps' checklists at once) to refresh.

The stale `Source Roots` / `Component Inventory` sections previously listed here
(167 dead-linked rows) are retired, not completed, and have been replaced below
with `- [RETIRED]` markers pointing at the canonical generated file — see the
Coverage Tasks evidence for why the rows weren't just re-copied.

## Summary

- App: App Shell (canonical id `app-shell-app`)
- Component files: 285 (live count 2026-08-03; canonical generated file on disk still says 276 — see notice above)
- UI primitive files: 0
- Source roots: 9 (canonical: `design_system/checklists/app-components/app-shell-app-components.md`)

## Notes

- The public shared UI package also has enforced coverage in `apps/app-shell-app/platform/ui/COMPONENT_COVERAGE.md` (`libraries/platform/ui` is a symlink to the same tree — one file, two paths).
- The app-shell component-library screen now exposes a live checklist in `apps/app-shell-app/shell_components/FullLibrary.tsx`.

## Coverage Tasks

- [x] Confirm each checked source file still belongs in this app-owned component surface. — verified 2026-08-03: 0/167 rows below resolve (`apps/app-shell-next` does not exist; `ls apps/` shows only `apps/app-shell-app`). Resolution: defer to the canonical generated inventory at `design_system/checklists/app-components/app-shell-app-components.md` (276 files on disk / 285 live, 9 source roots) rather than re-copying a list here that will drift again on the next component add. The 167-row inventory below has been replaced with a `[RETIRED]` marker + pointer to the canonical file, per evidence-gated-flip rules (retiring is not completing, so the marker records what happened rather than silently deleting the section).
- [ ] Mark components that should migrate to `@wa-aas/ui` or another shared package. — partial finding 2026-08-03: `apps/app-shell-app/shell_components/**` already **is** the canonical source backing `@wa-aas/ui` / `@wa-aas/ui-kit` (per `APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md`'s own header note), so no migration is owed from that root. The generated cross-app duplicate report (`design_system/APP_COMPONENT_DUPLICATES.md`) currently shows **zero** "shared"-classified groups originating from app-shell's other roots (`src/app/components/**`, `platform/app-shell/src/components/**`, `platform/workspace-ui/src/sandbox_components/**`) — nothing there reads as a promotion candidate today. It does show 4 same-app exact-duplicate `.ts`/`.tsx` file pairs (byte-identical, confirmed via `diff`) in `apps/app-shell-app/src/sandbox/src/sandbox_components/{GlobalSearch,IdleTracker,MobileNav,ResponsiveDataTable}.{ts,tsx}` — dead-code cleanup, not a shared-package migration; left open as residual risk (see report) since determining which extension the bundler resolves needs deeper build-config verification I didn't want to guess at mid-swarm.
- [ ] Add or link Storybook/API/a11y coverage for reusable components. — blocked on the same prerequisite `COMPONENT_STATE_COVERAGE_CHECKLIST.md` Tier 2 already documents (no Storybook/Chromatic runner exists in `@wa-aas/ui`'s `package.json`; confirmed 2026-08-03, still only `check-types`/`test` scripts). Not re-derived here; see that file's row for the real blocker.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI. — not verifiable this pass: same Tier 2 rendering-runner gap (no way to snapshot forced-colors/reduced-motion states without a runner), and the live containers serve the stale 2026-08-02 build per the swarm brief, so a runtime check today wouldn't prove anything about today's source. Left open.

## Source Roots (RETIRED — see reconciliation notice)

- [RETIRED] Stale generator output; all links below point at a renamed directory (`apps/app-shell-next` → `apps/app-shell-app`). Canonical roots now live in `design_system/checklists/app-components/app-shell-app-components.md`.

## Component Inventory (RETIRED — see reconciliation notice)

- [RETIRED] Full per-file inventory dropped from this copy to stop the drift loop: the file list is `find`-derived and re-diverges from the canonical generated file on every component add/rename. Consult `design_system/checklists/app-components/app-shell-app-components.md` (regenerate via `node design_system/scripts/generate-app-component-checklists.mjs` from repo root) for the live 285-file / 9-root list, or `design_system/APP_COMPONENT_DUPLICATES.md` for the cross-app duplicate/migration-candidate view.
