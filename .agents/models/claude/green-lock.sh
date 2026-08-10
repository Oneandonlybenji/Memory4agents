#!/usr/bin/env bash
# green-lock.sh — atomic cross-terminal lock for /green swarms.
#
# Why: easy-wins / catch-up / focus run real code-writing swarms. Multiple terminals
# must not work the same checklist. The race-safe primitive is an atomic `mkdir`; a
# human-readable markdown ledger lives inside the lock dir for visibility ("updating
# markdown files"). A TTL lets a crashed terminal's lock be reclaimed.
#
# Timestamps come from `date` here (NOT from Workflow JS, where Date.now() throws),
# so the lock must be claimed/released from this shell layer or an agent's Bash call.
#
# Usage:
#   green-lock.sh claim   <checklist-path> [owner] [ttl_minutes]   # exit 0 = got it, 1 = held
#   green-lock.sh release <checklist-path>
#   green-lock.sh list
#   green-lock.sh reap                                             # drop expired locks
set -euo pipefail

LOCK_ROOT="${GREEN_LOCK_ROOT:-services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks}"
DEFAULT_TTL_MIN="${GREEN_LOCK_TTL_MIN:-120}"

now_epoch() { date +%s; }
keyfor() { printf '%s' "$1" | sed 's#\.md$##; s#[^A-Za-z0-9._-]#__#g'; }

cmd="${1:-}"; shift || true
case "$cmd" in
  claim)
    target="${1:?usage: claim <checklist-path> [owner] [ttl_min]}"
    owner="${2:-${GREEN_LOCK_OWNER:-$(hostname 2>/dev/null || echo host)-$$}}"
    ttl="${3:-$DEFAULT_TTL_MIN}"
    key="$(keyfor "$target")"; d="$LOCK_ROOT/$key.lock"
    mkdir -p "$LOCK_ROOT"
    # Reclaim a stale lock before attempting our own claim.
    if [ -d "$d" ] && [ -f "$d/claim.md" ]; then
      exp="$(awk '/^expires_epoch:/{print $2; exit}' "$d/claim.md" 2>/dev/null || true)"
      if [ -n "${exp:-}" ] && [ "$(now_epoch)" -gt "$exp" ]; then rm -rf "$d"; fi
    fi
    if mkdir "$d" 2>/dev/null; then            # <-- atomic winner-take-all
      n="$(now_epoch)"; exp="$((n + ttl * 60))"
      {
        echo "# Swarm lock"
        echo "target: $target"
        echo "owner: $owner"
        echo "started: $(date -u +%FT%TZ)"
        echo "expires: $(date -u -d "@$exp" +%FT%TZ 2>/dev/null || echo "+${ttl}m")"
        echo "started_epoch: $n"
        echo "expires_epoch: $exp"
        echo "ttl_minutes: $ttl"
      } > "$d/claim.md"
      echo "CLAIMED $target by $owner (ttl ${ttl}m)"
      exit 0
    fi
    held="$(awk '/^owner:/{ $1=""; sub(/^ /,""); print; exit }' "$d/claim.md" 2>/dev/null || echo unknown)"
    echo "LOCKED $target held by ${held:-unknown}"
    exit 1
    ;;
  release)
    target="${1:?usage: release <checklist-path>}"
    rm -rf "$LOCK_ROOT/$(keyfor "$target").lock"
    echo "RELEASED $target"
    ;;
  list)
    # NOTE: keyfor() preserves a leading "." for `.agents/...` targets, so most lock
    # dirs are DOTFILES. A "$LOCK_ROOT"/*.lock glob silently skips every one of them,
    # which previously made checklist locks invisible here and unreapable below.
    # Enumerate with find so hidden lock dirs are included.
    [ -d "$LOCK_ROOT" ] || { echo "(no active locks)"; exit 0; }
    found=0
    while IFS= read -r d; do
      [ -d "$d" ] || continue
      found=1
      echo "== $(basename "$d") =="; cat "$d/claim.md" 2>/dev/null; echo
    done <<EOF
$(find "$LOCK_ROOT" -maxdepth 1 -type d -name '*.lock' 2>/dev/null | sort)
EOF
    [ "$found" -eq 1 ] || echo "(no active locks)"
    ;;
  reap)
    [ -d "$LOCK_ROOT" ] || { echo "reap done"; exit 0; }
    while IFS= read -r d; do
      [ -d "$d" ] || continue
      exp="$(awk '/^expires_epoch:/{print $2; exit}' "$d/claim.md" 2>/dev/null || true)"
      if [ -n "${exp:-}" ] && [ "$(now_epoch)" -gt "$exp" ]; then rm -rf "$d"; echo "REAPED $(basename "$d")"; fi
    done <<EOF
$(find "$LOCK_ROOT" -maxdepth 1 -type d -name '*.lock' 2>/dev/null | sort)
EOF
    echo "reap done"
    ;;
  *)
    echo "usage: green-lock.sh {claim <path> [owner] [ttl_min] | release <path> | list | reap}" >&2
    exit 2
    ;;
esac
