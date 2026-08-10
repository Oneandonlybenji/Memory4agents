# Checklist RYG — 24/7 Agent Strategy & Schedule

**Status:** Active · **Owner:** repo automation · **Authored:** 2026-06-13
**Mode:** Plan + Report only (no autonomous code changes) · **Runtime:** Both cloud + local

This is the operating strategy for running the checklist + forecasting toolchain
continuously off the **Checklist RYG index**, with agents, 24/7. It is deliberately
**plan-and-report**: every scheduled run refreshes the index, forecasts the next
best work, and writes a dated digest — but does **not** edit product code, commit,
or merge. Execution stays human-triggered (or host-only, opt-in via `--execute`).

---

## 1. The pieces (source of truth)

| Piece | Path / command | Role |
| --- | --- | --- |
| **RYG index** | `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` | The dashboard. Red/Yellow/Green over all checklists. |
| Refresh | `bun run checklists:refresh` | Regenerates the RYG index from live checklist state. `-- --archive-complete` archives finished ones. |
| Forecast tasks | `bun run checklists:forecast:tasks` | Ranks next high-value tasks off the index by `--horizon`. |
| Forecast work | `bun run checklists:forecast:work` | Builds a one-task work plan from the ranking. |
| Daily plan | `bun run checklists:daily:write` | Multi-model daily execution plan (token-budgeted). |
| Verify | `bun run checklists:verify` | Integrity check on checklist files. |
| Memory | `bun run memory:refresh` | Keeps `.agents/MEMORY.md` in sync with structure. |
| Execution (host-only) | `bun run checklists:claude` / `checklists:daily:spawn` | Reset/token-aware coordinators that spawn local terminals to *do* the work. |
| **Driver** | `.agents/reports/scripts-and-tools/checklist-ryg-cycle.sh <mode>` | One entrypoint that runs the right pipeline per cadence and writes the digest. |
| **Digest** | `.agents/Scrolls/reports/ryg-cycle-digest.md` | Append-only run history — what each cycle did + the RYG headline. |

> **Fix applied 2026-06-13:** `checklists:refresh` was crashing
> (`markdown.trimEnd is not a function` — `main()` consumed `buildChecklistIndex`'s
> `{ markdown, data }` object as a string). Destructured at
> `services/project-management/checklist-refresh/src/index.js:1410`. The whole
> strategy depends on this command, so it had to work first.

---

## 2. RYG → cadence mapping

The index already classifies and groups every checklist. The schedule maps each
band to a cadence and forecast horizon so attention matches volatility:

- 🔴 **Red** (never touched) → grouped into roadmap milestones M1–M5. Surfaced by
  the **weekly/monthly** strategic passes (longer horizons).
- 🟡 **Yellow** (in-flight) → "Roadmap 1 – active" (edited <7d) + 5 work categories.
  This is where the **continuous + daily** passes focus (short horizons).
- 🟢 **Green** (done) → archived. The **daily/monthly** `--archive` pass sweeps
  fully-complete checklists out of active.

Horizon weighting (from the forecaster): `next_day 45% · week 30% · two_weeks 18% · month 8% · quarter 2%`.

---

## 3. The schedule

Anchor timezone: **America/New_York**. All cadences run the driver script.

| Cadence | When | Driver call | What it does |
| --- | --- | --- | --- |
| **Continuous** | every **3 hours** | `checklist-ryg-cycle.sh continuous` | Refresh index → `next_day` task forecast → work plan → digest. Keeps the RYG dashboard always-fresh and a ready plan on hand. |
| **Daily** | 06:00 ET | `checklist-ryg-cycle.sh daily --archive` | Memory refresh → archive completed → `week` forecast → daily multi-model execution plan → digest. |
| **Weekly** | Mon 06:00 ET | `checklist-ryg-cycle.sh weekly` | `checklists:verify` → `two_weeks` forecast over Red milestones → weekly progress report. |
| **Monthly** | 1st 06:00 ET | `checklist-ryg-cycle.sh monthly --archive` | `quarter` strategic forecast → milestone re-prioritization → archive sweep → digest. |

Each cadence is a **superset of the lighter one's signal** but with a longer
horizon, so the cheap 3-hour loop keeps things current while the heavier passes
do verification, archiving, and strategic re-ranking.

---

## 4. Runtime — both, by design

**Cloud (always-on, `/schedule` cloud routines).** True 24/7 — runs even when the
laptop is off. Each routine runs refresh + forecast + digest in the cloud and is
**plan/report only**; it cannot spawn local terminals, so it never executes work.
This is the heartbeat that keeps the RYG index and forecasts current.

**Local (host, when up).** The same driver, but `--execute` is available so the
reset/token-aware coordinators (`checklists:claude`, up to 5 terminals; daily up
to 6) actually *do* the top-ranked work. Drive it from host cron or a `/loop`:

```cron
# crontab -e  (host, America/New_York)
0 */3 * * *   cd <REPO> && .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh continuous       >> /tmp/ryg.log 2>&1
0 6   * * *   cd <REPO> && .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh daily --archive  >> /tmp/ryg.log 2>&1
0 6   * * 1   cd <REPO> && .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh weekly           >> /tmp/ryg.log 2>&1
0 6   1 * *   cd <REPO> && .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh monthly --archive >> /tmp/ryg.log 2>&1
```

To let the host actually execute (not just plan), append `--execute` to the
continuous/daily lines. Cloud stays plan-only regardless.

---

## 5. Guardrails

- **Plan + report only by default.** No commits, no merges, no product-code edits
  in any scheduled run. Execution is opt-in (`--execute`) and host-only.
- **Refresh is the gate.** If `checklists:refresh` fails, the cycle aborts before
  forecasting — a stale index is never silently forecasted against.
- **Best-effort forecasts.** A failing forecast step is logged to the digest and
  the cycle continues; it never blocks the index refresh.
- **Append-only history.** Every run leaves a dated entry in the digest, so 24/7
  operation is auditable.
- **Token awareness.** `checklists:claude` reads usage/reset env and targets ~50%
  daily burn across the reset window; min 25k tokens/terminal, max 5.

---

## 6. Operating it

```bash
# one-shot, any cadence
.agents/reports/scripts-and-tools/checklist-ryg-cycle.sh continuous
.agents/reports/scripts-and-tools/checklist-ryg-cycle.sh daily --archive

# let the host execute the plan too
.agents/reports/scripts-and-tools/checklist-ryg-cycle.sh daily --execute

# read the latest state
tail -n 30 .agents/Scrolls/reports/ryg-cycle-digest.md
sed -n '1,40p' .agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md
```

Cloud routines are managed with the `/schedule` skill (list / pause / delete).
