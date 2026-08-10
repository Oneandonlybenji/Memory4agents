# Server Launcher — Log UX Strategy

**App:** `server-launcher/src/app` (Electron + vanilla HTML/JS renderer)
**Date:** 2026-06-13
**Status:** Slices 1–4 + a follow-up polish pass implemented and **verified live** (real
Chromium screenshot via a throwaway Electron harness — a display exists under WSLg), plus
31 tests / 149 assertions, check-types, and build all green. Full virtualization + a few
slice-4 sub-items remain deferred (see notes). See "Suggested sequencing" + "Polish pass".

> **Framing:** Logs *already* stream to the UI today. The Electron main process pipes
> child `stdout`/`stderr` line-by-line over IPC (`launcher:log`), the renderer appends
> color-coded rows and auto-scrolls. This document is about making that **existing**
> experience genuinely good for a multi-service dev firehose — not about adding logging.

---

## 1. What exists today (grounded in the code)

| Concern | Current behavior | Where |
| --- | --- | --- |
| Capture | `spawn("bun run dev …")` → `stdout`/`stderr` `data` events, split on `\n`, trimmed, empty lines dropped | `main.ts:528–529`, `appendLog` `main.ts:265–291` |
| Transport | One IPC event per line: `launcher:log`; full snapshot via `launcher:get-state` | `main.ts:289`, `preload.cjs`, `renderer.js:238–242` |
| Model | `LogEntry { id, source, message, time }`; `source ∈ system \| stdout \| stderr` | `launcher-core.ts:6,18` |
| Buffer | In-memory cap **300** (oldest shifted out); full history only in the log file | `main.ts:57,286` |
| File | `…/logs/server-launcher-<ISO>.log`, `[HH:MM:SS] source: message` | `main.ts:242–263` |
| Render | Flat list, CSS grid `time | source | message`, color by source (stderr=red, system=blue) | `renderer.js:99–118`, `styles.css:520–546` |
| Scroll | **Always** `scrollTop = scrollHeight` on every new line | `renderer.js:117` |
| Errors | Regex parse of known failure lines → "Launch Issues" block | `launch-failure.ts`, `renderer.js:156–180` |
| Runner | Each concurrent `bun run <script>` gets its own `.run-log` card (cap 400) | `renderer.js:471–542` |
| A11y | `<div class="logs" aria-live="polite">` — announces *every* line | `index.html:94` |

**Two assumptions verified against a real captured log** (`logs/server-launcher-2026-06-13T12-19-51-169Z.log`):

- **ANSI color codes are NOT a problem.** Zero escape sequences in the file — `spawn()`
  gives the child a pipe, not a TTY, so turbo/bun/next auto-disable color. *(Keep a
  defensive strip as a footnote, not a feature.)*
- **`stderr ≠ error`.** Normal output lands on stderr constantly — `docker compose`
  container status, "Marked stale Next lock…" cleanup. Coloring all stderr red is
  actively misleading.
- **Service attribution exists but is messy.** Many lines carry a turbo/concurrently
  prefix like `[start backend dependencies] …`, but the label is a **free-form task
  name**, not a stable service id — and banner/orchestrator lines (`Dev request`,
  `[1/3] prepare critical…`) have **no** prefix at all.

---

## 2. The core problem

A `full`/`all-apps` launch runs **11 managed units** (app-shell + 9 app surfaces +
backend) concatenated into **one interleaved stream**, color-coded only by the
misleading stdout/stderr split, capped at 300 lines, that **yanks you to the bottom on
every line so you can't read anything while it streams**. When something breaks, the
user's only real tool is "Open Log" (hand off to an external editor).

The UX goal: **answer "is it up, which service, and what went wrong?" without leaving
the window.**

---

## 3. Prioritized strategy

Ranked by leverage, not enumerated. P0 is where "great UX" actually comes from.

### P0 — Tame the firehose (highest leverage)

1. **Service attribution + per-service filter.** Parse the leading `[label]` prefix into
   a `unit` field; lines with no prefix → `orchestrator`. Render a chip/tab bar of active
   units with live line counts; clicking filters the stream. This is the single biggest
   win — it turns one wall of text into "show me app-shell" / "show me backend".
   - *Reuse precedent:* the runner already models per-stream logs as separate cards
     (`renderer.js:471–542`). Per-unit views are the same idea applied to one process's
     sub-streams — reuse the pattern, don't invent one.

2. **Break the forced auto-scroll.** Stick-to-bottom only when the user is already at the
   bottom; if they scroll up, stop following and show a "↓ N new lines / Jump to latest"
   pill. This is the difference between "readable" and "unusable while streaming," and
   it's a ~15-line change to `renderer.js:117`.

3. **Search / filter-as-you-type with highlight.** A text box that filters (or
   highlights + count + next/prev) across the buffer. Combine with the unit filter.

4. **Real level classification — stop trusting stdout/stderr for severity.** Derive a
   `level ∈ error | warn | info | debug` from content (`/\b(error|fail|fatal|exception)\b/i`,
   `/\bwarn/i`, …) rather than the pipe. Color by level; keep source as a secondary tag.
   Surface an **error/warn count** in the header and a "jump to next error" control —
   this connects the stream to the existing "Launch Issues" block
   (`launch-failure.ts`).

### P1 — Make it pleasant and trustworthy

5. **Raise the buffer cap *and* virtualize together.** At 300, naive DOM append is fine;
   virtualization is only worth it *because* we want more history (e.g. 5k in memory).
   Tie them: a windowed/virtual list (render only visible rows) backed by a larger
   ring buffer in main. Do **not** raise the cap without virtualization, and **don't**
   propose virtualization on its own.

6. **Copy affordances.** Copy-line on hover, copy-selection, "copy visible". Today only
   "copy failure summary" exists (`renderer.js:226`).

7. **Collapse / group multi-line blocks.** Stack traces and repeated identical lines
   ("Marked stale Next lock…" ×9) collapse to one row with a count + expander.

8. **Wrap toggle + density toggle.** Long absolute paths (every "stale lock" line) blow
   out the row; let the user choose wrap vs. truncate-with-tooltip.

### P2 — Polish

9. **Time affordances:** "+Ns since launch" relative timestamps; hover for absolute.
10. **A11y fix:** drop `aria-live="polite"` on the streaming container (it announces
    every line); make only the status pill + error count live regions.
11. **Persist UI prefs:** remember filter/level/wrap/follow choices (same `localStorage`
    pattern as the theme toggle, `renderer.js:613`).
12. **Defensive ANSI strip** on ingest (cheap insurance if a future child force-enables
    color).

---

## 4. Where the work lands (architecture)

The data model is the leverage point — most P0 items need richer entries, so do this
once, in main, and the renderer follows.

- **`launcher-core.ts`** — extend `LogEntry` with `unit: string` and
  `level: "error"|"warn"|"info"|"debug"`. Add a pure `classifyLine(rawLine)` →
  `{ unit, level, message }` (prefix strip + severity heuristic). **Pure + unit-tested**
  alongside the existing `launch-failure.test.ts` / `launcher-core.test.ts`.
- **`main.ts:appendLog`** — call `classifyLine`, populate the new fields, keep file format
  unchanged (append `unit`/`level` so files stay greppable). Optionally widen the ring
  buffer here for P1.
- **`renderer.js`** — the largest surface: chip bar, follow-mode, search, level colors,
  virtualization. Keep it vanilla (no framework — matches the app's deliberate
  isolation). Mirror the runner's per-stream card model for the unit views.
- **`styles.css:520–546`** — level-based colors replacing source-based; chip bar; new-lines
  pill.
- **No IPC contract break:** `launcher:log` still carries one entry; it just has two more
  fields. `get-state` snapshot unchanged in shape.

**Boundary note:** this is all inside `server-launcher/src/app` — no cross-module or
`services/**` imports, so it's clear of `launch/boundaries.yml`. Verify with the app-local
`test`/`check-types` plus `bun run check:repo-structure`.

---

## 5. Suggested sequencing

- **Slice 1 ✅ DONE (P0.1 + P0.2 + P0.4 data):** `classifyLogLine` in core (unit + level)
  with tests → richer entries → renderer colors by level + a unit chip filter + fixed
  auto-scroll (stick-to-bottom + jump-to-latest pill). `aria-live` spam removed.
- **Slice 2 ✅ DONE (P0.3 + P1.6):** search-as-you-type (filter across unit + message,
  match count, `<mark>` highlight) + copy affordances (toolbar "Copy visible" and
  per-line ⧉ via a new `launcher:copy-text` clipboard IPC). Per-line buttons gated out of
  tab order / pointer events while hidden.
- **Slice 3 ✅ DONE (P1.5, scoped down):** bounded ring buffer. The real defect was
  *unbounded* renderer growth (`logEntries` + DOM rows grew forever over a session); the
  fix is a bound, not virtualization. Raised the cap 300 → **5000** in both main and the
  renderer; renderer evicts oldest entries **and their DOM rows in lockstep** (`rowById`
  map), prunes `currentLogIds`, and keeps header/chip counts **cumulative** (`totalLogs`).
  **Full virtualization deliberately deferred** — Chromium handles a few-thousand simple
  rows fine; windowing only earns its complexity (and would force a single-line/no-wrap
  regression that fights Slice 4's wrap toggle) at *tens of thousands* of in-UI lines.
  Revisit only if the user explicitly needs massive in-UI scrollback (open question #2);
  the log file remains the system of record + "Open Log" exists.
- **Slice 4 ✅ DONE (partial, P1.7 / P2):** (a) **collapse consecutive duplicate lines**
  into one row with a `×N` badge — the rendered list is now a FIFO deque of groups, which
  also cleanly replaces slice 3's `rowById` eviction (a `×N` row survives until its last
  member ages out — covered by an eviction-through-group test). (b) **wrap toggle**
  (wrapped ↔ single-line/ellipsis) persisted to `localStorage`, mirroring the theme
  toggle. **Deferred (not done):** *stack-trace grouping* (folding consecutive *different*
  lines — collapse only folds identical ones), *density toggle*, *relative timestamps*
  (absolute time already shows), and *persisting active filter/search* (UX-risky — would
  hide logs confusingly on restart; display prefs like wrap are safe to persist, session
  filters are not).

### Polish pass (post-slice-4, all done + live-verified)

- **Collapse-key collision guard** — `sigFor` keys on `unit level message` (NUL
  delimiter) so distinct triples can't false-collapse; regression test added.
- **Debounced search** (~110ms, test-overridable) so per-keystroke full-DOM rerenders
  don't jank over a multi-thousand-line buffer. **Esc** clears the search.
- **Level filter** — the "N err · N warn" badge is a toggle that filters to error+warn
  only ("show me the problems"); composes with unit filter + search.
- **Colorblind-safe severity** — error/warn rows carry an `ERR`/`WRN` text tag, not color
  alone.
- **Runner cards upgraded** — `appendRunLog` (lint/test/build output) now level-colors
  rows + shows the `ERR`/`WRN` tag, instead of the old source-only coloring. Removed the
  now-dead `.log-stderr`/`.log-system` CSS.
- **Skipped, with reason:** copy-all-N on a collapsed row (members are identical by
  definition — one line is the right copy); next/prev match nav (search *filters*, so all
  matches are already the only visible rows); "clear logs" button (low value; cumulative
  counts + "Open Log" cover it).

**Live verification still owed for slices 1–2** (needs a display, `bun run launcher:dev`):
chips filter + counts; scroll-up pauses follow + pill; error/warn coloring on a real
failing launch; long unit-name ellipsis; search filter/highlight/count feel; `<mark>`
contrast on the dark terminal; per-line copy reveal-on-hover + paste.

Each slice is independently shippable and leaves the IPC contract intact.

## 6. Open questions for the user

1. Is one-window filtering enough, or do you want **per-service tabs/panes** (closer to
   `docker compose` / a process-manager TUI)?
2. How much in-UI history matters vs. "Open Log" for deep dives? (Drives the P1.5 cap.)
3. Worth surfacing **delivery-check / port status inline** in the log header (it already
   exists as a separate panel), or keep them separate?
