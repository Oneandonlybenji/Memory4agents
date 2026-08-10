# Frontend Strict Mode Plan

Date: 2026-06-11

## Goal

Move frontend TypeScript from the current permissive baseline in
`launch/tsconfig.frontend.base.json` (`strict: false`, `noImplicitAny: false`)
to `strict: true` without blocking unrelated product work.

## Migration Path

1. Add a strict shadow config per app that extends the frontend base and flips
   `strict`, `noImplicitAny`, `strictNullChecks`, and `noUncheckedIndexedAccess`
   on for a narrow include set.
2. Wire each app shadow config to a `check-types:strict` script and run it in
   advisory mode first through the changed-test planner.
3. Fix errors package by package, starting with shared libraries and shell-owned
   app surfaces that downstream apps import.
4. Promote each clean app to enforced CI by adding its strict task to
   `launch/turbo.json` and then removing its permissive override.
5. Flip `launch/tsconfig.frontend.base.json` to `strict: true` only after all
   app-local strict tasks are green in CI.

## Acceptance

- New frontend packages must not add `strict: false`.
- Existing packages can keep temporary strict shadow configs only while they have
  tracked owners and no new errors above their baseline.
- The final base-config flip must be accompanied by a full `bun run check-types`
  pass in CI.
