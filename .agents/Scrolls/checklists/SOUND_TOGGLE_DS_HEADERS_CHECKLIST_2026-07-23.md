<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Sound on/off toggle — DS component + header integrations (2026-07-23)

Add a shared sound on/off toggle to the design system and surface it in the two
header chromes: the app-shell workspace headbar (React) and the Lead Caravan
site header (vanilla Astro mirror, since /sites cannot consume the React kit).

- [x] Author `SoundToggle` primitive in `apps/app-shell-app/shell_components/sound-toggle.tsx`
      (localStorage persistence, `data-sound` on `<html>`, change event, switch a11y).
- [x] Export it from the `shell_components/index.ts` barrel.
- [x] Sync the mirrored `@wa-aas/ui-kit` package (`node tooling/generate-kit.mjs`) and
      confirm the mirror import rewrite + no drift.
- [x] Wire `<SoundToggle />` into the workspace headbar
      (`apps/app-shell-app/platform/workspace-ui/src/Header.tsx`) next to the theme toggle.
- [x] Add vanilla `SoundToggle.astro` to `sites/leadcarvan` and render it in
      `SiteHeader.astro`'s control cluster (all variants).
- [x] Add sound state handling to `sites/leadcarvan/public/app.js`
      (persisted `leadcaravan-sound`, aria sync, media muting) and early `data-sound`
      bootstrap in `BaseLayout.astro`.
- [x] Style `.sound-toggle` in `sites/leadcarvan/public/styles.css` (same footprint as
      `.theme-toggle`, icon states keyed on `:root[data-sound]`).
- [x] Verify: ui-kit `check-types` + drift check, leadcarvan `astro check`/build.

## Phase 2 — wire the preference through Lead Caravan's sound surfaces (2026-07-23)

- [x] Chat widget reply ping: WebAudio two-note chime in `public/chat-widget.js`
      on agent replies while the panel is closed, gated on `data-sound`, throttled
      (one ping per 3s batch), autoplay-policy safe.
- [x] Embed muting: `app.js` sound layer postMessages mute/unMute into
      YouTube/Vimeo iframes (VideoFrame slots), only-unmute-what-we-muted rule,
      late-loading iframes caught via capture-phase load listener.
- [x] `VideoFrame.astro` doc note: real YouTube embeds need `enablejsapi=1` for
      the toggle to reach them.
- [x] Verify: `node --check` on both runtimes, site rebuild green (137 pages),
      `data-sound-toggle` present in all 137 built pages.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 22: Verify: ui-kit `check-types` + drift check, leadcarvan `astro check`/build. (no static path or code token evidence)
- [ ] Recheck verifier Missing for line 29: Embed muting: `app.js` sound layer postMessages mute/unMute into (missing path: app.js)
- [ ] Recheck verifier Missing for line 32: `VideoFrame.astro` doc note: real YouTube embeds need `enablejsapi=1` for (missing path: VideoFrame.astro)
- [ ] Recheck verifier Unknown for line 34: Verify: `node --check` on both runtimes, site rebuild green (137 pages), (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, sites/, design system, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
