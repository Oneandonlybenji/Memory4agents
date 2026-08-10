# Front-End UI Index — Report

> Companion report for [`FRONTEND_UI_INDEX.md`](../../../frontend-and-design/FRONTEND_UI_INDEX.md).

## Purpose / what it catalogs
A large (~255-line) index of the shared front-end UI surface: the four layered component packages
(`@wa-aas/design-system-base`, `@wa-aas/ui` — 57 primitives, `@wa-aas/workspace-ui`,
`@wa-aas/public-ui`), the landing-page builder's block model and templates, every `content/<family>`
template package (landers, site-templates, email-templates, posts, and 14 others), and a grounded
gap analysis of the 5 customer-success microsites vs. what's actually wired into the builder import
bridge. Ends with a prioritized "compilation plan" — one item of which (§5.1, registering 3 unwired
microsites) is marked done-in-this-pass with verified test/registry counts.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, numbers-grounded report (explicitly states it cites real paths/barrels/type
  unions and labels approximations) — not a scripted generator; the batch commands are the repo's
  generic index-integrity/link-check gate, not a content regenerator for this file's specific claims.

## Coverage & known gaps
Strong self-declared grounding (barrel counts, type-union counts, file paths) and an explicit
non-goal statement ("not a contract"). Dated 2026-06-10 — over a month old relative to the
2026-07-11 "current date" in this environment, so any package/template additions since then
(e.g. new `@wa-aas/ui` primitives, new template families) would not be reflected; the doc itself
doesn't flag this staleness. §5.1's "done" claim is dated and self-contained (specific test-pass
counts), so it reads as trustworthy for that slice; §5.2–5.4 remain a forward plan, not yet executed.

## How to use it
Reach for this before adding a new shared component (check §1 first — is it already in `@wa-aas/ui`
or `workspace-ui`?), before touching the landing-page builder (§2's block model / builder UI file
map), or when deciding whether to promote a customer-success microsite or workspace-ui pattern into
the shared kit (§4/§5.4's explicit "don't bulk-move" guidance). It's long — use §0's TL;DR to route
to the right numbered section rather than reading start-to-finish.
