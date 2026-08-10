# Creative Landing Page Builder — Gap Analysis vs Wix / Webflow / Framer

Date: 2026-06-15
App: `apps/creative-app` (Creative)
Builder: `apps/creative-app/src/app/features/landing-page-builder/`
Backend: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/creative/`
Public render: `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx`

## TL;DR

You already have a real, past-prototype landing-page builder — roughly at **Unbounce / Leadpages parity** for single landing pages. The ask "on par with Wix, Framer & Webflow" is a different and higher bar: those are **full website builders**, not landing-page tools. The distance is concentrated in ~8 capability pillars, two of which (a reusable class/style system and a CMS) are **editor-engine investments**, not "add more blocks." Expect this to be multi-quarter if the goal is literal parity.

If the real goal is **best-in-class landing pages** (Unbounce/Instapage tier) rather than a full website builder, you are much closer — mostly finishing the existing launch-readiness checklist plus interactions, AI copy, and A/B testing.

---

## What exists today

Location: `apps/creative-app/src/app/features/landing-page-builder/` — 42 builder components under `components/builder/`.

Solid and in source:

- **Editor core** — visual canvas, drag-drop (react-dnd), 28 element types (`components/builder/types.ts`), layers panel, properties panel, undo/redo, keyboard shortcuts, command palette, accessibility primitives (`FocusTrap.tsx`, `ScreenReaderAnnouncer.tsx`, `useRovingTabIndex.tsx`).
- **Element library (28 types)** — heading, text, button, image, container, spacer, divider, hero, features, form, cta, navbar, testimonial, pricing, faq, footer, stats, team, gallery, logocloud, legal, alertBar, popup, countdown, booking, checkout, collection, localeSwitcher.
- **Responsive** — 4 breakpoints (mobile/tablet/desktop/wide) with per-breakpoint style overrides (`ResponsiveStyles` in `types.ts`).
- **Design tokens** — colors, type scale, spacing, radii, shadows; token cloning, theme wizard (`DesignTokensPanel.tsx`, `templates.ts`).
- **Persistence** — backend `creative_landing_page_projects` table (no longer localStorage), autosave, dirty-state tracking, project inventory at `/creative/landing-pages`.
- **Publish / domains** — real Cloudflare-for-SaaS custom hostname provisioning, DNS/SSL status tracking, publish/unpublish state machine (`CreativeCloudflareForSaasService.kt`).
- **Client review** — preview tokens, role ceilings (viewer/commenter/editor/publisher), comments, approvals (`CreativeLandingPageReviewService.kt`).
- **Export** — HTML/React/JSON; SEO metadata modal (`ProjectSeoModal.tsx`); pixel/analytics mapping; asset library with upload validation.

Backing model: `CreativePayload` (pages, elements, customValues, assets, designTokens, growthFeatures, launchOperations) persisted via `CreativeLandingPageProjectRepository.kt`.

Known launch-readiness gaps (already tracked in `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`):

- Public-render parity not proven (responsive styles, asset record keys, navbar/gallery/legal prop shapes, custom values).
- Real Cloudflare/DNS staging proof outstanding.
- Form submission → CRM lead-capture proof outstanding in live browser/staging.
- Many tests are source-string smoke tests, not runtime/integration.

---

## The gap to Wix / Webflow / Framer

These are full website builders. The distance is concentrated in these pillars:

| Pillar | Wix/Webflow/Framer have | We have | Gap |
|---|---|---|---|
| **Layout/styling engine** | Full CSS box model, free/absolute positioning, visual flex+grid, **reusable class/style system** that cascades (Webflow classes, Framer styles) | Per-element inline styles + global tokens; section/block model | **Large — foundational** |
| **Interactions & animation** | Scroll-triggered, hover/state triggers, timelines, parallax, multi-step, Lottie/video | ~10 canned entrance animations (`AnimationConfig` in `types.ts`) | **Large** |
| **CMS / dynamic content** | Collections, schemas, dynamic binding, filter/sort, dynamic page templates (`/blog/[slug]`) | A `collection` element *type* but no CMS data model behind it | **Large** |
| **Reusable components/symbols** | Define-once, reuse, instance overrides, variants (Framer) | None — each element is standalone | **Large** |
| **Multi-page site structure** | Global header/footer, nav/menu manager, page settings, 404, redirects, sitemap | `pages[]` array; no site-level nav/global elements | Medium |
| **E-commerce** | Catalog, cart, payments, orders | `checkout`/`pricing`/`booking` *elements* only | Medium–Large |
| **SEO/perf automation** | Auto image opt (srcset/webp/lazy), sitemap.xml/robots, structured data, OG image gen, Core Web Vitals | SEO metadata modal only | Medium |
| **AI** | AI site/section/copy generation, AI images | None | Medium |

Secondary gaps:

- **Localization** — `localeSwitcher` element exists but no translation workflow / per-locale content.
- **A/B testing & personalization** — absent (competitors: Unbounce, Instapage, Landingi, HubSpot, Framer).
- **Real-time multiplayer editing** — `CreativeRealtime.kt` exists but partial; no canvas-level co-editing.
- **Forms depth** — multi-step, conditional logic, webhooks/Zapier integrations.
- **Custom-code embeds** — safe HTML / head-body injection (script tags currently throw React warnings per the 2026-05-28 research note).
- **Template volume** — ~23 templates vs hundreds with categories.
- **Spam protection** — none wired; note the repo has a `turnstile-spin` skill that could protect forms.

---

## Recommended sequencing

1. **Finish launch-readiness first** (already in the production checklist). No point chasing Webflow features while published pages don't faithfully match the editor. Items: public-render parity, Cloudflare staging proof, runtime tests replacing source-string tests, live form→CRM proof.
2. **Two foundational bets** that unlock design parity and gate everything else — these are editor-*engine* work, not features:
   - a **reusable class/style system** (the Webflow differentiator), and
   - a **CMS data model + dynamic binding + dynamic page templates** (the Webflow/Framer/Wix differentiator).
3. **Components/symbols + richer interactions** — high perceived quality; builds on the styling engine.
4. **E-commerce, AI generation, A/B testing, localization** — product-strategy dependent; pick based on the target client.

## Execution checklist

- `.agents/Scrolls/checklists/creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md` — multiphase execution checklist derived from this gap analysis. Use it as the planner-visible work surface for target-tier decision, launch-readiness proof, editor-engine foundations, growth features, and market-parity verification.

## Strategic decision needed

Define the target before committing to the roadmap, because it reorders everything:

- **Full website builder** (literal Wix/Webflow/Framer parity) → items 2–3 are mandatory engine rewrites; multi-quarter.
- **Best-in-class landing pages** (Unbounce/Instapage tier) → mostly finish the checklist + interactions + AI copy + A/B testing; much closer to reach.

## Target-tier decision - 2026-06-15

Decision: **best-in-class landing pages**.

Option A is the active target. The product should first finish a production-grade landing-page builder with reliable publish/custom-domain proof, public-render parity, lead capture, analytics, SEO, A/B testing, AI copy assistance, client review, and rollback/unpublish. Option B, full Wix/Webflow/Framer-style website-builder parity, is explicitly deferred until Phase 1 launch proof is attached and product reopens full-builder scope.

Required phases for the active target: Phases 1, 6, 7, and 9 from the multiphase checklist. Phases 2-5 and broad Phase 8 work remain roadmap/deferred work, not substitutes for launch-readiness proof.

Roadmap owner note: `.agents/Scrolls/roadmaps/creative-landing-page-builder-target-tier-2026-06-15.md`.

## References

- `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md` — current launch-readiness status (2026-06-11).
- `apps/creative-app/LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md` — existing P0–P6 roadmap.
- `.agents/agents/.agent.creative/landing-page-builder-client-launch-research.md` — competitor research (2026-05-28; some local risks since resolved).
- `apps/creative-app/src/app/features/landing-page-builder/components/builder/types.ts` — element/style/token model.
