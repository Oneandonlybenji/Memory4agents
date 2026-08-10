# Wave 3 / agent-4 — ProfilePage.tsx inline validation & a11y

## Findings confirmed
- `aria-invalid`: 0 occurrences before edit. `role="alert"`: 0. `aria-describedby`: 0.
  Confirmed via `grep -c` on `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
  before any edit. File was 5,938 lines.
- Global status banner (`ProfilePage.tsx` ~3405) used `role="status"` + `aria-live="polite"`
  for ALL tones including "error" — errors were announced passively, not assertively.

## Changed files
- `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` — sole file edited.
- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/user-profile-page-benchmark-checklist.md`
  — appended a "Wave 3 (agent-4)" findings section with proposed row assessments + citations.
  No checkboxes flipped.

## Rows addressed (proposed, not flipped — see checklist file for full citations)
- **Row 47** (inline validation, explain dependency failures): implemented for New Password
  (min-length real-time error), server-side password-change failure (shared alert tied to both
  password fields via aria-describedby), TOTP code (format + server error), Danger Zone
  confirmation-keyword mismatch, and the "verify email before enabling MFA" toggle (now
  aria-disabled + aria-describedby-linked to its existing hint, blocked click now calls
  `notify(..., "info")`). Built by extending the existing `Field`/`attachFieldIdToFirstControl`
  helper to accept `error`/`hint`, mirroring `libraries/forms-react/src/FieldRenderer.tsx`'s
  id/aria-describedby/aria-invalid/role="alert" pattern (checked; that's the repo's only
  matching accessible-form reference — `@wa-aas/forms-react` itself is used only by
  `apps/crm-app` for schema-driven lead forms and doesn't fit ProfilePage's per-field
  useState/per-section-save architecture, so I replicated its ARIA wiring locally rather than
  adopting the renderer wholesale).
- **Row 46** (save confirmation / error copy): pre-existing via `notify()` (58 call sites);
  strengthened by changing the error-tone banner to `role="alert"`/`aria-live="assertive"`.
- **Row 49** (destructive-mutation confirmation): pre-existing typed DEACTIVATE/DELETE keyword
  gate; strengthened with the same inline mismatch-error wiring as row 47.

## Rows NOT addressed (precise, with why)
- Row 47 remainder: Account section identity fields (first/last name, phone, job title, bio,
  timezone, language), integration-credential fields, and billing/payment fields have **no
  validation logic at all** server- or client-side today — did not add decorative
  aria-invalid/aria-describedby with nothing behind them.
- Row 48 (per-section loading/empty/degraded states): not audited this pass. Pre-existing
  per-section state machines exist for integrations/calendar (cited in checklist) but sessions/
  invoices/contacts were not checked.
- Row 50 (remediation links): not addressed — feature work, not a11y wiring.
- Rows 6-44 (feature-shaped: avatar upload, sessions UI, org switching, billing separation, MFA
  ladder breadth, etc.): explicitly out of this pass's charter; not evaluated.
- Row 53 drift flagged (not fixed): checklist cites `apps/app-shell-next/src/app/profile/page.tsx`,
  which doesn't exist. Real route: `apps/app-shell-app/src/app/profile/page.tsx` →
  `ProfilePage.tsx`.

## Checks run (verbatim)
- `bun test components/backend/ProfilePage.appHub.test.ts components/backend/ProfilePage.layout.test.ts`
  (cwd `apps/app-shell-app/src/app`): `12 pass / 1 fail / 1 error` — the failure is
  `error: Cannot find module '@/app-shell/routes'`, a pre-existing test-harness module-alias
  resolution gap (bun test doesn't resolve the Next.js `@/` tsconfig path outside the Next build).
  Confirmed unrelated to this diff: `git diff apps/.../ProfilePage.tsx | grep "app-shell/routes"`
  → no matches; the diff never touches imports.
- `tsc --noEmit --incremental false` (cwd `apps/app-shell-app/src/app`, full project, ~456
  pre-existing errors across the tree, mostly missing-module errors in `sandbox/**`):
  `grep "backend/ProfilePage.tsx" <log>` → zero matches. No type errors attributable to this file.
- `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=.` scoped to
  `ProfilePage.tsx`: 11 warnings, all pre-existing unused-type-alias warnings unrelated to this
  change (started at 12; one was an unused var I introduced and then removed).
- `biome lint --only=a11y` (the 37-rule force-enabled group, matching `lint:apps:a11y`'s
  mechanism) scoped to just `ProfilePage.tsx`: **0 findings**, both structurally and per Biome's
  static tier. Per the `accessibility` skill: this is the static-tier floor, not proof of
  accessibility — it doesn't and can't check the state-wiring fixes made here (aria-invalid
  toggling, live-region assertiveness, describedby association), which were verified by direct
  source review instead.
- Full `lint:apps:a11y --app app-shell-app` also run (whole-app aggregate, 2950 files / 763
  errors) — not file-scoped, so not usable as a before/after signal for this file; included only
  as a repo-wide baseline data point.

## Deferred
- No browser/Playwright a11y probe was run (per the environment note: containers serve a
  different checkout than this working tree). Keyboard-order and focus-visible behavior for the
  new inline-error paragraphs were reasoned from source (they don't introduce new focusable
  elements, don't trap focus, and reuse existing button/input tab order) but not runtime-verified.
- The `passwordChangeError`/`totpError` clear-on-edit behavior was implemented (cleared on
  keystroke) but not covered by a new automated test — the two existing co-located test files
  (`ProfilePage.appHub.test.ts`, `ProfilePage.layout.test.ts`) test app-hub/layout logic, not this
  component's JSX; adding a render-level test would need a testing-library setup not currently
  present for this file.
- Row 48/50 and all feature-shaped rows (6-44) are unverified by this pass — a wave-4/future
  agent should treat them as untouched, not confirmed-incomplete.

## Lock
Claimed `shell-final/wave3-profilepage-a11y` at start, released at end.
