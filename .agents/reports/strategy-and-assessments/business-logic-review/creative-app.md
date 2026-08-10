# Business Logic Review — creative-app

## Scope & Coverage

Reviewed `apps/creative-app` (~502 ts/tsx files). The app has **no `api/` directory**; it is a Next.js
subapp surface that reaches the backend exclusively through the shared `fetchBackendData` wrapper
(`@wa-aas/static-server`, which attaches the session cookie + CSRF header) and raw `fetch()` to
`/backend/*` routes. Business logic therefore lives in: `src/app/data/creative-runtime/*` (read
contract/validation, query options, offline fallback, write-api, surface models, selectors),
`creative_components/*` (UI feature logic — audience-builder, campaign-detail, asset_components,
wizard), and per-feature `api.ts` clients (`email-builder`, `projects-directory`, `live-streaming`,
landing-page-builder `assetStorage`).

**Files read in full or in depth (verified):** `src/lib/db/{index,env}.ts`;
`src/app/data/creative-runtime/{api,contract,constants,provider,query-options,write-api}.ts`(+`.tsx`);
`src/app/data/creative-runtime/surface-models.ts` (deck section); `src/app/runtime-env.ts`;
`src/app/hooks/useCreativeDataQuery.ts`; `src/app/utils.ts`; `creative_components/AudienceBuilder.tsx`;
`creative_components/audience-builder/{EstimatePanel,OverlapAnalysisPanel,utils,types}.tsx/ts`;
`creative_components/campaign-detail/campaign-detail-utils.ts` (+ `src/app/campaign-detail-utils.ts`);
`creative_components/CampaignWizard.tsx` (validation/save); `creative_components/current-user.tsx`;
`src/app/features/email-builder/{api.ts,SendDialog.tsx}`;
`src/app/features/projects-directory/api.ts`; `src/app/features/live-streaming/use-live-streaming.ts`;
`src/app/features/landing-page-builder/.../assetStorage.ts`; `src/app/route-registry.ts` (alphaNotes).
**Surveyed (grep-level):** route-registry visibility flags, TODO/stub scan, `media-management.ts`.

**Bottom line:** This is largely a **thin, honest client** over backend creative services, with a
robust hand-written read-contract validator and a clearly-labeled offline/seed fallback. The notable
exception is the **audience-builder**, whose reach/impression/CPM/overlap numbers are fabricated
client-side and then persisted to the backend as the audience's real size.

## Business Logic Map

### How it reaches the backend
- **Reads:** `fetchCreativeBackendData()` → `GET {CREATIVE_API_BASE_PATH}` (and `/status`), validated by
  `assertCreativeBackendPayload` (`contract.ts`), mapped by `mappers.ts`/`surface-models.ts` into
  `CreativeWorkspaceData`, surfaced via React Query (`query-options.ts` → `useCreativeDataQuery`) and
  a context `CreativeDataProvider` (`provider.tsx`).
- **Writes:** `write-api.ts` wraps `CREATIVE_API_ENDPOINTS`/`CREATIVE_API_ROUTE_TEMPLATES` from
  `@wa-aas/creative-contracts` (campaigns, audiences, assets, conversion events, landing-page/video
  projects, AI generation/workflow jobs, approvals, review comments). Mutations go through
  `useCreativeWriteMutations.ts`.
- **Other backends:** `/backend/profile` (current user), `/backend/assets/*` (upload-intent →
  PUT object → complete; `assetStorage.ts`), `/backend/email/*` (Mailgun-backed sends;
  `email-builder/api.ts`), `/backend/creative/projects-directory*`, `/backend/tracking/pixel/*`,
  `/backend/ably/token` + realtime channel (`provider.tsx` + `realtime.ts`),
  `/backend/.../live-streaming` events.

### State management
- Server state: TanStack Query keyed by `CREATIVE_QUERY_KEY` / status / current-user; realtime
  invalidation via Ably channel `creative:{org}:{workspace}` (`provider.tsx`). Feature-local UI state
  via `useState`/`useReducer` (audience rule groups, wizard steps, send dialog). Preferences/design-token
  overrides synced from `localStorage` on mount (`src/next/ClientRoot.tsx`).

### Validation
- **Read-path** structural validation in `contract.ts` (record/array/string/number/enum field
  assertions for dashboard, audiences, creatives, templates, marketing assets, conversion events, team,
  reporting, apiAccess, audit, pixelSetup, runtime status). **Coverage is asymmetric:** `assertCampaign`
  validates only 4 fields (`id`, `name`, `objective`, `status`), yet `mappers.ts` →
  `surface-models.ts` consume `campaign.channels/deliverables/assets/impressions/startDate/endDate/tags`.
  Those extra fields are never contract-checked but are read **defensively** via `?.`/`??` in
  surface-models (e.g. `campaign.impressions ?? "0"`, `campaign.channels?.length ?? 0`), so missing
  fields degrade gracefully rather than crash. Net: campaigns are only *minimally* validated at the
  contract layer.
- Form validation: campaign wizard validates per step (`CampaignWizard.tsx:82-106`); audience save
  validates name + ≥1 condition (`AudienceBuilder.tsx` `handleSave`); email send validates list +
  from-address.

### Auth / tenancy
- Backend-owned. `fetchBackendData` sends session cookie (`credentials: include`) + CSRF; no
  client-side tenancy checks (correct). org/workspace ids come from backend `runtimeStatus` and are
  used only to build the realtime channel name. `live-streaming` handles 401/403 → "unauthorized".

### Offline / seed modes (honest, labeled)
- `query-options.ts` + `offline-data.ts` produce `lab-seed` / `not-yet-implemented` /
  `offline-mock` workspace data only when `shouldUseCreativeLabSeedData`/`...DevelopmentSeedData`/
  `CREATIVE_ALLOW_OFFLINE_FALLBACK` allow it; otherwise errors propagate. Modes are surfaced in the UI
  (`TopBar.tsx` "(not yet implemented)" badge; `displayError` "Add ?dataSource=backend to verify").

## Findings

### HIGH

**H1 — Audience reach/impression/CPM estimates are fabricated client-side, then persisted as real audience size.**
`creative_components/AudienceBuilder.tsx:44-53` computes `estimatedReach = 45_000_000 * reachMultiplier`,
`estimatedImpressions = reach * 3.2`, `estimatedCPM` from a 4.2/5.4/6.8 ladder, and a lookalike reach
from a slider — pure UI math with no backend call. The `EstimatePanel`/`ForecastPanel` present these as
a **"Live Estimate"** ("% of Netflix Ad-Supported audience", `EstimatePanel.tsx:44`). On save
(`AudienceBuilder.tsx:151-163`) the fabricated number is written to the backend as the audience's
`size`/`sizeEstimate` via `createAudience.mutateAsync`. **Impact:** persisted audience sizing is
invented, not derived from any real audience data; downstream consumers reading `size`/`sizeEstimate`
inherit fake figures. (Verified.)

### MEDIUM

**M2 — Overlap analysis statistics are mock constants presented as analytics.**
`creative_components/audience-builder/OverlapAnalysisPanel.tsx:22-31` derives "Combined Reach",
"Overlap Size", and "Overlap Rate" from `mock-audience-builder` segment sizes times hardcoded
multipliers (`*0.82` union, `*0.12` overlap). Rendered as concrete stat cards with no "sample/mock"
qualifier in-panel. **Impact:** users may treat fabricated overlap rates as computed audience overlap.
(Verified.)

**M3 — `apps/**` package ships a direct Postgres/drizzle client (latent boundary risk).**
`src/lib/db/index.ts` is a `server-only` drizzle/postgres client reading the live DB URL
(`@wa-aas/contracts.getDrizzleDatabaseUrl`). It is currently imported **only** by
`src/app/drizzle.config.ts` (migration/introspection config), so no runtime queries occur and no
boundary is crossed today. **Impact:** dormant footgun — any future server action / route handler that
imports `db` would let an app surface query the database directly, bypassing the service layer that the
rest of the app correctly routes through. Recommend isolating this to a tooling-only path or removing
the runtime export. (Verified usage via grep.)

**M4 — Routed timestamp-named "advanced dupe" demo pages (dead/cruft surfaces).**
`src/app/route-registry.ts:806-857,1057-1058` registers routes like
`/creative/2026-05-28T00-04-07-764Z_advanced_dupe`, backed by near-empty `page.next.tsx` files under
`src/app/recreate/<timestamp>_advanced_dupe/` and `src/app/<timestamp>_advanced_dupe/`. These are
artifacts of the "recreate demo catalog" feature exposed as real navigable routes. **Impact:**
ship-surface clutter / accidental exposure of throwaway demo pages; no user value. (Verified.)

### LOW

**L5 — Deck "views" metric is fabricated from impressions.**
`src/app/data/creative-runtime/surface-models.ts:599` sets `fallbackViews = impressions * 0.04` and
renders it as a deck `views` count. Derived/mock metric presented as data. (Verified.)

**L6 — No email-format validation on recipient add.**
`src/app/features/email-builder/SendDialog.tsx` `handleAddRecipient` only checks the email string is
non-empty before calling `createSubscriber`; relies entirely on the backend to reject malformed
addresses. Minor UX/validation gap. (Verified.)

**L7 — `uid()` relies on a module-level counter.**
`src/app/utils.ts:5-9` increments a module global plus `Date.now()`. Fine for React keys, but the
counter resets per module load (SSR vs client) so values are not globally unique/stable. Low impact
since used only for ephemeral rule-condition ids. (Verified.)

**L8 — Many feature surfaces are fixture/local-state backed (honestly flagged).**
Numerous `route-registry.ts` `alphaNote`s state surfaces "run on local fixture data" / "local state
rather than the Creative runtime snapshot" (sales migration, reference library, theme/deck/lead-magnet
management, copy-testing labs, marketing-content roadmap pages). These are correctly labeled as
preview/internal and gated by `alphaReadiness: "hidden"`/`"preview"` — **not** stubbed-as-real, but
worth noting that a large fraction of the app is not yet runtime-backed. (Verified via grep.)

## Gaps & Risks

- **Estimate integrity (H1/M2/L5):** the audience-builder and a few derived metrics manufacture numbers
  that look authoritative; H1 additionally writes them back to the backend. This is the single
  correctness theme worth escalating — the rest of the data path is genuinely backend-driven.
- **Latent DB access in an app layer (M3):** dormant but violates the spirit of `apps/** must not
  reach services/DB directly`; one careless import flips it live.
- **Surface hygiene (M4/L8):** routed throwaway demo pages and a large fixture-backed tail mean the
  navigable surface overstates how much is production-wired; the app does flag modes in the UI, which
  mitigates user confusion.
- **No server actions:** confirmed zero `"use server"` directives; all mutations are typed REST through
  contract-defined endpoints — clean separation, generated contracts preferred over hand-rolled.

## Summary

`creative-app` is predominantly a **well-structured thin client** over backend creative services: reads
flow through a thorough hand-written contract validator and React Query, writes go through
contract-defined `/backend/creative` endpoints, auth/tenancy is correctly delegated to the backend
session, and offline/seed modes are honestly labeled in the UI. The real correctness problem is
concentrated in the **audience-builder**, which fabricates reach/impression/CPM/overlap figures
client-side (a Netflix-clone demo heritage) and then **persists the invented reach as the saved
audience's size** — making persisted audience sizing fictitious. Secondary issues are hygiene/latent
risks rather than active bugs.

**Top 3 findings:**
1. **HIGH (H1)** `AudienceBuilder.tsx:44-53,151-163` — audience reach/impressions/CPM are fabricated
   client-side and saved to the backend as the audience's real `size`/`sizeEstimate`.
2. **MEDIUM (M2)** `OverlapAnalysisPanel.tsx:22-31` — overlap "Combined Reach/Overlap Size/Rate" are
   hardcoded-multiplier mock math rendered as analytics.
3. **MEDIUM (M3)** `src/lib/db/index.ts` — an `apps/**` package ships a live drizzle/postgres client
   (currently only used by drizzle.config, so dormant, but a boundary footgun if ever imported at runtime).
