#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_SCRIPT="${SCRIPT_DIR}/model-runner-shell.sh"

usage() {
  cat <<'EOF'
Usage:
  model-runner-coder.sh up
  model-runner-coder.sh shell
  model-runner-coder.sh models
  model-runner-coder.sh prompt "your coding prompt"
  model-runner-coder.sh status
  model-runner-coder.sh down

Behavior:
  - Prefers an installed coding model whose id matches /coder|code/i.
  - Pretty-prints JSON responses using jq when available, otherwise node.

Environment overrides:
  MODEL  Explicit model id to use instead of auto-detecting a coding model.
EOF
}

pretty_print_json() {
  if command -v jq >/dev/null 2>&1; then
    jq .
    return
  fi

  node -e 'let data=""; process.stdin.setEncoding("utf8"); process.stdin.on("data", (chunk) => data += chunk); process.stdin.on("end", () => console.log(JSON.stringify(JSON.parse(data), null, 2)));'
}

extract_json() {
  awk 'BEGIN { printing = 0 } /^[[:space:]]*[{[]/ { printing = 1 } printing { print }'
}

raw_models() {
  "${BASE_SCRIPT}" models | extract_json
}

detect_coding_model() {
  if [[ -n "${MODEL:-}" ]]; then
    printf '%s\n' "${MODEL}"
    return
  fi

  local model
  model="$(
    raw_models \
      | node -e 'let data=""; process.stdin.setEncoding("utf8"); process.stdin.on("data", (chunk) => data += chunk); process.stdin.on("end", () => { const ids = (JSON.parse(data).data || []).map((item) => item.id); const match = ids.find((id) => /coder|code/i.test(id)); if (match) process.stdout.write(match); });'
  )"

  if [[ -z "${model}" ]]; then
    echo "No coding model is installed in Docker Model Runner." >&2
    echo "Pull one first, for example: docker model pull ai/qwen2.5-coder" >&2
    exit 1
  fi

  printf '%s\n' "${model}"
}

run_models() {
  raw_models | pretty_print_json
}

run_prompt() {
  if [[ $# -lt 1 ]]; then
    echo "prompt requires a message." >&2
    exit 1
  fi

  local model
  model="$(detect_coding_model)"
  MODEL="${model}" "${BASE_SCRIPT}" prompt "$1" | extract_json | pretty_print_json
}

main() {
  local command="${1:-}"
  if [[ -z "${command}" ]]; then
    usage
    exit 1
  fi
  shift || true

  case "${command}" in
    up|shell|status|down)
      "${BASE_SCRIPT}" "${command}" "$@"
      ;;
    models)
      run_models
      ;;
    prompt)
      run_prompt "$@"
      ;;
    *)
      usage
      exit 1
      ;;
  esac
}

main "$@"
