# Creative App Day One Launch Scope

Status date: 2026-06-05

Purpose: define the first production commitment for `apps/creative-app` so launch work stays focused on routes with backend ownership, session requirements, and disabled fallback policy.

## Day One GA Routes

The launch scope is the `creativeReadyRoutes` bucket in `src/app/route-registry.ts`.

- `/creative`
- `/creative/audiences`
- `/creative/creatives`
- `/creative/reporting`
- `/creative/data`
- `/creative/pixel-setup`
- `/creative/conversions`
- `/creative/assets`
- `/creative/media`
- `/creative/objects`
- `/creative/templates`
- `/creative/landing-pages/builder`
- `/creative/creatives/studio`
- `/creative/team`
- `/creative/audit-log`

## User Commitment

Day one users should be able to:

- Load the Creative dashboard from a paid, session-authenticated account.
- Browse and work with audiences, creatives, assets, media, objects, templates, reporting, conversion, pixel, team, and audit-log surfaces backed by the Creative runtime contract.
- Use Review Studio as the GA studio route.
- Use the landing page builder as the GA landing-page creation surface.
- Publish landing pages only after project, domain, Cloudflare hostname, and SSL states satisfy the production publish gate.

## Explicitly Outside Day One GA

These areas stay preview, hidden, lab-only, or direct-link-only until their runtime ownership, write semantics, acceptance tests, and staging proof are complete.

- Campaigns and campaign creation.
- Brand Themes, Decks, Lead Magnets, Swipe File, and Writers Room.
- Marketing Content and roadmap Creative prototype pages.
- Channel lab routes, including social, paid ads, affiliates, community, email, direct mail, and social account operations.
- Experimental studios except Review Studio.
- Sandbox template subtype routes such as ads, landers, content, products, social, and lists.
- Sales migration pages.
- API Access, design reference pages, diagnostics, and internal route catalog pages.

## Launch Rules

- Production navigation and command-palette results must expose ready routes only.
- Preview and lab routes may be exposed only in a labs release profile or equivalent internal runtime.
- Hidden and direct-link routes may appear in the internal route catalog only.
- Any route promoted into day one GA must be added to `creativeReadyRoutes`, route-readiness tests, this launch scope note, and the completion checklist evidence.
- Any visible GA route must avoid direct mock or fixture data imports.

## Required Proof Before Launch

- Creative route smoke tests pass for the GA route set and release filtering.
- GA route entry points pass the mock/fixture import guard.
- Focused Creative type-check and tests pass without relying on unrelated workspace failures.
- Authenticated browser walkthroughs pass for admin, paid non-admin, unpaid blocked user, and two-tenant isolation scenarios.
- Landing page public rendering and Cloudflare custom-host publish flow are proven in staging with real DNS.
