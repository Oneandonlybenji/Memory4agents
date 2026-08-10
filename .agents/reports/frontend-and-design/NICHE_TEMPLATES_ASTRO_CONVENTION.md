# Niche Templates → Astro convention

How the niche customer-success templates under
`apps/customer-success/Active/wa-aas/templates/` are rebuilt as **proper Astro
static sites** and put on a URL so they can be swapped per niche.

Status: **Solar is the converted reference.** The other 11 follow this spec
(see `templates.manifest.json` for the full list + per-template `astro` flag).

---

## 1. The swap model (read this first)

Everything keys off a **slug** — never the directory name (`Template - Solar`
has spaces + a dash; it is human-facing only).

| Surface            | Value for the reference        | Source of truth            |
| ------------------ | ------------------------------ | -------------------------- |
| Canonical key      | `solar`                        | `templates.manifest.json`  |
| Package name       | `@wa-aas/template-solar`       | `<dir>/package.json`       |
| Public URL         | `/templates/solar`             | manifest `urlBase` + slug  |
| Astro `base`       | `/templates/solar`             | `<dir>/astro.config.mjs`   |
| Build output       | `<dir>/dist/` (gitignored)     | `astro build`              |

**To swap which template serves a niche URL:** repoint the manifest entry's
`dir` (and the nginx/compose volume) at the new directory, rebuild, redeploy.
The URL, slug, and package name stay stable; only the built `dist/` behind them
changes. Because every template sets `base: '/templates/<slug>'`, its built
asset + link URLs are already self-consistent under that path — no per-swap
find-and-replace.

`templates.manifest.json` is the single registry. Add/keep one row per template.

---

## 2. Conversion rules (Vite+React Figma export → Astro)

These are Figma Make exports: React 18 SPAs (MUI + Radix + `motion` +
`react-router`, ~59 components each, a `ui/` primitive folder). Do **not**
rewrite components by hand. Convert the *shell*, keep the components.

**Principle: Astro renders React to static HTML at build time when you omit a
`client:*` directive.** So reuse every Figma component as-is and hydrate only
what is actually interactive.

### 2a. Per-route pages (kill react-router)
- One `src/pages/<route>.astro` per route in the old `routes.tsx`/`routes.ts`.
  `/` → `index.astro`, `*` → `404.astro`.
- Each page imports the old route component and the shared layout. Wrap content
  in `SiteLayout`.
- **No `react-router`.** Remove `createBrowserRouter`/`RouterProvider`/`App.tsx`.
  Replace coupling:
  - `<Link to="/x">` → `<a href={href('/x')}>` (see `href()` below).
  - `useNavigate()` → `navigate('/x')` helper (`window.location.assign(href(..))`).
  - `useLocation()` → pass `pathname` as a prop from the page, or read
    `window.location` inside an effect.

### 2b. Hydration policy
- **Static (no directive):** marketing/legal pages + `Footer`. Render server-side
  → zero JS. (`<Home />`, `<Terms />`, `<Privacy />`, `<Footer />`.)
- **`client:load`:** small always-visible interactive chrome — `Header`
  (mobile menu, theme toggle).
- **`client:only="react"`:** heavy app-like widgets that use browser-only libs
  (`motion`, `canvas-confetti`, `recharts`) — `Estimator`, `Booking`, carts,
  checkouts. `client:only` skips SSR, sidestepping browser-API-at-build crashes.
  Still de-router them (remove the `react-router` import) so the bundle drops it.

### 2c. Layout, theme, toasts
- `src/layouts/SiteLayout.astro` owns `<html>`/`<head>`/`<body>`: SEO meta from
  `templateConfig.seo`, the no-flash theme script, the global CSS import,
  `<Header client:load pathname={...} />`, `<slot />`, `<Footer />`, and one
  `<Toaster client:load />` if any island calls `sonner`'s `toast()` (the sonner
  store is a shared module singleton across islands).
- **Theme:** drop `next-themes`' provider. Inline head script sets
  `document.documentElement.classList` from `localStorage.theme` ?? system
  (mirrors `attribute="class"`, `defaultTheme:"light"`, `enableSystem`). A tiny
  `useTheme` shim (`src/app/lib/useTheme.ts`) toggles the class + persists.

### 2d. Base-path-safe links — `src/app/lib/site.ts`
Astro does **not** auto-prefix raw `<a href>` with `base`. Centralize it:
```ts
export const BASE = import.meta.env.BASE_URL;            // "/templates/solar/"
export const href = (p: string) => (BASE + p.replace(/^\//, "")).replace(/\/{2,}/g, "/");
export const navigate = (p: string) => { if (typeof window !== "undefined") window.location.assign(href(p)); };
```
Every internal link (Header, Footer, Home, Estimator nav) goes through `href()`.

### 2e. Assets
Move `assets/` referenced by `<img src>`/SEO (`social-preview.jpg`, favicon,
logo) into `public/assets/` so they resolve under `base`. Keep `figma:asset/`
imports working only if the template uses them (Solar does not).

---

## 3. Per-template config files

**`package.json`** — real name, standalone (non-workspace, like the existing
microsites), Astro scripts:
```jsonc
{
  "name": "@wa-aas/template-<slug>",
  "private": true, "type": "module", "version": "0.0.1",
  "scripts": { "build": "astro build", "dev": "astro dev --port <port>",
               "preview": "astro preview", "check-types": "astro check" },
  "dependencies": { "astro": "^6.3.7", "@astrojs/react": "...", "react": "18.3.1",
                    "react-dom": "18.3.1", /* + the Figma deps the template uses */ }
}
```
Install with `BUN_INSTALL=/tmp/bun bun install` from inside the template dir
(non-workspace → no root-install guard trip; matches the microsite precedent).

**`astro.config.mjs`**:
```js
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  site: "https://wa-aas.com",
  base: "/templates/<slug>",
  output: "static",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },   // Tailwind v4
});
```

**`src/data/templateConfig.ts`** — already standardized across all 12 (company /
audience / customFields / legal / seo). This is the **content swap contract**:
editing it re-skins the template. Keep its shape identical across templates.

---

## 4. Serving on the URL

Mirror the `yoursolarinfo` precedent in `launch/docker-compose.yml`: a one-shot
`oven/bun` build container (`bun install && bun run build`) feeding an
`nginx:1.27-alpine` that serves `dist/`. Because `base` is `/templates/<slug>`,
the built site already expects that prefix, so the reverse proxy maps
`location /templates/<slug>/ → that site's dist`. See the `template-solar*`
services for the reference wiring.

**nginx clean-URL caveat:** built internal links are extensionless
(`/templates/solar/estimator`) but files are directory-format
(`estimator/index.html`). Plain nginx 301s every internal nav and won't serve the
generated `404.html`. Add: `location / { try_files $uri $uri/ =404; }` +
`error_page 404 /templates/<slug>/404.html;` (or set `build.format: "file"` to emit
`estimator.html`).

---

## 5. Fan-out checklist (per remaining template)

1. Flip nothing until the pattern is green on Solar.
2. Per template: `package.json` rename, `astro.config.mjs`, `tsconfig.json`,
   `SiteLayout.astro`, one `.astro` page per route, de-router the components,
   `site.ts`/`useTheme.ts`, move assets to `public/`.
3. `BUN_INSTALL=/tmp/bun bun install` && `bun run build` → confirm `dist/`.
4. Set `astro: true`, `status: "converted"` in `templates.manifest.json`.
5. Add the compose service. Note route-shape variants: Electrician/Landscaping
   use `routes.ts`; Integrated-Factoring uses `layouts/` + `config/siteConfig.ts`
   instead of `data/templateConfig.ts` — normalize to the convention.
