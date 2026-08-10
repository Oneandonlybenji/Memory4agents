# Dependency Impact Report

_Generated 2026-06-25 from static import analysis._

## Method & scope

- Scanned **11,522** git-tracked source files (`.ts/.tsx/.js/.jsx/.mjs/.cjs`), excluding `node_modules`, `dist`, `.next`, `build`.
- Parsed **36,137** `import`/`require`/dynamic-import specifiers and mapped each to its package (scoped names kept as `@scope/pkg`, subpaths collapsed).
- Cross-referenced against **220** git-tracked `package.json` files (declared deps/devDeps/peer/optional).
- **"Files"** = number of distinct source files that import the package *directly* (first-order reach). Transitive reach (a file that uses react via a component) is **not** counted, so these are lower bounds on true blast radius.

**Totals:** 187 external npm deps in use · 53 internal `@wa-aas/*` workspace packages in use · 9 undeclared real packages · 93 declared-but-unimported.

## 1. Internal workspace packages (`@wa-aas/*`) — highest blast radius

These are the load-bearing shared libraries. Changing one ripples across every file below.

| Package | Files | % of src | Imports | Decl in (pkgs) | Kind |
|---|--:|--:|--:|--:|---|
| `@wa-aas/ui-kit` | 5741 | 49.8% | 11141 | 23 | dep+peer |
| `@wa-aas/workspace-ui` | 287 | 2.5% | 531 | 5 | dep |
| `@wa-aas/app-shell` | 214 | 1.9% | 323 | 21 | dep |
| `@wa-aas/public-ui` | 147 | 1.3% | 161 | 7 | dep |
| `@wa-aas/static-server` | 135 | 1.2% | 139 | 15 | dep |
| `@wa-aas/pipeline-runtime` | 67 | 0.6% | 68 | 0 | - |
| `@wa-aas/projects-contracts` | 64 | 0.6% | 70 | 5 | dep |
| `@wa-aas/customer-success-contracts` | 54 | 0.5% | 55 | 1 | dep |
| `@wa-aas/platform-contracts` | 45 | 0.4% | 46 | 21 | dep |
| `@wa-aas/content-schema-core` | 36 | 0.3% | 37 | 18 | dep |
| `@wa-aas/creative-contracts` | 29 | 0.3% | 31 | 2 | dep |
| `@wa-aas/content-site-templates` | 29 | 0.3% | 29 | 8 | dep |
| `@wa-aas/crm-contracts` | 26 | 0.2% | 29 | 6 | dep |
| `@wa-aas/chat-contracts` | 24 | 0.2% | 26 | 4 | dep |
| `@wa-aas/contracts` | 23 | 0.2% | 23 | 13 | dep |
| `@wa-aas/game-contracts` | 21 | 0.2% | 21 | 4 | dep |
| `@wa-aas/control-plane-services` | 16 | 0.1% | 26 | 1 | dep |
| `@wa-aas/product-contracts` | 16 | 0.1% | 16 | 3 | dep |
| `@wa-aas/legal-contracts` | 10 | 0.1% | 10 | 2 | dep |
| `@wa-aas/finance-contracts` | 9 | 0.1% | 13 | 3 | dep |
| `@wa-aas/content-templates` | 7 | 0.1% | 7 | 5 | dep |
| `@wa-aas/content-integrations` | 6 | 0.1% | 8 | 5 | dep |
| `@wa-aas/content-tracking` | 6 | 0.1% | 6 | 4 | dep |
| `@wa-aas/checkout-core` | 6 | 0.1% | 6 | 1 | dep |
| `@wa-aas/realtime` | 5 | 0.0% | 5 | 3 | dep |
| `@wa-aas/forms-schema` | 4 | 0.0% | 5 | 2 | dep |
| `@wa-aas/content-landers` | 4 | 0.0% | 4 | 4 | dep |
| `@wa-aas/content-email-templates` | 4 | 0.0% | 4 | 1 | dep |
| `@wa-aas/assets-contracts` | 3 | 0.0% | 9 | 1 | dep |
| `@wa-aas/checkout-contracts` | 3 | 0.0% | 4 | 1 | dep |
| `@wa-aas/content-posts` | 3 | 0.0% | 3 | 4 | dep |
| `@wa-aas/content-notifications` | 3 | 0.0% | 3 | 3 | dep |
| `@wa-aas/content-projects` | 3 | 0.0% | 3 | 2 | dep |
| `@wa-aas/content-workflows` | 3 | 0.0% | 3 | 3 | dep |
| `@wa-aas/analytics` | 2 | 0.0% | 3 | 1 | dep |
| `@wa-aas/content-outbound` | 2 | 0.0% | 2 | 3 | dep |
| `@wa-aas/driver-license-renewal` | 2 | 0.0% | 2 | 1 | dep |
| `@wa-aas/ui` | 1 | 0.0% | 1 | 2 | dep |
| `@wa-aas/content-audiences` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-campaigns` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-chat` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-creative-assets` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-decks` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-documents` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-finance` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-lead-magnets` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-offers` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-paid-traffic` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/content-research` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/app-shell-sdk` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/forms-react` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/game-client-engine` | 1 | 0.0% | 1 | 1 | dep |
| `@wa-aas/design-system-base` | 0 | 0.0% | 0 | 4 | dep+dev |

## 2. External (third-party) dependencies by reach

| Package | Files | % of src | Imports | Decl in (pkgs) | Kind |
|---|--:|--:|--:|--:|---|
| `react` | 2513 | 21.8% | 2599 | 101 | dep+peer |
| `lucide-react` | 2234 | 19.4% | 2283 | 76 | dep+peer |
| `react-router` | 365 | 3.2% | 368 | 52 | dep |
| `next` | 291 | 2.5% | 342 | 23 | dep+peer |
| `motion` | 270 | 2.3% | 270 | 65 | dep |
| `react-router-dom` | 222 | 1.9% | 224 | 4 | dep |
| `@tanstack/react-query` | 124 | 1.1% | 127 | 14 | dep |
| `react-dom` | 100 | 0.9% | 100 | 98 | dep+peer |
| `clsx` | 93 | 0.8% | 93 | 58 | dep |
| `tailwind-merge` | 93 | 0.8% | 93 | 58 | dep |
| `@tailwindcss/vite` | 90 | 0.8% | 90 | 52 | dev |
| `@playwright/test` | 81 | 0.7% | 89 | 6 | dev |
| `sonner` | 77 | 0.7% | 77 | 62 | dep |
| `@vitejs/plugin-react` | 57 | 0.5% | 57 | 25 | dev |
| `vite` | 57 | 0.5% | 57 | 25 | dev |
| `astro` | 44 | 0.4% | 44 | 38 | dep |
| `date-fns` | 39 | 0.3% | 39 | 58 | dep |
| `@astrojs/react` | 33 | 0.3% | 33 | 27 | dep |
| `react-dnd` | 26 | 0.2% | 26 | 59 | dep |
| `@radix-ui/react-dialog` | 21 | 0.2% | 21 | 59 | dep |
| `class-variance-authority` | 20 | 0.2% | 20 | 59 | dep |
| `postgres` | 17 | 0.1% | 17 | 12 | dep |
| `@radix-ui/react-slot` | 16 | 0.1% | 16 | 59 | dep |
| `drizzle-orm` | 15 | 0.1% | 17 | 12 | dep |
| `recharts` | 14 | 0.1% | 16 | 63 | dep |
| `ably` | 12 | 0.1% | 12 | 7 | dep |
| `next-themes` | 12 | 0.1% | 12 | 58 | dep+peer |
| `zod` | 12 | 0.1% | 12 | 13 | dep |
| `electron` | 12 | 0.1% | 12 | 3 | dev |
| `@radix-ui/react-label` | 10 | 0.1% | 10 | 58 | dep |
| `@radix-ui/react-tabs` | 10 | 0.1% | 10 | 59 | dep |
| `drizzle-kit` | 10 | 0.1% | 10 | 12 | dev |
| `@react-email/components` | 10 | 0.1% | 10 | 1 | dep |
| `gsap` | 9 | 0.1% | 18 | 5 | dep+peer |
| `@radix-ui/react-popover` | 9 | 0.1% | 9 | 58 | dep |
| `@radix-ui/react-progress` | 9 | 0.1% | 9 | 58 | dep |
| `@radix-ui/react-select` | 9 | 0.1% | 9 | 59 | dep |
| `react-dnd-html5-backend` | 9 | 0.1% | 9 | 58 | dep |
| `@radix-ui/react-accordion` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-alert-dialog` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-aspect-ratio` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-avatar` | 8 | 0.1% | 8 | 59 | dep |
| `@radix-ui/react-checkbox` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-collapsible` | 8 | 0.1% | 8 | 59 | dep |
| `@radix-ui/react-context-menu` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-dropdown-menu` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-hover-card` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-menubar` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-navigation-menu` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-radio-group` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-scroll-area` | 8 | 0.1% | 8 | 59 | dep |
| `@radix-ui/react-separator` | 8 | 0.1% | 8 | 59 | dep |
| `@radix-ui/react-slider` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-switch` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-toggle` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-toggle-group` | 8 | 0.1% | 8 | 58 | dep |
| `@radix-ui/react-tooltip` | 8 | 0.1% | 8 | 59 | dep |
| `react-resizable-panels` | 8 | 0.1% | 8 | 59 | dep |
| `vaul` | 8 | 0.1% | 8 | 57 | dep |
| `embla-carousel-react` | 7 | 0.1% | 11 | 57 | dep |
| `cmdk` | 7 | 0.1% | 7 | 58 | dep |
| `input-otp` | 7 | 0.1% | 7 | 57 | dep |
| `react-hook-form` | 7 | 0.1% | 7 | 59 | dep |
| `ts-morph` | 6 | 0.1% | 8 | 4 | dev |
| `chroma-js` | 6 | 0.1% | 6 | 2 | dep |
| `vitest` | 6 | 0.1% | 6 | 3 | dev |
| `three` | 5 | 0.0% | 7 | 4 | dep |
| `jspdf` | 5 | 0.0% | 5 | 4 | dep |
| `solid-js` | 4 | 0.0% | 12 | 3 | dep |
| `@xyflow/react` | 4 | 0.0% | 6 | 3 | dep |
| `@astrojs/node` | 4 | 0.0% | 4 | 3 | dep |
| `elkjs` | 2 | 0.0% | 4 | 2 | dep |
| `react-day-picker` | 2 | 0.0% | 2 | 57 | dep |
| `typescript` | 2 | 0.0% | 2 | 68 | dev+peer+dep |
| `@react-email/render` | 2 | 0.0% | 2 | 1 | dep |
| `@whop/checkout` | 2 | 0.0% | 2 | 1 | dep |
| `@tanstack/react-virtual` | 2 | 0.0% | 2 | 1 | dep |
| `lucide-solid` | 2 | 0.0% | 2 | 2 | dep |
| `expo` | 1 | 0.0% | 1 | 1 | dep |
| `expo-crypto` | 1 | 0.0% | 1 | 1 | dep |
| `expo-linking` | 1 | 0.0% | 1 | 1 | dep |
| `expo-secure-store` | 1 | 0.0% | 1 | 1 | dep |
| `expo-status-bar` | 1 | 0.0% | 1 | 1 | dep |
| `expo-web-browser` | 1 | 0.0% | 1 | 1 | dep |
| `react-native` | 1 | 0.0% | 1 | 1 | dep |
| `posthog-js` | 1 | 0.0% | 1 | 1 | dep |
| `@react-three/fiber` | 1 | 0.0% | 1 | 1 | dep |
| `@mui/material` | 1 | 0.0% | 1 | 51 | dep |
| `rxjs` | 1 | 0.0% | 1 | 1 | dep |
| `react-dnd-touch-backend` | 1 | 0.0% | 1 | 1 | dep |
| `@gltf-transform/core` | 1 | 0.0% | 1 | 1 | dep |
| `@gltf-transform/functions` | 1 | 0.0% | 1 | 1 | dep |
| `@gltf-transform/extensions` | 1 | 0.0% | 1 | 1 | dep |
| `qrcode.react` | 1 | 0.0% | 1 | 1 | dep |
| `tw-animate-css` | 0 | 0.0% | 0 | 70 | dep |
| `@types/node` | 0 | 0.0% | 0 | 32 | dev |
| `tailwindcss` | 0 | 0.0% | 0 | 75 | dev+dep |
| `@tailwindcss/postcss` | 0 | 0.0% | 0 | 22 | dev |
| `@types/react` | 0 | 0.0% | 0 | 33 | dev+dep |
| `@types/react-dom` | 0 | 0.0% | 0 | 29 | dev |
| `electron-builder` | 0 | 0.0% | 0 | 3 | dev |
| `@types/bun` | 0 | 0.0% | 0 | 35 | dev |
| `@expo/metro-runtime` | 0 | 0.0% | 0 | 1 | dep |
| `react-native-web` | 0 | 0.0% | 0 | 1 | dep |
| `@types/three` | 0 | 0.0% | 0 | 4 | dev |
| `@formkit/auto-animate` | 0 | 0.0% | 0 | 1 | peer |
| `@react-spring/web` | 0 | 0.0% | 0 | 1 | peer |
| `@rive-app/canvas` | 0 | 0.0% | 0 | 1 | peer |
| `@use-gesture/react` | 0 | 0.0% | 0 | 1 | peer |
| `animejs` | 0 | 0.0% | 0 | 1 | peer |
| `lenis` | 0 | 0.0% | 0 | 1 | peer |
| `lottie-web` | 0 | 0.0% | 0 | 1 | peer |
| `@emotion/react` | 0 | 0.0% | 0 | 51 | dep |
| `@emotion/styled` | 0 | 0.0% | 0 | 51 | dep |
| `@mui/icons-material` | 0 | 0.0% | 0 | 51 | dep |
| `@popperjs/core` | 0 | 0.0% | 0 | 57 | dep |
| `react-popper` | 0 | 0.0% | 0 | 57 | dep |
| `react-responsive-masonry` | 0 | 0.0% | 0 | 57 | dep |
| `react-slick` | 0 | 0.0% | 0 | 57 | dep |
| `@radix-ui/react-toast` | 0 | 0.0% | 0 | 1 | dep |
| `@whop/sdk` | 0 | 0.0% | 0 | 1 | dep |
| `tailwindcss-animate` | 0 | 0.0% | 0 | 1 | dep |
| `@biomejs/biome` | 0 | 0.0% | 0 | 4 | dev |
| `babel-plugin-react-compiler` | 0 | 0.0% | 0 | 1 | dev |
| `turbo` | 0 | 0.0% | 0 | 4 | dev |
| `tsx` | 0 | 0.0% | 0 | 1 | dev |
| `canvas-confetti` | 0 | 0.0% | 0 | 40 | dep |
| `@astrojs/check` | 0 | 0.0% | 0 | 3 | dev+dep |
| `@cloudflare/workers-types` | 0 | 0.0% | 0 | 5 | dev |
| `wrangler` | 0 | 0.0% | 0 | 6 | dev |
| `@gltf-transform/cli` | 0 | 0.0% | 0 | 1 | dev |
| `@emotion/react@11.14.0` | 0 | 0.0% | 0 | 1 | dep |
| `@emotion/styled@11.14.1` | 0 | 0.0% | 0 | 1 | dep |
| `@mui/icons-material@7.3.5` | 0 | 0.0% | 0 | 1 | dep |
| `@mui/material@7.3.5` | 0 | 0.0% | 0 | 1 | dep |
| `@popperjs/core@2.11.8` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-accordion@1.2.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-alert-dialog@1.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-aspect-ratio@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-avatar@1.1.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-checkbox@1.1.4` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-collapsible@1.1.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-context-menu@2.2.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-dialog@1.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-dropdown-menu@2.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-hover-card@1.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-label@2.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-menubar@1.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-navigation-menu@1.2.5` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-popover@1.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-progress@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-radio-group@1.2.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-scroll-area@1.2.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-select@2.1.6` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-separator@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-slider@1.2.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-slot@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-switch@1.1.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-tabs@1.1.3` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-toggle-group@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-toggle@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `@radix-ui/react-tooltip@1.1.8` | 0 | 0.0% | 0 | 1 | dep |
| `class-variance-authority@0.7.1` | 0 | 0.0% | 0 | 1 | dep |
| `clsx@2.1.1` | 0 | 0.0% | 0 | 1 | dep |
| `cmdk@1.1.1` | 0 | 0.0% | 0 | 1 | dep |
| `date-fns@3.6.0` | 0 | 0.0% | 0 | 1 | dep |
| `embla-carousel-react@8.6.0` | 0 | 0.0% | 0 | 1 | dep |
| `input-otp@1.4.2` | 0 | 0.0% | 0 | 1 | dep |
| `lucide-react@0.487.0` | 0 | 0.0% | 0 | 1 | dep |
| `motion@12.23.24` | 0 | 0.0% | 0 | 1 | dep |
| `next-themes@0.4.6` | 0 | 0.0% | 0 | 1 | dep |
| `react-day-picker@8.10.1` | 0 | 0.0% | 0 | 1 | dep |
| `react-dnd@16.0.1` | 0 | 0.0% | 0 | 1 | dep |
| `react-dnd-html5-backend@16.0.1` | 0 | 0.0% | 0 | 1 | dep |
| `react-hook-form@7.55.0` | 0 | 0.0% | 0 | 1 | dep |
| `react-popper@2.3.0` | 0 | 0.0% | 0 | 1 | dep |
| `react-resizable-panels@2.1.7` | 0 | 0.0% | 0 | 1 | dep |
| `react-responsive-masonry@2.7.1` | 0 | 0.0% | 0 | 1 | dep |
| `react-router@7.13.0` | 0 | 0.0% | 0 | 1 | dep |
| `react-slick@0.31.0` | 0 | 0.0% | 0 | 1 | dep |
| `recharts@2.15.2` | 0 | 0.0% | 0 | 1 | dep |
| `sonner@2.0.3` | 0 | 0.0% | 0 | 1 | dep |
| `tailwind-merge@3.2.0` | 0 | 0.0% | 0 | 1 | dep |
| `tw-animate-css@1.3.8` | 0 | 0.0% | 0 | 1 | dep |
| `vaul@1.1.2` | 0 | 0.0% | 0 | 1 | dep |
| `agent-browser` | 0 | 0.0% | 0 | 1 | dep |
| `openclaw` | 0 | 0.0% | 0 | 1 | dep |

## 3. ⚠️ Phantom dependencies — imported but never declared in any `package.json`

Real npm packages used in source but missing from every manifest (resolved transitively / by hoisting today — a supply-chain & reproducibility risk).

| Package | Files | Imports |
|---|--:|--:|
| `postcss-nested` | 33 | 33 |
| `nice-to-have` | 3 | 3 |
| `spec` | 1 | 4 |
| `x` | 1 | 4 |
| `playwright` | 1 | 1 |
| `sharp` | 1 | 1 |
| `chokidar` | 1 | 1 |
| `commander` | 1 | 1 |
| `framer-motion` | 1 | 1 |

## 4. Path aliases / virtual modules (not npm deps)

Resolved via tsconfig/bundler aliases, not node_modules — shown for completeness, excluded from dep counts.

| Alias | Files | Imports |
|---|--:|--:|
| `@/app` | 482 | 893 |
| `@crm/features` | 259 | 647 |
| `@crm/app` | 202 | 361 |
| `@/lib` | 170 | 339 |
| `@/features` | 168 | 269 |
| `@sandbox/sandbox_components` | 156 | 178 |
| `@sandbox/notifications` | 57 | 58 |
| `@/app-shell` | 56 | 122 |
| `@/notifications` | 42 | 43 |
| `@crm/utils` | 11 | 11 |
| `@/components` | 8 | 8 |
| `@sandbox/pages` | 7 | 65 |
| `@app-shell-sandbox/pages` | 7 | 7 |
| `@sandbox/features` | 3 | 13 |
| `@sandbox/contexts` | 3 | 4 |
| `@/config` | 3 | 3 |
| `@sandbox/lib` | 2 | 2 |
| `@/contexts` | 1 | 2 |
| `@uiw/react-codemirror` | 1 | 1 |
| `@codemirror/lang-javascript` | 1 | 1 |
| `@codemirror/lang-css` | 1 | 1 |
| `@codemirror/lang-html` | 1 | 1 |
| `@codemirror/lang-json` | 1 | 1 |
| `@codemirror/lang-python` | 1 | 1 |
| `@codemirror/theme-one-dark` | 1 | 1 |
| `@codemirror/view` | 1 | 1 |
| `@testing-library/react` | 1 | 1 |
| `@ffmpeg/ffmpeg` | 1 | 1 |
| `@ffmpeg/util` | 1 | 1 |
| `@sandbox/next` | 1 | 1 |
| `@sandbox/constants` | 1 | 1 |
| `@/constants` | 1 | 1 |

## 5. Node/Bun builtins

| Builtin | Files |
|---|--:|
| `path` | 62 |
| `fs` | 4 |
| `url` | 2 |
| `bun` | 1 |
| `readline` | 1 |
| `child_process` | 1 |

## 6. Declared but never imported (candidate dead deps)

Declared in N package.json files but with **zero** direct import in tracked source. Some are runtime/CLI/build-only (no import statement) — verify before removing.

| Package | Declared in (pkgs) | Kind |
|---|--:|---|
| `tailwindcss` | 75 | dev+dep |
| `tw-animate-css` | 70 | dep |
| `@popperjs/core` | 57 | dep |
| `react-popper` | 57 | dep |
| `react-responsive-masonry` | 57 | dep |
| `react-slick` | 57 | dep |
| `@emotion/react` | 51 | dep |
| `@emotion/styled` | 51 | dep |
| `@mui/icons-material` | 51 | dep |
| `canvas-confetti` | 40 | dep |
| `@types/bun` | 35 | dev |
| `@types/react` | 33 | dev+dep |
| `@types/node` | 32 | dev |
| `@types/react-dom` | 29 | dev |
| `@tailwindcss/postcss` | 22 | dev |
| `wrangler` | 6 | dev |
| `@cloudflare/workers-types` | 5 | dev |
| `@types/three` | 4 | dev |
| `@biomejs/biome` | 4 | dev |
| `turbo` | 4 | dev |
| `electron-builder` | 3 | dev |
| `@astrojs/check` | 3 | dev+dep |
| `@expo/metro-runtime` | 1 | dep |
| `react-native-web` | 1 | dep |
| `@formkit/auto-animate` | 1 | peer |
| `@react-spring/web` | 1 | peer |
| `@rive-app/canvas` | 1 | peer |
| `@use-gesture/react` | 1 | peer |
| `animejs` | 1 | peer |
| `lenis` | 1 | peer |
| `lottie-web` | 1 | peer |
| `@radix-ui/react-toast` | 1 | dep |
| `@whop/sdk` | 1 | dep |
| `tailwindcss-animate` | 1 | dep |
| `babel-plugin-react-compiler` | 1 | dev |
| `tsx` | 1 | dev |
| `@gltf-transform/cli` | 1 | dev |
| `@emotion/react@11.14.0` | 1 | dep |
| `@emotion/styled@11.14.1` | 1 | dep |
| `@mui/icons-material@7.3.5` | 1 | dep |
| `@mui/material@7.3.5` | 1 | dep |
| `@popperjs/core@2.11.8` | 1 | dep |
| `@radix-ui/react-accordion@1.2.3` | 1 | dep |
| `@radix-ui/react-alert-dialog@1.1.6` | 1 | dep |
| `@radix-ui/react-aspect-ratio@1.1.2` | 1 | dep |
| `@radix-ui/react-avatar@1.1.3` | 1 | dep |
| `@radix-ui/react-checkbox@1.1.4` | 1 | dep |
| `@radix-ui/react-collapsible@1.1.3` | 1 | dep |
| `@radix-ui/react-context-menu@2.2.6` | 1 | dep |
| `@radix-ui/react-dialog@1.1.6` | 1 | dep |
| `@radix-ui/react-dropdown-menu@2.1.6` | 1 | dep |
| `@radix-ui/react-hover-card@1.1.6` | 1 | dep |
| `@radix-ui/react-label@2.1.2` | 1 | dep |
| `@radix-ui/react-menubar@1.1.6` | 1 | dep |
| `@radix-ui/react-navigation-menu@1.2.5` | 1 | dep |
| `@radix-ui/react-popover@1.1.6` | 1 | dep |
| `@radix-ui/react-progress@1.1.2` | 1 | dep |
| `@radix-ui/react-radio-group@1.2.3` | 1 | dep |
| `@radix-ui/react-scroll-area@1.2.3` | 1 | dep |
| `@radix-ui/react-select@2.1.6` | 1 | dep |

_…and 33 more._
