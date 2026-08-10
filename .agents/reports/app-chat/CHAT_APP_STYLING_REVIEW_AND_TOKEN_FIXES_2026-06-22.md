# Chat App Styling Review & Token Fixes — 2026-06-22

**Scope:** `apps/chat-app` styling review + remediation of two classes of token debt
(raw-rem widths, ad-hoc z-index values).
**Outcome:** Strong token discipline confirmed; 6 width sites and 4 z-index sites
converted to tokens. Verified by a clean chat-app build.

---

## 1. Review findings

### Architecture (healthy)
- Layered token flow is correct: shell defines primitives → semantic in
  `app-shell/src/style/chat/{tokens,semantic,theme}.css`; the app consumes via
  `@wa-aas/app-shell/style/chat/index.css` (imported in `src/app/layout.next.tsx`)
  and `@import ".../semantic-theme.css"` in `src/style/app.css`. No token *values*
  are duplicated into app code.
- Figma-exported raw hex is quarantined in
  `src/style/ai-voice-interaction/index.css` and mapped to semantic tokens under a
  flagged `style-contract raw color tokens` block — the correct way to absorb a
  Figma import.
- Dark mode is wired (`.dark` block in `chat/tokens.css`, `@custom-variant dark`).

### Clean
- **Zero** raw Tailwind palette utilities (`bg-gray-500`, `text-white`, …) across
  `src/` and `chat_components/`.
- **Zero** raw hex/rgba in component classNames — every color goes through
  `color-mix(in srgb, var(--token) …)`. Data-driven colors (per-project
  `project.color`) correctly use inline `style` + `color-mix` against surface tokens.
- All 14 inline `style={{…}}` uses are legitimate dynamic values (virtualizer
  offsets, progress %, CSS-var progress), not hardcoded design values.
- Raw hex only survives in `chat_components/ai-voice-interaction/imports/*.tsx`
  (Figma SVG paths) as `fill="var(--fill-0, #hex)"` fallbacks — acceptable.

### Debt addressed (this change)
1. Fixed panel widths in raw rem instead of `--dt-px-*` tokens (6 sites).
2. Ad-hoc z-index magic numbers (`z-[2]`, `z-[3]`, `z-[100]`, `z-[1000]`).

### Debt noted, intentionally not changed
- Error fallback pages (`error.next.tsx`, `global-error.tsx`) use hardcoded inline
  styles — defensible, as they must render without the stylesheet loaded.
- ~30 standard Tailwind `z-10/20/40/50` left as-is — on-scale and readable;
  converting would be churn, not cleanup.

---

## 2. Changes made

### Widths → `--dt-px-*` (6 sites, 5 files)

| Was      | Now            | Delta            |
|----------|----------------|------------------|
| `7.5rem` | `--dt-px-120`  | exact (7.5rem)   |
| `22rem`  | `--dt-px-360`  | 22.5rem (+0.5rem)|
| `26rem`  | `--dt-px-420`  | 26.25rem (+0.25rem)|
| `32rem`  | `--dt-px-520`  | 32.5rem (+0.5rem)|

Files touched:
- `chat_components/ChatApp.tsx` — header control `max-w`, dropdown panel `sm:w` / `2xl:w`
- `chat_components/ChatArea.tsx` — channel-name `min-w`, message-bubble `max-w`
- `chat_components/CallStatusTray.tsx` — tray `sm:w`
- `chat_components/InboxOwnerWatchlist.tsx` — grid `xl:min-w`

> **Size note:** `--dt-px-*` tokens are rem-based and the scale is curated, so
> 22/26/32rem had no exact rung and **snap up 4–8px** to the nearest token.
> Imperceptible and now on-scale. The alternative (minting `--dt-px-352/416/512`)
> was rejected: it expands the shared primitive scale and would require token intake.

### z-index → `--z-*` ladder (1 token file + 3 component files)

A `--z-*` ladder **already existed** in the chat token source
(`app-shell/src/style/chat/tokens.css`: base/dropdown/sticky/fixed/modal-backdrop/
modal/popover/tooltip) but the chat app wasn't using it and it lacked rungs for the
app's outliers. **Extended** it with 3 rungs and wired the raw values:

```css
--z-raised: 2       /* local in-component elevation; was z-[2] ×2 and z-[3] ×2 */
--z-skip-link: 100  /* keyboard skip-link; was z-[100] */
--z-toast: 1000     /* toast region; was z-[1000] */
```

- `z-[2]` and `z-[3]` collapsed to one `--z-raised` (value 2). They are local
  micro-stacking in **different DOM regions** (top pill, bottom tray, suggestions,
  composer tools), not competing in a shared stacking context — dropping 3→2 is safe.
- Component files: `chat_components/ChatArea.tsx` (×4), `chat_components/ChatApp.tsx`
  (skip-link), `src/app/notifications/chat-toast.tsx` (toast).

> **Single-file note:** `libraries/platform` is a symlink to `apps/app-shell-app/platform`,
> so the token edit touched one real file — no two-copy sync needed.

---

## 3. Verification

- **Chat app production build: PASS** (`bun run build` from `apps/chat-app/src/app`,
  Next 16, compiled in ~2.4min).
- Confirmed the new arbitrary utilities are emitted in the built CSS — important
  because the app uses `@import "tailwindcss" source(none)`, so only `@source`-scanned
  classes are generated:
  - `width:var(--dt-px-360)` ×2, `width:var(--dt-px-420)` ×2,
    `max-width:var(--dt-px-120)`, `max-width:var(--dt-px-520)`
  - `z-index:var(--z-raised)`, `z-index:var(--z-skip-link)`, `z-index:var(--z-toast)`
- Greps confirm **no** leftover raw-rem widths or raw `z-[N]` outliers in `chat-app`.

---

## 4. Drift observed (follow-up)

The `design-tokens` and `app-shell-structure` skills instruct verifying with
`bun run quality:design-tokens`, `quality:app-style-contracts`, `quality:shell-css`,
etc. **None of these scripts exist in `package.json`** (only `quality:crm-launch`
does). The automated token/style-ownership audits are not wired, so this review
relied on manual greps + the build. Recommend correcting the skill docs to point at
scripts that actually exist (per the repo's drift rule: trust the filesystem).

---

## Files changed

- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css` (+3 `--z-*` rungs)
- `apps/chat-app/chat_components/ChatApp.tsx`
- `apps/chat-app/chat_components/ChatArea.tsx`
- `apps/chat-app/chat_components/CallStatusTray.tsx`
- `apps/chat-app/chat_components/InboxOwnerWatchlist.tsx`
- `apps/chat-app/src/app/notifications/chat-toast.tsx`

No commit made.
