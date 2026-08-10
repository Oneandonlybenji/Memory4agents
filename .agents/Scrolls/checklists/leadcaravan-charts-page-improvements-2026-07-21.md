<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# leadcaravan.com/charts — chart improvements (2026-07-21)

Review of `sites/leadcarvan/src/pages/charts.astro` against the dataviz method
(palette validated with the six-checks script in both themes). Six agreed fixes:

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

- [x] 1. Palette contrast: raise dark chart-1 L and lower light chart-4 L in
      `public/tokens.css` so every slot clears 3:1 against the card surface in
      its mode; re-run the palette validator (light + dark) — all checks PASS,
      no WARN. — 2026-07-27 verifier: both named moves confirmed against the DS
      source (`design_system/tokens/CSS/themes/dark.css:24` `--chart-1` L
      0.488 → `sites/leadcarvan/public/tokens.css:91` 0.55 **raised**;
      `themes/light.css:27` `--chart-4` L 0.828 → `tokens.css:89` 0.64
      **lowered**). OKLCH→sRGB re-implemented a 4th time and parsed from the
      real `tokens.css:86-95`: pre-fix `oklch(0.45 0.13 227.392)` reproduces the
      blocking FAIL (max in-gamut C **0.0872** vs declared 0.130; §13.2 →
      `#005f7f` C 0.091, `node scripts/validate_palette.js … --mode light
      --surface #f3f8ff` → `[FAIL] Chroma floor`, **exit 1**). Post-fix
      `tokens.css:88` `oklch(0.45 0.13 254)` is **in gamut** (max C 0.1433), so
      clip and §13.2 both emit `#13559b` — gate re-run on **4** palettes (light
      clip, light §13.2, dark clip, dark §13.2): **ALL CHECKS PASS, no WARN,
      exit 0** in every one. Per-slot WCAG vs surface all ≥ 3:1 under both
      reductions (min light 3.19 slot 4, dark 3.18 slot 1; slot 3 6.44 → 7.03).
      All ten `--color-chart-*-on-*` inks (`:96-105`) recomputed and match.
      Surfaces re-resolved independently: light `tokens.css:506` → `:130`
      `color-mix(#eff6ff 76%, #fff)` = **`#f3f8ff`**; dark `:416` → `:148` =
      **`#1d1f25`**; and the **`:root` default block (opens `:20`)** pairs the
      *dark* ramp (`:322`) with `--lead-auth-surface-soft` → dark (`:167`), so
      no scope pairs a ramp against the opposite-mode surface.
      `--lead-site-chart-3` is defined only at `:322` / `:435` / `:525`.
      Boundaries: `launch/boundaries.yml` `sites-are-standalone` (`:44-50`) —
      `charts.astro:19-22` imports are site-local only; `tokens.css` is plain
      CSS with no import. Not claimed: rendered-page proof (see rebuild row).
- [x] 2. Line chart: replace 24 per-point hit circles with 12 month-band hits +
      a snapping crosshair hairline; one tooltip lists both series at that month.
- [x] 3. Tooltip: clamp to viewport edges; anchor bar tooltips to the bar's
      data-end (not the top of the full-column hit rect).
- [x] 4. Stacked bar: always-on inline % labels in each segment (all ≥ 20% wide)
      — `sites/leadcarvan/src/pages/charts.astro:445-454` (the
      `<text class="chartsg-seg-label">{seg.pct}%</text>` is unconditional, no
      `&&` guard), `:87-91` (`STACK_ROWS` min part = 20).
- [x] 5. forced-colors/print: `forced-color-adjust` so legend/palette swatches
      keep their color; texture (45°/135°) overlay variant for stacked segments.
- [x] 6. Stat tiles: delta color driven by tone (`good` vs `bad`), demo a danger
      delta tile so the reference shows the negative case —
      `sites/leadcarvan/src/pages/charts.astro:38-43` (`STAT_TILES` carry
      `tone`; "No-show rate" at `:42` is `dir: up` / `tone: bad`, the danger
      demo), `:238` (tone-keyed class), `:754-760`
      (`--lead-site-success` / `--lead-site-danger`).
- [x] Rebuild `sites/leadcarvan` (dist = live deploy) and verify the built page.
      Evidence 2026-07-31: `env ASTRO_TELEMETRY_DISABLED=1 BUN_INSTALL=/tmp/bun
      BUN_TMPDIR=/tmp NODE_OPTIONS=--max-old-space-size=4096 timeout 420 bun run
      --cwd sites/leadcarvan build` passed and emitted 144 static pages,
      including `/charts.html`; `dist/tokens.css` now carries
      `--color-chart-light-3: oklch(0.45 0.13 254)`. Static readback via
      `python3 -m http.server 4390 --bind 127.0.0.1` returned `200` for
      `http://127.0.0.1:4390/charts.html` and loaded `tokens.css`,
      `styles.css`, `motion.css`, `_astro/charts.*.css`, `_astro/chrome.*.css`,
      the font, `site-config.js`, `app.js`, `content-engine.js`, logo, and
      analytics asset. Screenshots captured with Playwright:
      `/tmp/leadcaravan-charts-desktop.png` at 1440x1200 and
      `/tmp/leadcaravan-charts-mobile.png` at 390x1100. Static-server caveat:
      `/charts` 404s under plain `http.server` because it does not implement the
      nginx clean-URL `try_files` fallback, and the analytics POST returns 501
      because no backend is mounted behind the static artifact.

## 2026-07-31 polish pass

- [x] Improve the `/charts` first-screen hierarchy with a stronger reference
      contract panel while preserving existing token and accessibility claims.
- [x] Make each chart specimen card easier to scan with compact headers,
      evidence metadata, and mobile-safe figure framing.
- [x] Verify the source/build/browser result and record remaining proof gaps
      honestly. Evidence 2026-07-31: `charts.astro` now has the
      `chartsg-hero-grid`, `chartsg-proof-panel`, `chartsg-card-head`,
      `chartsg-card-meta`, and mobile figure-frame rules; `rg -n "charre"`
      found no source or built typo; `rg -n "[[:blank:]]$"` found no trailing
      whitespace in `charts.astro` or this checklist; `rg -n "@import"
      sites/leadcarvan/public` found comment-only mentions, no live stylesheet
      import.

## Verification run — 2026-07-27

Re-checked every row against current source. **Rows 1–6 needed no new source
edit** — the 2026-07-21 implementation is present and holds; this pass supplies
the missing evidence.

### Surfaces (resolved, not assumed)

`.chartsg-figure` sits inside `.service-card`, whose `background` is
`var(--lead-site-card-surface)` (`public/styles.css:2372-2378`); the palette
swatch tiles and stat tiles use the same token
(`src/pages/charts.astro:700`, `:731`). Resolved per mode in
`public/tokens.css`: light block `:485` → `--lead-auth-light-surface-soft`
(`:109`) = **`#f3f8ff`**; dark block `:395` → `--lead-auth-dark-surface-soft`
(`:127`) = **`#1d1f25`** (the default `:root` at `:267` → `:200` also resolves
dark). One surface per mode, so one validator run per mode.

### Row 1 — palette validator (light + dark)

Ramps are declared in OKLCH (`public/tokens.css:67-76`), so each slot was
converted to sRGB twice, independently, before validating: (a) per-channel
**clip**, which is what Chrome/Firefox emit for an out-of-gamut `oklch()` in an
sRGB context and what the 2026-07-21 snap was made against, and (b) the strict
**CSS Color 4 §13.2 gamut map** (JND-0.02 chroma reduction). Derivation (a)
reproduces the scout's hexes exactly, and both derivations independently
recompute all ten committed `--color-chart-*-on-*` knockout inks
(`:80-89`) to the values already in the file.

`node scripts/validate_palette.js "<hexes>" --mode <mode> --surface <surface>`
(dataviz skill, default adjacent pairlist — these figures assign fixed slots,
so `--pairs all` does not apply):

| Mode | Palette (clip derivation) | Result |
| --- | --- | --- |
| light, surface `#f3f8ff` | `#f54900,#009689,#00608d,#ae8522,#864900` | **ALL CHECKS PASS**, exit 0 — "Contrast vs surface: all 5 >= 3:1", worst adjacent CVD ΔE 14.8 protan, normal-vision floor 17.0 |
| dark, surface `#1d1f25` | `#255dfc,#00ae6f,#d57400,#ad46ff,#ff2056` | **ALL CHECKS PASS**, exit 0 — "Contrast vs surface: all 5 >= 3:1", worst adjacent CVD ΔE 9.4 deutan (above the 8.0 target), normal-vision floor 23.8 |

The validator prints only the pass verdict for contrast, not per-slot ratios.
Those were computed separately with the same WCAG formula in the conversion
helper, and are recorded here for margin: light 3.37 / 3.44 / 6.63 / **3.19** /
6.63; dark **3.17** / 5.66 / 4.92 / 4.00 / 4.39. The two tightest slots (light 4
at 3.19, dark 1 at 3.17) are the two the row asked to re-snap.

No WARN and no relief obligation in either mode. The two tokens the row names
are in place: dark slot 1 raised to `oklch(0.55 0.243 264.376)` (`:72`) and
light slot 4 lowered to `oklch(0.64 0.12 84.429)` (`:70`).

Dark also passes under derivation (b) (`#245dfc,#00ad70,#cb7900,#ad46ff,#ff2056`
→ ALL CHECKS PASS, exit 0). **Known caveat, left as-is deliberately:** under
derivation (b) light slot 3 measures OKLCH C 0.095 against the 0.10 chroma
floor, because the sRGB gamut boundary at L 0.45 / h 227.392 is only C 0.087.
Raising its L to buy chroma was tested and is strictly worse — at L 0.50 and
L 0.55 the chroma floor passes but the **normal-vision floor hard-FAILs**
against slot 2 `#009689` (ΔE 13.2 and 10.3, floor 15). L 0.45 is the optimum for
this hue; the row's stated gate (3:1 contrast, validator PASS with no WARN) is
met, and no token edit was made.

### Rows 2–6 — source evidence (`src/pages/charts.astro`)

- **2.** Exactly 12 `.chartsg-hit` rects, one per month, from `MONTHS.map` at
  `:299-314`, spanning `lcBandX0`/`lcBandX1` (`:57-58`) and carrying
  `data-cross-x` + `data-anchor`. The 24 per-point `circle`s at `:280-288` are
  `.chartsg-dot` visual markers only — `grep -c 'chartsg-dot[^>]*data-tip'` = 0,
  and they carry no `tabindex`. One hairline `.chartsg-crosshair` (`:298`) driven
  by `setCrosshair()` (`:543-554`); one combined tip listing both series via
  `lcTip()` (`:59`).
- **3.** `show()` (`:556-571`) clamps the tooltip centre with `EDGE = 8` against
  `window.innerWidth` (`:566`) and flips below the mark when there is no room
  above (`:567-570`, `.chartsg-tooltip--below` at `:1021-1023`). `anchorRect()`
  (`:535-539`) resolves `data-anchor`; the bar hit rects point at the bar `path`
  itself (`id={bc-bar-${i}}` `:352`, `data-anchor` `:367`), so the tip anchors to
  the rounded data-end, not the top of the full-column rect.
- **4.** Always-rendered `<text class="chartsg-seg-label">{seg.pct}%</text>`
  (`:445-454`) in per-slot knockout ink, styled at `:850-854`. Every part in
  `STACK_ROWS` (`:87-91`) is ≥ 20 (min = 20).
- **5.** `forced-color-adjust: none` on `.chartsg-figure svg`, `.chartsg-swatch`,
  `.chartsg-legend-swatch` (`:865-869`); `.chartsg-tex` is `display: none`
  (`:858-861`) and flips to `display: inline` under `@media (forced-colors:
  active)` (`:871-875`) and `@media print` (`:877-881`). 45°/135° `<pattern
  id="lcv-tex-N">` defs at `:404-416`, per-segment overlay rects at `:435-444`.
- **6.** `STAT_TILES` carry `tone` (`:38-43`); "No-show rate" (`:42`) is
  `dir: up` / `tone: bad` — the danger demo tile. Class is tone-keyed (`:238`)
  and mapped at `:754-760` to `--lead-site-success` / `--lead-site-danger`, both
  defined in all three theme blocks of `public/tokens.css`
  (`:286-287`, `:404-405`, `:494-495`).

### Rebuild row — NOT verified, deferred

Its gate is a *current* `sites/leadcarvan` build. No build was run in this pass
(parallel builds race on `dist/`; a single shared build runs at the end of the
wave). The existing `dist/charts.html` is **not** cited as proof of freshness.
It was read only to corroborate render arity — 12 `data-cross-x` hit rects
(14 matches incl. 2 script references), 24 `.chartsg-dot`, 9
`.chartsg-seg-label`, 1 `.chartsg-stat-delta--bad` — which is consistent with
rows 2/4/6 but proves nothing about build currency. Leave this row open until a
real build runs.

## Independent verification — 2026-07-27 (verifier)

Second pass by a different agent. The section above is the *claim*; this section
is what was independently re-derived and re-run. **Rows 2–6 confirmed and
flipped to `[x]`. Row 1 NOT flipped — see below. Rebuild row stays open.**

### Row 1 — DISPUTED (not flipped)

The OKLCH→sRGB conversion, the WCAG ratios and the ten knockout inks were
re-derived from scratch (independent implementation, no reuse of the scout's
helper) directly from `public/tokens.css:67-76`, and then fed to the *named*
gate, `scripts/validate_palette.js` from the dataviz skill:

| Palette fed to the validator | Verdict |
| --- | --- |
| light clip `#f54900,#009689,#00608d,#ae8522,#864900` @ `#f3f8ff` | ALL CHECKS PASS, **exit 0** |
| dark clip `#255dfc,#00ae6f,#d57400,#ad46ff,#ff2056` @ `#1d1f25` | ALL CHECKS PASS, **exit 0** |
| dark gamut-mapped `#255dfc,#00ad70,#cb7900,#ad46ff,#ff2056` @ `#1d1f25` | ALL CHECKS PASS, **exit 0** |
| light gamut-mapped `#f54a00,#009689,#005f84,#ae8522,#864900` @ `#f3f8ff` | **FAILED, exit 1** — `[FAIL] Chroma floor … [["#005f84",0.096]]` |

Everything the scout reported reproduces exactly: the hexes, all ten
`--color-chart-*-on-*` inks, and the per-slot ratios (light 3.37 / 3.44 /
6.44–6.63 / **3.19** / 6.63; dark **3.18** / 5.66–5.71 / 4.92–4.96 / 4.00 /
4.39). The **3:1 half of the row is confirmed under both derivations**, in both
modes, and the two token re-snaps the row names are in place. This is a narrow
dispute, not a rejection of the work.

The in-repo artifact this makes unverified is the header comment above the ramps
(`public/tokens.css:60-66`), which asserts the palette "passes ALL
categorical-palette checks with no relief obligation — lightness band, **chroma
floor**, adjacent-pair CVD dE, and >= 3:1 contrast". Under the gamut-mapped
derivation the chroma-floor half of that sentence is false. That comment is the
concrete thing to either re-earn or amend.

What blocks the flip is the row's *other* stated gate — "all checks PASS, no
WARN". `--color-chart-light-3: oklch(0.45 0.13 227.392)` is out of sRGB gamut:
max in-gamut chroma at that L/h was measured at **C 0.0872** against a declared
**0.130**. So the shipped color is renderer-dependent — clip gives `#00608d`
(PASS), the CSS Color 4 §13.2 gamut map gives `#005f84` (**FAIL**, chroma 0.096
vs the 0.10 floor). Nothing available here settles which one the deployed page
renders; that needs browser proof, which source review cannot supply. Under
"default to dispute when not clearly verifiable", the row stays open.

And this is **not a light-3 quirk** — the measured max in-gamut chroma says 3 of
5 light slots and 4 of 5 dark slots are declared past the sRGB boundary (light
1/2/3, dark 2/3/4/5). Which gamut-reduction the renderer applies is therefore a
palette-wide property, not one token's caveat, which is exactly why it wants
render proof rather than argument. Light slot 3 is simply the only slot where
the two derivations land on opposite sides of a check.

Note the scout's own escape analysis is confirmed as far as it goes — raising
light-3's L to buy chroma does break the normal-vision floor against slot 2 —
but that proves the *token can't be fixed by raising L*, not that the row's gate
is met. Closing this row wants either browser proof of the rendered hex or an
in-gamut re-snap of light-3 (hue shift, not L shift) that passes both
derivations.

### Rows 2–6 — CONFIRMED (flipped)

Re-read from `src/pages/charts.astro`; each check below is the falsifiable part,
not a grep count.

- **2** — the 12 `.chartsg-hit` band rects (`:299-314`) are emitted **after** the
  24 `.chartsg-dot` circles (`:280-288`) in DOM order, so they paint and receive
  pointer events on top; the dots carry no `data-tip` and no `tabindex`
  (`.chartsg-dot` rule at `:819-822` is stroke-only). Bands are keyboard-
  reachable (`tabindex="0"` `:308`). One `.chartsg-crosshair` (`:298`) moved by
  `setCrosshair()` (`:543-554`) off `data-cross-x`. `setCrosshair` only toggles
  `.is-active`, so the visibility rule was read rather than assumed:
  `.chartsg-crosshair` is `opacity: 0` by default (`:836-842`) and
  `.chartsg-crosshair.is-active` sets `opacity: 1` (`:844-846`) — the hairline
  really does appear on hover/focus and hide on exit.
- **3** — `show()` (`:556-571`) clamps with **both** bounds in one expression:
  `Math.max(EDGE + half, Math.min(window.innerWidth - EDGE - half, …))` (`:566`),
  plus the flip-below branch (`:567-570`). The bar hit `rect` has **no id of its
  own** and its `data-anchor` (`:367`) names the bar `path` id `bc-bar-${i}`
  (`:352`), which `anchorRect()` (`:535-539`) resolves — so the tip anchors to
  the rounded data-end.
- **4** — the `<text class="chartsg-seg-label">` (`:445-454`) is **unconditional**
  (no `&&` guard, unlike the bar's max-only value label at `:353`), and
  `.chartsg-seg-label` (`:850-854`) never hides it. `STACK_ROWS` (`:87-91`) min
  part = 20.
- **5** — the `<pattern id="lcv-tex-N">` defs (`:404-416`, `rotate(45)` / `(135)`)
  are **actually referenced**: the overlay rect's `fill` is the template
  expression `url(#lcv-tex-N)` (`:442`), not dead markup.
  `.chartsg-tex` is `display: none` (`:858-861`) and flips to `inline`
  under `@media (forced-colors: active)` (`:871-875`) and `@media print`
  (`:877-881`); `forced-color-adjust: none` covers `.chartsg-figure svg`,
  `.chartsg-swatch`, `.chartsg-legend-swatch` (`:865-869`).
- **6** — tone-keyed class (`:238`) → `:754-760` → `--lead-site-success` /
  `--lead-site-danger`. Both resolve in **all three** theme blocks, chased to
  concrete values (not just re-declared): `:494-495` → `:121-122` for light,
  `:404-405` → `:140-141` for dark, `:286-287` → `:158-159` for `:root`. The
  danger demo tile is "No-show rate" (`:42`, `dir: up` / `tone: bad`).

### Surfaces — re-resolved

`#f3f8ff` re-derived rather than accepted: `.chartsg-card` (`:663-665`) adds no
background, so the surface is `.service-card`'s `--lead-site-card-surface`
(`public/styles.css:2372-2378`) → light `:485` → `:109`
`color-mix(in srgb, #eff6ff 76%, #fff)` = **`#f3f8ff`**; dark `:395` → `:127`
= **`#1d1f25`**.

### Boundaries

`launch/boundaries.yml` was read (not assumed): the governing rule is
`sites-are-standalone`, which forbids `sites/**` from importing `apps/**`,
`services/**`, `platform/**`, `infra/**`. `charts.astro`'s only imports are
site-local (`:19-22` — `../layouts`, `../components`, `../lib/chrome`), so the
rule is satisfied; and this pass changed no source file at all, only this
Markdown checklist, so no import boundary is engaged either way.

## Row 1 — dispute resolved by re-snap — 2026-07-27 (third pass)

The verifier left row 1 open with a named escape: *"either browser proof of the
rendered hex or an in-gamut re-snap of light-3 (hue shift, not L shift) that
passes both derivations."* This pass took the second option, so the row no
longer needs render proof.

**The dispute, reproduced first.** OKLCH→sRGB was implemented a third time,
independently, and it reproduces the prior two passes exactly: the light clip
hexes, the light §13.2 hexes, all ten `--color-chart-*-on-*` knockout inks, the
per-slot contrast ratios (light 3.37 / 3.44 / 6.44 / 3.19 / 6.63; dark 3.18 /
5.71 / 4.96 / 4.00 / 4.39), and the measured ceiling **max in-gamut C 0.0872**
at L 0.45 / h 227.392 against the declared 0.130. Running the *named* gate on
the old gamut-mapped light palette reproduces the failure verbatim:
`[FAIL] Chroma floor  below floor (reads gray): [["#005f84",0.096]]`, exit 1.

**The fix** (`sites/leadcarvan/public/tokens.css:88` — cited as `:69` when this
pass was written, before its own 19-line comment block shifted the ramps down;
the ramps now sit at `:86-95` and the knockout inks at `:96-105`. Line numbers
in the three sections *above* likewise predate that shift):

```
- --color-chart-light-3: oklch(0.45 0.13 227.392);
+ --color-chart-light-3: oklch(0.45 0.13 254);
```

One variable moves. **L and C are unchanged**, so the lightness band and the
chroma the 2026-07-21 snap chose both survive; only the hue moves to where sRGB
can actually hold that chroma — max C at L 0.45 / h 254 is **0.1433** vs the
declared 0.130, a margin of 0.0133. Because the color is now *inside* sRGB,
there is nothing to gamut-reduce: clip and CSS Color 4 §13.2 emit the identical
`#13559b`, and **the renderer-dependence that blocked the row is gone rather
than argued away**. Contrast rises 6.44 → **7.03:1** and the normal-vision floor
17.1 → **17.7**. The scout's escape analysis is preserved in the token comment:
raising L was re-tested and still rejected (at h 227.392 sRGB only reaches C
0.10 above L ≈ 0.525, where the normal-vision floor hard-FAILs against slot 2).

**Gate re-run** — `node scripts/validate_palette.js` (dataviz skill), adjacent
pairlist, the surfaces re-resolved above:

| Palette | Verdict |
| --- | --- |
| light `#f54900,#009689,#13559b,#ae8522,#864900` @ `#f3f8ff` (clip **and** §13.2 — identical) | ALL CHECKS PASS, **exit 0** |
| dark clip `#255dfc,#00ae6f,#d57400,#ad46ff,#ff2056` @ `#1d1f25` (unchanged) | ALL CHECKS PASS, **exit 0** |
| dark §13.2 `#255dfc,#00ad70,#cb7900,#ad46ff,#ff2056` @ `#1d1f25` (unchanged) | ALL CHECKS PASS, **exit 0** |

No FAIL and no WARN in any row, so no relief obligation. **Every derivation of
every mode now passes**, which is the row's stated gate.

**Knockout ink re-checked, not assumed** (the token comment tells you to
recompute on re-snap): `#13559b` clears 7.50:1 on white vs 2.80:1 on black, so
`--color-chart-light-on-3` stays `#ffffff` — all ten inks unchanged.

**Blast radius.** `--color-chart-light-3` has exactly one consumer,
`--lead-site-chart-3` (`public/tokens.css:525`), and `--lead-site-chart-*` is
read only by `src/pages/charts.astro`. No hex or hue literal for this slot
exists anywhere else in `src/` or `public/` — the swatch tiles render the token,
they don't hardcode it. `public/tokens.css` re-parses clean (postcss `parse`
OK). The stale header comment the verifier nominated
(now `public/tokens.css:57-85`) — which asserted a chroma-floor pass that was false
under one derivation — is now both true and documented with the derivation it
was validated under.

**Still not claimed:** this is a token + validator result, not render proof. The
row's gate is the validator, which now passes under both derivations, so no
browser evidence is required for row 1. The **rebuild row stays open** — the new
hex is not in `dist/` until a real `sites/leadcarvan` build runs, and no build
was run in this pass (parallel builds race on `dist/`).

⚠️ **The rebuild is now required, not merely pending.** Before this pass the
rebuild row was open on a general freshness argument; it is now open on a
concrete, provable divergence: `dist/tokens.css` still carries
`oklch(0.45 0.13 227.392)` while source says `254`, so the built page renders a
*different colour* from source for chart slot 3. Until a `sites/leadcarvan`
build runs, `dist/` must not be read as evidence for any colour claim on this
page. If the wave's shared build is skipped or fails, this edit is the reason
that matters.

2026-07-31 update: superseded by the rebuild evidence at the top of this
checklist. `sites/leadcarvan/dist/tokens.css` now carries
`oklch(0.45 0.13 254)`, and `/charts.html` was browser-checked from built
`dist/`.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line 49: 6. Stat tiles: delta color driven by tone (`good` vs `bad`), demo a danger (missing path: sites/leadcarvan/src/pages/charts.astro:38-43)
- [ ] Recheck verifier Unknown for line 74: Improve the `/charts` first-screen hierarchy with a stronger reference (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 76: Make each chart specimen card easier to scan with compact headers, (no static path or code token evidence)
<!-- checklist-refresh:verification-follow-up:end -->
