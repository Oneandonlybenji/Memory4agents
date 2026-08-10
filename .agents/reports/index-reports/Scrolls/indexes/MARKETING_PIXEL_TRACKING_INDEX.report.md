# Marketing Pixel Tracking Index — Report

> Companion report for [`MARKETING_PIXEL_TRACKING_INDEX.md`](../../../../Scrolls/indexes/MARKETING_PIXEL_TRACKING_INDEX.md).

## Purpose / what it catalogs
A reference/playbook for adding ad-network tracking pixels (Google/GTM, Meta, Microsoft/Bing UET, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, X/Twitter, Quora, Taboola, Outbrain, Criteo, Amazon Ads) to the site in a controlled way. It lists current repo support per platform (present vs missing), per-platform setup notes and required IDs/core events, a normalized event-taxonomy table mapping app events to each vendor's event names, consent/compliance requirements, a suggested pixel config shape, and a P0/P1/P2 implementation backlog with vendor validation tools and external doc links.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated planning/reference doc — not generated. It points at real repo touchpoints (`apps/app-shell-app/platform/workspace-ui/src/lib/pixelTracking.ts`, `PixelLoader.tsx`, `apps/tech-app/tech_components/PixelTrackingExample.tsx`) but the coverage table and backlog checkboxes are maintained by hand. The assigned refresh/check commands only maintain `.agents` link integrity, not this content.

## Coverage & known gaps
Covers 8 "present" platforms and names 5 explicitly "missing" (Microsoft/Bing UET, Quora, Taboola, Outbrain, Criteo) plus conditional Amazon Ads — this pass did not verify the "present" claims against the current state of `pixelTracking.ts`/`PixelLoader.tsx`, so treat the coverage table as the doc's own claim, not independently re-checked filesystem truth. The P0/P1/P2 backlog checkboxes are all unchecked in the file as read, consistent with this being a forward-looking plan rather than a completion log.

## How to use it
Reach for this before wiring a new ad pixel or auditing which vendors are already integrated. Read the Repo Touchpoints and coverage table first to see what exists; use the per-platform sections and the normalized event taxonomy table when implementing a specific vendor's events; check the backlog before assuming a "missing" platform still needs building, since it may have shipped since this doc was last touched.
