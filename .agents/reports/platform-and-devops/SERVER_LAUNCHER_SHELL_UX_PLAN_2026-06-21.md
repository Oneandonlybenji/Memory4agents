# Server Launcher — Shell UX Plan

**App:** `server-launcher/src/app` (Electron 37 + vanilla HTML/JS renderer)
**Date:** 2026-06-21
**Status:** ✅ IMPLEMENTED 2026-06-21 — quick wins + tab cockpit shipped; stepper (#6) parked. See "Implementation outcome" at the bottom and the burn-down in `.agents/Scrolls/checklists/server-launcher-shell-ux-checklist-2026-06-21.md`.
**Scope:** The *shell-level* UX of the launcher window — layout, navigation, launch-status
clarity, hero density, and panel discoverability. **Out of scope:** the Logs panel internals,
which already have a dedicated, partially-implemented strategy in
[`SERVER_LAUNCHER_LOG_UX_STRATEGY.md`](./SERVER_LAUNCHER_LOG_UX_STRATEGY.md). This plan
references logs only as a *placement* concern (keep them visible during launch), not a
log-rendering concern.

**Related:**
[`SERVER_LAUNCHER_STATUS_REPORT.md`](./SERVER_LAUNCHER_STATUS_REPORT.md) ·
[`SERVER_LAUNCHER_LOG_UX_STRATEGY.md`](./SERVER_LAUNCHER_LOG_UX_STRATEGY.md) ·
cleanup checklist `.agents/Scrolls/checklists/server-launcher-cleanup-checklist-2026-06-17.md`

> **Framing:** the launcher is feature-rich and well-built. Every problem below is about
> *focus, placement, and discoverability* — not missing capability. The goal is to make the
> window feel like a single instrument for "launch the stack and watch it come up," with the
> power features (terminal, runner, domains, model usage) discoverable but out of the way
> until wanted.

---

## 1. What exists today (grounded in the code)

The renderer is a single **vertical flex column** (`styles.css:62` — `.app-shell { display:flex;
flex-direction:column }`) inside a **980×720** window (`main.ts` `BrowserWindow`, min 840×620).
Content is ~10 stacked panels in DOM/scroll order (`index.html`):

| # | Panel | `index.html` | Visibility | Notes |
| --- | --- | --- | --- | --- |
| 1 | Launch surface (hero) | 21–79 | always | profile, edit-profiles, open-browser, repo form, saved repos, Launch/Stop, 3 quick actions, status pill, status message, repo root, next-action |
| 2 | Included Apps | 82–88 | always | clickable app→port links |
| 3 | Delivery + Command + Issues | 90–105 | always | per-surface HTTP probe results, `X/N` summary, command echo, failure block |
| 4 | Environment Variables | 108–116 | always | key/value, applied next launch |
| 5 | Model Usage | 118–128 | `hidden` until data | revealed at `renderer.js:1416` |
| 6 | Sites & Domains | 130–144 | `hidden` until data | revealed at `renderer.js:1186` |
| 7 | Run Scripts + Runs | 146–169 | `hidden` until data | revealed at `renderer.js:1803` |
| 8 | Terminal | 171–212 | always | piped console + ⌘K palette |
| 9 | Logs | 214–241 | always | filter chips, search, wrap, copy, follow |
| — | Profile editor modal | 243–281 | on demand | CRUD over manifest profiles |

**Status is reported in four separate places:**
- the status **pill** in the title bar (`index.html:29`, `data-status` ∈ idle/launching/running/verifying/ready/failed/stopped),
- the **status-message** line (`index.html:75`),
- the **next-action** hint line (`index.html:78`, `aria-live=polite`),
- the **delivery summary** `X/N` inside panel 3 (`index.html:93`).

During an actual launch these are spread across the top panel *and* panel 3, which is below
the Apps panel.

---

## 2. Problems (the four prioritized this round)

### P1 — Scrolling during launch (highest impact)
The launcher exists to **start the stack and watch it come up**. The two surfaces you watch —
**Delivery progress** (panel 3) and **Logs** (panel 9) — are separated by Apps, Env, Model
Usage, Domains, Run Scripts, and Terminal. On a 720px window you press *Launch* at the top,
then scroll repeatedly during the one moment the tool is for. Launch controls and live output
are never co-visible.

### P2 — Panel discoverability + layout shift
Model Usage, Sites & Domains, and Run Scripts are `hidden` until their async data loads
(`renderer.js:1416 / 1186 / 1803`). Consequences:
- **Zero discoverability** — nothing tells the user these panels exist until they happen to populate.
- **Layout jumps** — panels pop into the scroll mid-session, shifting everything below them.
- **Non-determinism** — what you see depends on load timing.

### P3 — Status clarity
Four competing status signals (§1) in three different panels. There is no single focal
progress element. A user mid-launch has to triangulate "am I still building, verifying, or
done?" from the pill + message + next-action + `X/N`.

### P4 — Overloaded hero / primary action doesn't dominate
The launch surface (`index.html:21–79`) crams nine concerns into one grid. The **GitHub repo
URL form + saved-repos list** (`index.html:45–61`) sit directly above the Launch button and
visually compete with it — despite being **metadata-only** (the launcher does not clone; per
component README and `STATUS_REPORT`). The single most important control (Launch) shares
weight with secondary configuration.

---

## 3. Target shape

A **two-pane "cockpit" with a primary section nav**, so launch controls and live output are
co-visible and the power panels are one click away instead of a scroll away.

```
┌──────────────────────────────────────────────────────────────────────┐
│  WA-AAS · Server Launcher           [ Verifying 3/8 ]       ☾  (status) │  ← single status focal point
├───────────────┬──────────────────────────────────────────────────────┤
│  ▸ Launch      │   LIVE PANE (right) — follows selected section        │
│  ▸ Delivery 3/8│                                                       │
│  ▸ Run Scripts │   Launch:   profile · open-browser · [ Launch ][Stop] │
│  ▸ Terminal    │             ──────────────────────────────────────    │
│  ▸ Domains     │             progress stepper + Apps + Delivery        │
│  ▸ Model Usage │             ──────────────────────────────────────    │
│  ─────────────  │            Logs (always docked below, or split)      │
│  Env vars  ⚙   │                                                       │
└───────────────┴──────────────────────────────────────────────────────┘
```

Key idea: **Logs stay docked/visible** regardless of the selected left section (or are a
persistent bottom split), because logs are the universal "what's happening" surface. The left
rail is the menu that makes every panel discoverable (P2) and removes scrolling between
sections (P1). The header carries the **one** status element (P3). The hero shrinks to just
profile + open-browser + Launch/Stop (P4).

---

## 4. Recommendations by effort

### Quick wins (low risk, no structural rewrite) — do these first
1. **Consolidate status into one header block (P3).** Promote the status pill into a single
   launch-status element that shows phase + count: `Idle → Launching → Verifying 3/8 → Ready`.
   Keep `status-message`/`next-action` as a single secondary subtitle line beneath it. Drive it
   from the existing `data-status` states + delivery summary already computed in `renderer.js`.
   *No new state needed — just relocate and merge existing signals.*
2. **Make hidden panels discoverable + stop layout shift (P2).** Replace `hidden` on Model
   Usage / Domains / Run Scripts with **always-rendered collapsible `<details>`-style sections**
   that show a labeled header even when empty ("Sites & Domains — loading…", "Run Scripts —
   none configured"). The panel exists in the layout from first paint; only its body collapses.
   Eliminates pop-in jump and tells the user the feature exists.
3. **Declutter the hero (P4).** Move the GitHub repo URL form + saved-repos list out of the
   launch surface into a collapsed "Saved repos" disclosure (it's metadata-only, not part of the
   launch path). Leaves the hero as: profile select · open-browser toggle · Launch/Stop. Primary
   action now dominates.
4. **Keyboard shortcuts.** `⌘/Ctrl+↵` = Launch (when idle), `⌘/Ctrl+.` = Stop (when running),
   reuse existing ⌘K palette wiring. Cheap, big perceived-quality gain.

### Medium (the real fix for P1)
5. **Introduce a section nav + keep logs docked.** Add a left rail (or top tab strip) over the
   existing panels: `Launch · Delivery · Run Scripts · Terminal · Domains · Model Usage`, with
   **Env vars** as a settings affordance. Render the selected section in the main pane while the
   **Logs panel stays pinned** (bottom split or always-visible right column). This is the change
   that removes launch-time scrolling. Implementable without rewriting any panel internals — it's
   a layout container + show/hide-by-tab over the panels that already exist.
   - *Caveat:* this is a vanilla-JS renderer with no framework; the nav is hand-rolled show/hide
     + an `active-section` class. Keep it boring.

### Larger (polish, optional)
6. **Launch-progress stepper as the centerpiece while running.** `Preflight → Spawn →
   Verifying N/M → Ready`, with the Apps + Delivery grid folding into the stepper's "Verifying"
   step. Turns the cockpit into a guided sequence rather than a static dashboard. Build on top of
   #1 once the single status element exists.
7. **First-run / empty state.** Cold start currently shows `0` apps, `0/0` delivery, empty logs
   and terminal. Add a one-time "Pick a profile and press Launch" hint and collapse empty bodies.

---

## 5. Suggested sequencing

1. Quick wins #1–#4 (status merge, discoverable panels, hero declutter, shortcuts) — independent,
   each shippable alone, no layout rewrite. **Start here.**
2. Medium #5 (section nav + docked logs) — the structural payoff for P1; do after #1–#3 so the
   merged status + collapsible panels slot cleanly into the new container.
3. Larger #6–#7 — opportunistic polish once the cockpit exists.

## 6. Constraints / things to respect when implementing

- **Vanilla renderer, no framework.** `renderer.js` is ~2.5k lines of direct DOM wiring +
  `renderer.test.js` (~33k). Any restructure must keep the existing element IDs the tests and
  IPC handlers depend on, or update tests in lockstep.
- **Tokens exist** — `tokens.css` + `styles.css` already define spacing/elevation/corner tokens;
  reuse them, don't hand-roll new values.
- **Don't touch log internals here** — defer to `SERVER_LAUNCHER_LOG_UX_STRATEGY.md`; this plan
  only *relocates* the logs panel, it doesn't change how lines render.
- **Verify path:** `bun run --cwd server-launcher/src/app dev` for a live Electron pass (WSLg
  display exists), plus the renderer test suite and `check-types` per the component README. Note
  the live full/all-apps click-through is currently blocked by the local Flyway checksum issue
  flagged in `STATUS_REPORT.md` — UI-only changes can still be verified against a stubbed/`idle`
  state.

---

## 7. Open questions for the user

- **Nav style:** left rail vs. top tabs? (Left rail scales better to the panel count; top tabs
  feel lighter on a 980px-wide window.)
- **Logs placement:** persistent bottom split, or a right-hand column that's always visible? Bottom
  split preserves log line width; right column keeps it beside controls.
- **Scope of first pass:** ship the quick wins (#1–#4) standalone, or go straight to the section
  nav (#5)?

---

## Implementation outcome (2026-06-21)

All four prioritized items shipped in `server-launcher/src/app`. Files touched: `src/renderer/index.html`, `src/renderer/renderer.js`, `src/renderer/styles.css`, `README.md`.

| Item | What shipped | Where |
| --- | --- | --- |
| P3 status | One focal status block: pill shows phase + delivery count (`Verifying 3/8`, `Ready 8/8`), pulses while in flight | `statusPillLabel()` in `renderer.js`; `.status-pill` in `styles.css` |
| P4 declutter | Repo form + saved-repos list moved into a collapsed `<details>` "Saved repos" disclosure off the launch path | `index.html` `.repo-controls`, `styles.css` `.repo-summary` |
| Quick win | `Ctrl/⌘+Enter` launches, `Ctrl/⌘+.` stops (no-op while typing); button tooltips document them | global `keydown` in `renderer.js` |
| P1 + P2 tab cockpit | Logs relocated from 9th panel to directly under Delivery; Terminal / Run Scripts / Domains / Model Usage / Environment collapsed into one tabbed region (persisted active tab) | `index.html` `.section-tabs` + `.tab-pane`, `initSectionTabs()`, `.tab-pane:not(.pane-active)` in `styles.css` |
| P2 polish | `.panel-empty` placeholders for empty Apps / Delivery | `renderApps()` / `renderDelivery()` |
| #6 stepper | PARKED — status block already conveys phase + progress | — |

**Verification:** `bun run test` (62 pass), `bun run check-types`, and `bun run build` all green after each item. Visual proof captured via a throwaway Electron harness (real Chromium, `webContents.capturePage`, WSLg `:0`): idle, verifying (`Verifying 3/8`), Run Scripts tab, and a full-height layout shot — zero renderer errors. Harness was disposable and removed.

**Notes for the live pass:** the FakeElement test suite does not cover layout, so the screenshots are the real evidence here. The end-to-end Electron Launch/Stop proof against live services is still gated on the local Flyway checksum blocker tracked in `SERVER_LAUNCHER_STATUS_REPORT.md` — these changes are renderer-only and were verified against stubbed state.
