#!/usr/bin/env bash
# check-fable-pinning.sh
# Reports whether this repo's Claude Code config lets us pin Fable 5
# (model: fable / claude-fable-5) on specific subagents, and shows the
# current per-subagent model pin.
#
# Usage:
#   ./check-fable-pinning.sh                    # read-only report (default)
#   ./check-fable-pinning.sh --pin NAME [MODEL] # pin MODEL (default fable) on subagent NAME
#   ./check-fable-pinning.sh --unpin NAME       # remove the model: line from NAME
#
# Exit codes: 0 = Fable pinning is allowed, 1 = a config restriction blocks it.

set -euo pipefail

FABLE_ALIASES=("fable" "claude-fable-5")

repo_root="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$repo_root"

# Resolve the agents dir via the .claude/agents symlink (fall back to the
# canonical path so the check still works if .claude/ isn't present).
if [[ -e .claude/agents ]]; then
  agents_dir="$(cd "$(dirname "$(readlink -f .claude/agents)")" && pwd)/$(basename "$(readlink -f .claude/agents)")"
  agents_dir="$(readlink -f .claude/agents)"
else
  agents_dir="$repo_root/.agents/models/claude/agents"
fi

bold=$(tput bold 2>/dev/null || true); dim=$(tput dim 2>/dev/null || true)
red=$(tput setaf 1 2>/dev/null || true); grn=$(tput setaf 2 2>/dev/null || true)
ylw=$(tput setaf 3 2>/dev/null || true); rst=$(tput sgr0 2>/dev/null || true)

# --- Read the `model:` frontmatter value for one agent file (or "inherit") ---
frontmatter_model() {
  # Print the model value from the first YAML frontmatter block, else "inherit".
  awk '
    BEGIN { infm=0 }
    /^---[[:space:]]*$/ { fences++; if (fences==1){infm=1; next} else {exit} }
    infm && /^[[:space:]]*model[[:space:]]*:/ {
      sub(/^[[:space:]]*model[[:space:]]*:[[:space:]]*/, "")
      gsub(/[[:space:]]*#.*$/, ""); gsub(/^["'\'']|["'\'']$/, "")
      print; found=1; exit
    }
    END { if (!found) print "inherit" }
  ' "$1"
}

# --- Collect availableModels (if any) from project + user settings.json ---
# Returns the raw array contents on one line, or empty if unset.
settings_available_models() {
  local files=(".claude/settings.json" ".claude/settings.local.json" "$HOME/.claude/settings.json")
  for f in "${files[@]}"; do
    [[ -f "$f" ]] || continue
    if command -v jq >/dev/null 2>&1; then
      local v; v="$(jq -r 'try (.availableModels // empty) | @csv' "$f" 2>/dev/null || true)"
      [[ -n "$v" ]] && { echo "$v"; return; }
    else
      # jq-less fallback: grab the availableModels array text if present.
      if grep -q '"availableModels"' "$f" 2>/dev/null; then
        grep -A3 '"availableModels"' "$f" | tr -d '\n'
        return
      fi
    fi
  done
}

echo "${bold}== Fable subagent-pinning check ==${rst}"
echo "${dim}repo:${rst}        $repo_root"
echo "${dim}agents dir:${rst}  $agents_dir"
echo

# --- 1. Settings gate ------------------------------------------------------
gate_blocks=0
available="$(settings_available_models || true)"
if [[ -z "$available" ]]; then
  echo "${grn}✓${rst} No ${bold}availableModels${rst} restriction in any settings.json — model choice is unrestricted."
else
  echo "${dim}availableModels found:${rst} $available"
  hit=0
  for a in "${FABLE_ALIASES[@]}"; do
    [[ "$available" == *"$a"* ]] && hit=1
  done
  if [[ $hit -eq 1 ]]; then
    echo "${grn}✓${rst} availableModels includes a Fable id — pinning is permitted."
  else
    echo "${red}✗${rst} availableModels is set and does ${bold}not${rst} list fable/claude-fable-5 — this may block pinning."
    gate_blocks=1
  fi
fi
echo

# --- 2. Per-subagent current model pin ------------------------------------
echo "${bold}Current per-subagent model pin:${rst}"
shopt -s nullglob
files=("$agents_dir"/*.md)
if [[ ${#files[@]} -eq 0 ]]; then
  echo "  ${ylw}(no agent definition files found)${rst}"
else
  for f in "${files[@]}"; do
    name="$(basename "$f" .md)"
    m="$(frontmatter_model "$f")"
    case "$m" in
      fable|claude-fable-5) tag="${grn}[fable]${rst}" ;;
      inherit)              tag="${dim}[inherit]${rst}" ;;
      *)                    tag="[$m]" ;;
    esac
    printf "  %-22s %s\n" "$name" "$tag"
  done
fi
echo

# --- 3. Optional mutation helpers -----------------------------------------
action="${1:-}"; target="${2:-}"; pin_model="${3:-fable}"
if [[ "$action" == "--pin" || "$action" == "--unpin" ]]; then
  [[ -n "$target" ]] || { echo "${red}error:${rst} $action needs an agent name"; exit 2; }
  file="$agents_dir/$target.md"
  [[ -f "$file" ]] || { echo "${red}error:${rst} no agent file $file"; exit 2; }

  if [[ "$action" == "--pin" ]]; then
    if grep -qE '^[[:space:]]*model[[:space:]]*:' "$file"; then
      sed -i -E "s|^[[:space:]]*model[[:space:]]*:.*\$|model: ${pin_model}|" "$file"
    else
      # Insert `model: <pin_model>` right after the `name:` line inside frontmatter.
      sed -i -E "0,/^name[[:space:]]*:.*/s//&\\nmodel: ${pin_model}/" "$file"
    fi
    echo "${grn}pinned${rst} model: ${pin_model} on '$target' ($file)"
  else
    sed -i -E '/^[[:space:]]*model[[:space:]]*:.*$/d' "$file"
    echo "${grn}unpinned${rst} model from '$target' (now inherits)"
  fi
  echo "${dim}Tip: re-run with no args to see the updated table.${rst}"
fi

# --- Verdict ---------------------------------------------------------------
echo
if [[ $gate_blocks -eq 0 ]]; then
  echo "${bold}${grn}VERDICT:${rst} ${bold}Fable can be pinned per subagent.${rst}"
  echo "  Pin via frontmatter:  ${bold}model: fable${rst}  (or model: claude-fable-5)"
  echo "  Or use this script:   ${bold}$0 --pin <agent-name>${rst}"
  exit 0
else
  echo "${bold}${red}VERDICT:${rst} An availableModels restriction may block Fable pinning — widen it first."
  exit 1
fi
