# SaaS page UX / conversion rubric

The deep rubric for the **UX/conversion lens** of `saas-page-review`. The other three lenses
defer to their own skills (`copywriting`, `hallmark` + `design-tokens`, `web-perf`); this file is
the net-new part — how to score an **in-app screen** (a CRM list, a finance dashboard, a settings
form), which is judged by *task success*, not first-impression appeal like a marketing page.

Score each item ✅ pass / ⚠️ weak / ❌ fail, always with the **element** and the **reason**.

## 1. Hierarchy & focus — "what is this page for?"

- **One primary job per screen.** State it in a sentence ("see and act on my open deals"). If the
  page tries to do three things equally, that's the finding.
- **The most important thing is the most prominent thing.** Visual weight (size, color, position,
  contrast) matches task priority. A primary action styled like a tertiary link is a ❌.
- **Scannable in 5 seconds.** A new user can locate the primary content and the primary action
  without reading every label. F/Z-pattern respected; no wall of equal-weight cards.
- **No clutter tax.** Every panel, badge, and control earns its place. Secondary/admin actions are
  demoted (overflow menu, secondary styling), not competing with the main flow.

## 2. The primary action — "what do I do next?"

- **Exactly one primary CTA** per screen, unambiguous and benefit/verb-labelled ("Create invoice",
  not "Submit" / "OK"). Competing primaries split intent — flag them.
- **Reachable without hunting** — above the fold or pinned; not buried below a long scroll.
- **State-aware** — disabled-with-reason when it can't fire (and the reason is shown), loading
  state on submit, success/failure feedback after. A button that silently does nothing is a ❌.

## 3. Friction in the flow — "what's in my way?"

- **Minimum steps to the goal.** Count the clicks/fields between landing and task-complete; each
  one is a drop-off point. Remove, default, or defer anything not strictly required *now*.
- **Forms:** sensible defaults, smart input types, inline validation (not on-submit-only), clear
  required-vs-optional, no asking for what the system already knows.
- **No dead ends.** Every path leads somewhere; "back" and "cancel" exist and work; the user is
  never stranded with no next move.
- **Forgiving.** Destructive actions confirm or are undoable; the user can recover from mistakes.

## 4. State coverage — "what about when there's no data / it's loading / it broke?"

This is where app pages fail and marketing-page rubrics say nothing. Check the **state matrix**:

| State | Pass looks like |
| --- | --- |
| **Empty** (no data yet) | Explains what goes here + a clear first action ("Add your first contact"). Not a blank panel or a raw "[]". |
| **Loading** | Skeleton or spinner with layout preserved (no content-shift jump). Perceived-fast. |
| **Partial / lazy** | Sections load independently; one slow widget doesn't block the page. |
| **Error** | Plain-language cause + a recovery action (retry / contact / go back). Not a stack trace or a silent fail. |
| **Long / overflow** | Long names, big numbers, many rows — truncate/wrap/paginate gracefully; no layout break. |
| **Permission-denied** | Tells the user *why* and what to do, not a blank or a crash. |

A page that only handles the happy path is ⚠️ at best regardless of how good the happy path is.

## 5. Trust, feedback & orientation

- **Always-visible system status** — the user knows where they are (breadcrumb/active nav), what's
  selected, what's saved vs unsaved, and that their last action registered.
- **Optimistic but honest feedback** — toasts/inline confirmations on success; never leave an
  action's outcome ambiguous.
- **Trust signals where stakes are high** — on billing/security/destructive screens: clear labels,
  confirmation, audit/timestamp info. No surprise charges or irreversible one-click traps.
- **Consistency** — controls, labels, and patterns match the rest of the app (and the design
  system). A bespoke one-off pattern is a finding unless justified.

## 6. Navigation & responsiveness

- **Findable** — the page is reachable from where users expect; nav reflects current location.
- **Responsive** — usable at narrow viewport (tables → cards/scroll, nav collapses, no horizontal
  scroll on primary content).
- **Dark mode** — renders correctly in dark mode (repo requirement); no invisible text, no
  hardcoded light-only colors.

## Scoring: impact × effort

Order the prioritized fix table by **impact, then ease**. Rough guide:

**Impact** — *High*: blocks/derails the primary task, breaks a state, or fails a11y. *Medium*:
adds friction or confusion but the task still completes. *Low*: polish, nice-to-have, taste.

**Effort** — *Low*: copy/label/token/spacing change, single file, no logic. *Medium*: component
or layout change, a few files, state handling. *High*: new component, data wiring, cross-module.

Tag each finding:
- **now** — High impact, Low/Med effort. Do this in the implement pass.
- **next** — High impact/High effort, or Med/Med. Do if in scope; else queue.
- **later** — Low impact. Note it; don't expand scope to chase it.

Bugs (broken, inaccessible, broken state) are **always `now`** regardless of effort — they're
regressions to fix, not improvements to weigh.

## Quick checklist (paste into the review)

```
HIERARCHY   [ ] one job  [ ] primary thing most prominent  [ ] 5-sec scannable  [ ] no clutter
ACTION      [ ] one primary CTA  [ ] verb-labelled  [ ] reachable  [ ] state-aware
FRICTION    [ ] min steps  [ ] form defaults+inline-validation  [ ] no dead ends  [ ] forgiving
STATES      [ ] empty  [ ] loading  [ ] error  [ ] long/overflow  [ ] permission-denied
TRUST       [ ] status visible  [ ] action feedback  [ ] high-stakes guarded  [ ] consistent
NAV/RESP    [ ] findable  [ ] narrow-viewport ok  [ ] dark mode ok
```
