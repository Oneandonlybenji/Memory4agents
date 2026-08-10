# Events Index 2 — Analytics / tracking events

_Generated 2026-06-26. Part 2 of 3. See also: [Platform](./EVENTS_INDEX_1_PLATFORM.md), [Calendar](./EVENTS_INDEX_3_CALENDAR.md)._

Marketing & product pixel/analytics events.

| App | File(s) | Providers / destination | Tracked events |
|-----|---------|------------------------|----------------|
| app-shell-app | `apps/app-shell-app/platform/app-shell/src/tracking/` (`events.ts`, `runtime.ts`, `providers/{google,meta,posthog,social}.ts`) | GA4, Meta Pixel, PostHog, TikTok, Reddit, Snapchat, Pinterest, LinkedIn, Twitter/X | `EVENT_MAPPINGS`: `session_start`, `page_view`, `sign_up`, `login`, `purchase`, `begin_checkout`, `generate_lead`, `view_content`, onboarding/notification/integration events → mapped to each provider's standard events (Meta `Lead`/`Purchase`/`ViewContent`, etc.) |
| tech-app | `apps/tech-app/src/lib/pixelTracking.ts` | Meta, Google GTM, TikTok, LinkedIn, Twitter, Pinterest, Snapchat, Reddit | `PixelTracker` singleton: `PageView`/`PageVisit` + custom events per pixel, test-mode support |
| product-app | `apps/product-app/src/app/models/tracking-workspace.ts`, `tracking-app-mock-data.ts`, `product_pages/tracking-app/` | Internal tracking workspace (Segment/Slack/Webhook/Warehouse integrations) | Event taxonomy/dashboard: `page_view`, `button_click`, `sign_up`, `purchase`, `add_to_cart`, `search`, `download`, `share`, `lead`, `trial_started`; session: `pageview/click/scroll/input/error/rageclick` |
| creative-app | `apps/creative-app/src/app/pages/PixelSetupPage.tsx`, `…/conversion-tracking.ts` | Netflix Ad Pixel (`nfxq`), iOS/Android/CTV SDKs | `PageView`, `ViewContent`, `AddToCart`, `Purchase`, `Lead`, `StartTrial` + attribution windows |
| customer-success-app | `apps/customer-success-app/Active/{leadcarvan,wa-aas}/templates/Project - Integrated Factoring/src/app/utils/analytics.ts` | Google Tag Manager (`dataLayer`) | `page_view`, `funnel_step_complete`, `conversion`, `checkout_request_completed`, `order_bump_toggled`, `{type}_submitted`, `upsell_accepted/declined` |
| crm-app | `apps/crm-app/src/features/admin/models/admin/analytics.ts` | Internal dashboard only (metrics, not pixel events) | Email engagement: sent/opened/signed/declined counts, time-to-sign, template performance |

_Other apps (chat, finance, legal, project-management, game, front-end) have no dedicated pixel layer — they inherit app-shell tracking._

## Regenerate / verify
`rg "EVENT_MAPPINGS|posthog\.capture|fbq\(|gtag\(|ttq\.|PixelTracker" apps`
