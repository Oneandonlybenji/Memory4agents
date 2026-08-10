<!-- bucket 0036 -->

#### apps/creative-app/src/next

### ClientRoot
- **Path:** `apps/creative-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Next.js client-side root for the Creative app; bootstraps the subapp shell (tracking/lifecycle config, offline mode), syncs stored design-token and workspace-preference overrides into the document, then renders the creative_components `App` inside a react-query `QueryClientProvider`. Returns null on the `/loader-lab` route and disables tracking for the visitor-fingerprint-lab route or when GPC is enabled.
- **Props:** `{ initialPassiveSnapshot?: PassiveVisitorFingerprintSnapshot }`
- **Variants/State:** local `bootstrappedRef` guards one-time bootstrap; branches on `isLoaderLabPage` / `isVisitorFingerprintLabPage` / `disableTrackingForVisit`.
- **Uses:** `@tanstack/react-query` QueryClientProvider, `@wa-aas/app-shell` bootstrapSubApp/tracking helpers, local `App` (creative_components), design-system/preferences runtime sync utils, `queryClient`.
