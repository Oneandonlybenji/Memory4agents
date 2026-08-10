#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MANIFEST_PATH="${SCRIPT_DIR}/model-runner-shell.yaml"
KUBE_CONTEXT="${KUBE_CONTEXT:-docker-desktop}"
NAMESPACE="${NAMESPACE:-local-model-tools}"
DEPLOYMENT="${DEPLOYMENT:-model-runner-shell}"

usage() {
  cat <<'EOF'
Usage:
  model-runner-shell.sh up
  model-runner-shell.sh shell
  model-runner-shell.sh models
  model-runner-shell.sh prompt "your prompt"
  model-runner-shell.sh status
  model-runner-shell.sh down

Environment overrides:
  KUBE_CONTEXT   Kubernetes context to use. Default: docker-desktop
  NAMESPACE      Namespace to target. Default: local-model-tools
  DEPLOYMENT     Deployment to target. Default: model-runner-shell
  MODEL          Model id to use for prompt requests. Default: first installed model
EOF
}

require_kubectl() {
  if ! command -v kubectl >/dev/null 2>&1; then
    echo "kubectl is required." >&2
    exit 1
  fi
}

use_context() {
  kubectl config use-context "${KUBE_CONTEXT}" >/dev/null
}

apply_manifest() {
  kubectl apply -f "${MANIFEST_PATH}"
  kubectl -n "${NAMESPACE}" rollout status "deploy/${DEPLOYMENT}" --timeout=120s
}

pod_exec() {
  kubectl -n "${NAMESPACE}" exec "deploy/${DEPLOYMENT}" -- "$@"
}

pod_exec_stdin() {
  kubectl -n "${NAMESPACE}" exec -i "deploy/${DEPLOYMENT}" -- "$@"
}

pod_shell() {
  kubectl -n "${NAMESPACE}" exec -it "deploy/${DEPLOYMENT}" -- sh
}

list_models() {
  pod_exec curl -sS http://model-runner.docker.internal/engines/v1/models
}

detect_model() {
  if [[ -n "${MODEL:-}" ]]; then
    printf '%s\n' "${MODEL}"
    return
  fi

  local model
  model="$(
    list_models \
      | sed -n 's/.*"id":"\([^"]*\)".*/\1/p' \
      | head -n1
  )"

  if [[ -z "${model}" ]]; then
    echo "No installed Docker Model Runner models were detected." >&2
    exit 1
  fi

  printf '%s\n' "${model}"
}

run_prompt() {
  if [[ $# -lt 1 ]]; then
    echo "prompt requires a message." >&2
    exit 1
  fi

  local model prompt
  model="$(detect_model)"
  prompt="$1"

  pod_exec_stdin sh -lc "cat >/tmp/model-request.json && curl -sS http://model-runner.docker.internal/engines/v1/chat/completions -H 'Content-Type: application/json' --data-binary @/tmp/model-request.json" <<EOF
{"model":"${model}","messages":[{"role":"user","content":"${prompt//\"/\\\"}"}]}
EOF
}

show_status() {
  kubectl -n "${NAMESPACE}" get deploy,pods -o wide
}

delete_manifest() {
  kubectl delete -f "${MANIFEST_PATH}"
}

main() {
  require_kubectl

  local command="${1:-}"
  if [[ -z "${command}" ]]; then
    usage
    exit 1
  fi
  shift || true

  use_context

  case "${command}" in
    up)
      apply_manifest
      ;;
    shell)
      apply_manifest
      pod_shell
      ;;
    models)
      apply_manifest
      list_models
      ;;
    prompt)
      apply_manifest
      run_prompt "$@"
      ;;
    status)
      show_status
      ;;
    down)
      delete_manifest
      ;;
    *)
      usage
      exit 1
      ;;
  esac
}

main "$@"
