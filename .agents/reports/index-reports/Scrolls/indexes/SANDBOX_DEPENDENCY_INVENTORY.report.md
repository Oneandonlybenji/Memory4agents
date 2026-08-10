# Creative Sandbox Dependency Inventory — Report

> Companion report for [`SANDBOX_DEPENDENCY_INVENTORY.md`](../../../../Scrolls/indexes/SANDBOX_DEPENDENCY_INVENTORY.md).

## Purpose / what it catalogs
A short, hand-maintained allowlist documenting the only files inside `apps/creative-app` that are permitted to import `@sandbox/*` directly: `SandboxCreativeRouteBridge.tsx`, `SandboxDesignPages.tsx`, `SandboxDesignSystemBridge.tsx`, `routes.tsx`, and `sandbox-design-tokens.css`. For each it explains why the dependency still exists, lists explicitly isolated legacy/internal surfaces (sales routes, template subtype routes, a set of hidden utility/design routes), and states the boundary rule that other Creative-native code must not import `@sandbox/*` — enforced by `src/app/sandbox-dependency-boundary.test.ts`.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated allowlist/boundary doc, paired with a real enforcement test (`sandbox-dependency-boundary.test.ts`) rather than a generator. The assigned refresh/check commands only maintain `.agents` link integrity — the actual enforcement of "no new sandbox dependency outside this allowlist" happens via the named test, not via `index:check:write`.

## Coverage & known gaps
Covers the same migration surface as the sibling `PASS_1_INVENTORY.md` but as a narrower, current-state allowlist rather than a full route-by-route decision log; the two files overlap (both track sandbox-bridged Creative routes) but are not identical in scope, so cross-check both when working the migration. This pass did not run `sandbox-dependency-boundary.test.ts` to confirm the allowlist here still matches the code — if a sandbox import was added or removed since this file was last edited without a corresponding test update, that would be a real gap this pass cannot rule out.

## How to use it
Reach for this before adding, removing, or auditing a `@sandbox/*` import inside `apps/creative-app` — it's the authoritative "is this import allowed" list. Read it in full (it's short); if extending the allowlist, update both this file and `sandbox-dependency-boundary.test.ts` together so the doc and the enforced boundary stay in sync.
