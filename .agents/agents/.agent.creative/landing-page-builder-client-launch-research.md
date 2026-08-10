# Landing Page Builder Client Launch Research

Date: 2026-05-28
Route reviewed: `http://localhost:3010/creative/landing-pages/builder`
App owner: `creative-app` (`apps/creative-app`)

## Purpose

This note captures the local builder review and competitor research needed to make the Creative landing page builder user-friendly enough to launch to clients.

## Local Builder Snapshot

The route is implemented as a Creative-native client page at:

- `apps/creative-app/src/app/features/landing-page-builder/page.tsx`
- `apps/creative-app/src/app/features/landing-page-builder/components/builder`

Current strengths:

- Visual canvas with component panel and properties panel.
- Desktop, wide, tablet, and mobile viewport controls.
- Template modal with 23 page templates.
- Local project save/load flow.
- Asset library helpers for upload, URL assets, search, rename, delete, and usage counting.
- Preview overlay, command palette, quick add, undo/redo, layers, design tokens, reusable values, and keyboard shortcuts.
- Basic mobile layout with drawers for components and properties.

Observed local runtime behavior:

- `curl -I http://localhost:3010/creative/landing-pages/builder` returned `200 OK` through the app-shell rewrite to Creative.
- Browser review showed repeated `401 Unauthorized` responses for backend shell/Creative endpoints:
  - `/backend/session/check`
  - `/backend/profile`
  - `/backend/creative`
  - `/backend/creative/status`
  - `/backend/user-preferences`
- The desktop route initially sat on the Creative workspace loading/sync screen before the builder became visible.
- Mobile rendered the template selection experience, but template card labels truncate aggressively and status badges overlap card artwork.
- Console warning observed: React encountered a `script` tag while rendering a component. Scripts inside React components do not execute on the client.

## Local Implementation Risks

### Persistence

Projects and assets are local-browser only:

- `components/builder/projectManager/projectStorage.ts` uses `localStorage` keys `builder-projects` and `builder-current-project`.
- `components/builder/projectManager/assetStorage.ts` uses `localStorage` key `builder-assets`.

Client launch implication: client work can disappear across browsers, devices, clearing storage, or workspace handoff. There is no account, workspace, audit, backup, or collaboration boundary.

### Publishing

`PublishDropdown.tsx` is prototype state:

- Starts with hardcoded `mysite.com`.
- Adds/removes domains only in component state.
- Marks publish as active locally.
- Uses fake DNS guidance: `192.0.2.1`.
- Uses `alert('Published successfully!')`.

Client launch implication: this is not a real publish pipeline. It can mislead users into thinking a page is live.

### Export

`EnhancedExportModal.tsx` exports only basic element types:

- `heading`
- `text`
- `button`
- `image`
- `container`
- `spacer`
- `divider`
- fallback comments for other sections

Client launch implication: exported HTML/React does not faithfully represent full landing pages with hero, pricing, FAQ, testimonials, responsive styles, design tokens, forms, scripts, SEO metadata, or tracking.

### Responsive Editing

The builder supports responsive style helpers, but these changes need launch-level verification for:

- undo/redo history
- dirty-state tracking
- save/load fidelity
- published output fidelity
- breakpoint-specific preview parity

### Client Review

There is no durable client share/review workflow yet:

- no versioned share URL
- no commenting
- no approvals
- no publish roles
- no rollback
- no client-safe audit trail

## Competitor Research

### Unbounce

Relevant client expectations:

- Drag-and-drop landing page builder.
- 100+ templates.
- Page duplication.
- Custom scripts and script manager.
- Custom mobile pages.
- Direct custom-domain publishing.
- A/B testing.
- AI optimization and AI copywriting.
- Popups and sticky bars.
- Integrations.
- Performance and security positioning.

Source: https://unbounce.com/product/features/

### Instapage

Relevant client expectations:

- AI-powered landing page creation.
- 500+ layouts.
- Reusable Instablocks.
- Visual on-page collaboration for teammates and clients.
- Custom code editing.
- Forms.
- Experimentation.
- Personalization.
- Integrations.
- Account management.
- Performance and security.

Source: https://instapage.com/en/features

### Leadpages

Relevant client expectations:

- AI page generation from a brief.
- Drag-and-drop page builder.
- A/B testing.
- Checkouts with Stripe.
- Popups.
- Alert bars and countdown-style campaign elements.
- Conversion scoring while building.
- Lead enrichment and lead routing.
- Multi-page site support with domains.

Source: https://leadpages.com/product/feature-index

### HubSpot

Relevant client expectations:

- Build pages without design/IT help.
- Forms connected directly to CRM.
- Dynamic/progressive forms.
- Conversion analytics and SEO suggestions.
- Page variation testing with automatic winner selection.
- Personalization based on CRM/contact context.

Source: https://www.hubspot.com/products/marketing/landing-pages

### Framer

Relevant client expectations:

- Figma-like visual canvas.
- AI-assisted starting flow.
- Built-in SEO tools.
- Built-in analytics.
- CMS support.
- Localization.
- Collaboration.
- Instant publishing.
- Automatic performance, SEO, accessibility, and image optimization claims.

Sources:

- https://www.framer.com/solutions/landing-page-builder
- https://www.framer.com/features/analytics/
- https://www.framer.com/features/localization/

### Landingi

Relevant client expectations:

- Drag-and-drop builder.
- 400+ templates.
- A/B testing and A/B/x variants.
- Traffic distribution controls.
- Real-time analytics by variant.
- Event tracking for clicks, scroll depth, forms, devices, countries, UTM parameters, and page variants.
- AI landing page generation and AI optimization insights.
- Integrations including GA4, Meta Pixel, and Zapier.
- One-click winner publishing.

Sources:

- https://landingi.com/product/ab-testing/
- https://landingi.com/product/eventtracker/
- https://landingi.com/

## User-Friendly Client Launch Bar

To be client-ready, the builder should support a non-technical client doing the following without support:

1. Start from an industry/use-case template.
2. Apply brand basics.
3. Edit copy, images, sections, and CTA.
4. Preview desktop and mobile accurately.
5. Connect a form destination.
6. Set SEO/social metadata.
7. Add tracking pixels safely.
8. Share a preview for review.
9. Publish to a verified URL.
10. See whether the page is live, collecting leads, and converting.
11. Roll back if something goes wrong.

## Recommended Priority

1. Stabilize access, auth fallback, and route loading.
2. Replace local project/asset storage with workspace-backed persistence.
3. Replace mock publish with real draft, preview, publish, domain, SSL, and rollback flow.
4. Add form destination, SEO/social settings, and tracking setup before advanced builder features.
5. Add conversion analytics and A/B testing after publish basics are reliable.

