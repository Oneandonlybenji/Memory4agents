# Component index — `apps/front-end`

_5 source files across 1 bucket(s); 5 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0047 -->

#### apps/front-end/src/app

### PublicRoute
- **Path:** `apps/front-end/src/app/PublicRoute.tsx`
- **Kind:** react
- **Purpose:** Public marketing/auth-handoff page for the WA-AAS front-end runtime; resolves a route title from a static path→title map (or humanizes an unknown path), and renders a nav bar, hero section with CTAs, and a route-status debug strip.
- **Props:** `{ pathSegments?: string[] }`
- **Variants/State:** none (derives title/pathname synchronously from props); no local state.
- **Uses:** plain `<a>`/`<nav>` markup only, no design-system imports; local helpers `normalizePath`/`humanizePath`.

### PublicRoutePage (default export)
- **Path:** `apps/front-end/src/app/[...path]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route handler that awaits the dynamic `path` params and renders `PublicRoute` with the resolved path segments.
- **Props:** `{ params: Promise<{ path?: string[] }> }`
- **Variants/State:** —
- **Uses:** `PublicRoute`

### RootLayout
- **Path:** `apps/front-end/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout; sets page metadata (title/description) and wraps children in `<html>`/`<body>`, importing global CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `./globals.css`

### Loading
- **Path:** `apps/front-end/src/app/loading.next.tsx`
- **Kind:** react
- **Purpose:** Next.js route-level loading fallback for the public marketing site; shows a branded mark, eyebrow/title/description text, and an animated accent bar, echoing the workspace loading family without the full app-shell dependency.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** — (plain markup, CSS classes only)

### PublicHomePage (default export)
- **Path:** `apps/front-end/src/app/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Root ("/") Next.js page that renders `PublicRoute` with no path segments (home route).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoute`
