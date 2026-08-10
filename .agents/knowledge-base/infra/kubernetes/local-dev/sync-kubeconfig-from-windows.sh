#!/usr/bin/env bash
# Resync the WSL kubeconfig's docker-desktop entry from the Windows-side kubeconfig.
#
# Why this exists: Docker Desktop (kind mode) proxies the API server to a random
# 127.0.0.1 port that changes across Desktop restarts. Desktop reliably rewrites
# the Windows kubeconfig (C:\Users\<user>\.kube\config) and forwards the port into
# integrated WSL distros, but its rewrite of the WSL-side ~/.kube/config has been
# observed to go stale (stale port + stale kind certs after a cluster reset).
# When `kubectl get nodes` fails in WSL but Docker Desktop says Kubernetes is
# running, run this script.
#
# It replaces only the docker-desktop cluster/context/user entries in
# ~/.kube/config, preserving any other clusters.
set -euo pipefail

WIN_CONFIG=$(ls /mnt/c/Users/*/.kube/config 2>/dev/null | head -1)
if [[ -z "${WIN_CONFIG}" ]]; then
  echo "ERROR: no Windows kubeconfig found under /mnt/c/Users/*/.kube/config" >&2
  exit 1
fi

LOCAL_CONFIG="${HOME}/.kube/config"
mkdir -p "${HOME}/.kube"
touch "${LOCAL_CONFIG}"
cp "${LOCAL_CONFIG}" "${LOCAL_CONFIG}.bak"

# Drop the stale docker-desktop entries from the WSL config (ignore if absent).
kubectl config --kubeconfig "${LOCAL_CONFIG}" delete-context docker-desktop 2>/dev/null || true
kubectl config --kubeconfig "${LOCAL_CONFIG}" delete-cluster docker-desktop 2>/dev/null || true
kubectl config --kubeconfig "${LOCAL_CONFIG}" delete-user docker-desktop 2>/dev/null || true

# Merge the current docker-desktop entries in from the Windows config.
# First file in KUBECONFIG wins on conflicts; docker-desktop only exists in the
# Windows file at this point, so everything else is preserved as-is.
TMP=$(mktemp)
KUBECONFIG="${LOCAL_CONFIG}:${WIN_CONFIG}" kubectl config view --flatten > "${TMP}"
mv "${TMP}" "${LOCAL_CONFIG}"
chmod 600 "${LOCAL_CONFIG}"

kubectl config use-context docker-desktop >/dev/null
echo "Synced docker-desktop from ${WIN_CONFIG} (backup at ${LOCAL_CONFIG}.bak)"
kubectl get nodes
