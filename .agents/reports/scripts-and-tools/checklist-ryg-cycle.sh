#!/usr/bin/env bash
# checklist-ryg-cycle.sh — 24/7 plan+report driver for the Checklist RYG index.
#
# One entrypoint, four cadences. Each cadence refreshes the RYG index off the
# checklists, runs the forecasting tools, and writes a dated digest. It is
# PLAN + REPORT ONLY — it never edits product code, commits, or merges. The
# heavy execution coordinators (checklists:daily:spawn / checklists:claude) are
# spawned separately, on the local host, and only when --execute is passed.
#
# Usage:
#   .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh continuous   # every 3h
#   .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh daily
#   .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh weekly
#   .agents/reports/scripts-and-tools/checklist-ryg-cycle.sh monthly
#
# Flags:
#   --execute   also spawn local execution terminals (host-only; ignored in cloud)
#   --archive   allow the refresh to archive fully-complete checklists
#
# Exit non-zero if the RYG refresh itself fails (the index is the foundation);
# forecast steps are best-effort and logged but do not abort the cycle.
set -uo pipefail

MODE="${1:-continuous}"
shift || true
EXECUTE=0
ARCHIVE=0
for arg in "$@"; do
  case "$arg" in
    --execute) EXECUTE=1 ;;
    --archive) ARCHIVE=1 ;;
  esac
done

# Resolve repo root from this script's location (.agents/reports/scripts-and-tools/ -> repo root).
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
cd "$ROOT"

REPORT_DIR="$ROOT/.agents/Scrolls/reports"
DIGEST="$REPORT_DIR/ryg-cycle-digest.md"
RYG_INDEX="$ROOT/.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md"
STAMP="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
mkdir -p "$REPORT_DIR"

log()  { printf '%s\n' "$*"; }
note() { printf -- '- %s\n' "$*" >>"$DIGEST"; }

run() { # run <label> <cmd...>  — best-effort, captures status into the digest
  local label="$1"; shift
  if "$@" >/tmp/ryg-step.out 2>&1; then
    note "✅ ${label}"
  else
    note "⚠️ ${label} failed (exit $?) — see log"
    log "[$label] FAILED:"; tail -5 /tmp/ryg-step.out
  fi
}

log "== RYG cycle: ${MODE} @ ${STAMP} (execute=${EXECUTE} archive=${ARCHIVE}) =="
{
  printf '\n## %s cycle — %s\n\n' "$MODE" "$STAMP"
} >>"$DIGEST"

# ---- 1. Refresh the RYG index (the foundation — abort the cycle if it breaks).
REFRESH_ARGS=()
[ "$ARCHIVE" = 1 ] && REFRESH_ARGS+=(-- --archive-complete)
if bun run checklists:refresh "${REFRESH_ARGS[@]}" >/tmp/ryg-refresh.out 2>&1; then
  note "✅ checklists:refresh${ARCHIVE:+ (archive)}"
else
  note "❌ checklists:refresh FAILED — cycle aborted"
  log "RYG refresh failed:"; tail -20 /tmp/ryg-refresh.out
  exit 1
fi

# ---- 2. Forecast + plan, weighted by cadence horizon.
case "$MODE" in
  continuous)
    run "forecast:tasks (next_day)" bun run checklists:forecast:tasks -- --horizon next_day --limit 20 --write
    run "forecast:work"             bun run checklists:forecast:work  -- --horizon next_day --write
    ;;
  daily)
    run "memory:refresh"            bun run memory:refresh
    run "forecast:tasks (week)"     bun run checklists:forecast:tasks -- --horizon week --limit 40 --write
    run "forecast:work"             bun run checklists:forecast:work  -- --horizon week --write
    run "daily execution plan"      bun run checklists:daily:write
    ;;
  weekly)
    run "checklists:verify"         bun run checklists:verify
    run "forecast:tasks (2wk)"      bun run checklists:forecast:tasks -- --horizon two_weeks --limit 60 --write
    run "forecast:work"             bun run checklists:forecast:work  -- --horizon two_weeks --write
    ;;
  monthly)
    run "memory:refresh"            bun run memory:refresh
    run "forecast:tasks (quarter)"  bun run checklists:forecast:tasks -- --horizon quarter --limit 80 --write
    run "forecast:work"             bun run checklists:forecast:work  -- --horizon quarter --write
    ;;
  *)
    log "Unknown mode: $MODE (use continuous|daily|weekly|monthly)"; exit 2 ;;
esac

# ---- 3. Optional local execution (host-only; spawns terminals).
if [ "$EXECUTE" = 1 ]; then
  case "$MODE" in
    continuous|daily) run "spawn execution terminals" bun run checklists:claude ;;
    *) note "ℹ️ execution skipped for ${MODE} (plan/report cadence)" ;;
  esac
else
  note "ℹ️ plan+report only (no execution this cycle)"
fi

# ---- 4. RYG headline into the digest (counts table from the index).
if [ -f "$RYG_INDEX" ]; then
  HEADLINE="$(grep -E '^\| (Green|Yellow|Red) +\|' "$RYG_INDEX" | sed 's/|/ /g' | awk '{printf "%s=%s ", $1, $2}')"
  note "📊 RYG: ${HEADLINE:-unavailable}"
fi
note "Reports: .agents/Scrolls/reports/ · Index: .agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md"
log "== RYG cycle ${MODE} complete =="
