#!/usr/bin/env bash
# Serve wa-aas.com (login / auth / onboarding / launchpad) from the host.
#
# WHY host-based: on the `cleanup/app-shell-structure` branch the public
# front-end app (apps/customer-success/Active/wa-aas) carries ABSOLUTE symlinks
# (libraries/, services/, scripts/) pointing at sibling docker-desktop checkout
# paths (e.g. .../61c89deb.../...). Those resolve on the host but NOT inside a
# single bind-mounted container, so the front-end subapp cannot run containerized
# here. We therefore run the two Next servers on the host and bridge the existing
# Cloudflare tunnel to them.
#
# Topology:
#   cloudflared (container, untouched)  ->  app-shell:3000 (Docker DNS on wa-aas_default)
#     -> wa-aas-app-shell-bridge (socat container, --restart unless-stopped)
#       -> host.docker.internal:3000  (HOST app-shell, this script)
#         -> 127.0.0.1:3013           (HOST front-end public subapp, this script; serves /login etc.)
#
# Auth pages (/login,/sign-in,/create-account,/forgot-password,/reset-password,
#   /verify-email,/confirm-email,/auth/callback) are proxied by the shell to the
#   front-end subapp (:3013). /onboarding and /launchpad are shell-native routes.
#
# CAVEAT: the backend (chat-gateway :8080) is DOWN and localhost:8080 is baked into
#   the build, so pages LOAD but auth submission / session checks won't work until
#   the backend is running. This survives logout/session-end but NOT a reboot
#   (no init-system supervision); re-run this script after a reboot.
set -euo pipefail

# 2026-07-04: repointed from the stale 030b4058 checkout to the live git HEAD checkout.
REPO="/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb26ef1bcee12cc58831a1ce399044af77485fb2bb2b895ed7a21e99e0"
LOG_DIR="$REPO/.agents/reports/evidence-and-runs/wa-aas-serve-logs"
mkdir -p "$LOG_DIR"

echo "Stopping anything on :3000 and :3013 ..."
fuser -k 3000/tcp 2>/dev/null || true
fuser -k 3013/tcp 2>/dev/null || true
sleep 1

echo "Starting front-end public subapp on 127.0.0.1:3013 ..."
# 2026-07-04: apps/customer-success/Active/wa-aas is gone; the public front-end
# package now lives at sites/wa-aas (its start script resolves the Next project
# to apps/front-end, production build at apps/front-end/.next).
setsid bash -c "cd '$REPO/sites/wa-aas' && \
  NODE_ENV=production APP_ENV=local FRONT_END_APP_BIND_HOST=127.0.0.1 \
  NEXT_PUBLIC_API_BASE_URL=http://localhost:8080 INTERNAL_API_BASE_URL=http://localhost:8080 \
  exec bun run start" </dev/null >"$LOG_DIR/front-end-3013.log" 2>&1 &

echo "Starting app shell on :3000 ..."
# 2026-07-04: post-restructure the Next project root is apps/app-shell-app/src/app
# (node_modules + next.config.ts live there; apps/app-shell-app/node_modules is gone,
# so the old direct `node node_modules/next/dist/bin/next` invocation fails with
# MODULE_NOT_FOUND). Start via the package's own script (run-next.mjs).
setsid bash -c "cd '$REPO/apps/app-shell-app/src/app' && \
  NODE_ENV=production APP_ENV=local PORT=3000 HOSTNAME=0.0.0.0 \
  NEXT_PUBLIC_API_BASE_URL=http://localhost:8080 INTERNAL_API_BASE_URL=http://localhost:8080 \
  exec bun --no-install run start" \
  </dev/null >>"$LOG_DIR/app-shell-3000.log" 2>&1 &

# Backend (chat-gateway :8080). Unsupervised like the Next servers; /launchpad's
# session check and every /backend/* API fail (500/502/proxyAlert=session_check_failed)
# without it. run.mjs no-ops if :8080 already serves, so safe to run unconditionally.
if ! curl -s -m 2 -o /dev/null http://127.0.0.1:8080/backend/session/check; then
  echo "Starting chat-gateway backend on :8080 ..."
  setsid bash -c "cd '$REPO/services/chat/chat-gateway' && exec bun run start" \
    </dev/null >>"$LOG_DIR/backend-8080.log" 2>&1 &
fi

echo "Launched. Logs in $LOG_DIR . Allow ~15s for both to become Ready."
echo "Verify:  curl -sS -o /dev/null -w '%{http_code}\\n' https://wa-aas.com/sign-in"

# Ensure the tunnel -> host bridge exists. cloudflared's ingress targets
# http://app-shell:3000 (Docker DNS on wa-aas_default); this socat container
# provides that alias and forwards to the host Next server. A `compose down`
# removes it (it is not in compose.yaml), which 502s wa-aas.com AND
# leadcaravan.com's /api/auth/* + app routes even when the host procs are fine.
if ! docker ps --format '{{.Names}}' | grep -q '^wa-aas-app-shell-bridge$'; then
  docker rm -f wa-aas-app-shell-bridge 2>/dev/null || true
  echo "Recreating wa-aas-app-shell-bridge (app-shell alias -> host :3000) ..."
  # tcp4 is required: host.docker.internal also resolves to an IPv6 address that
  # is unreachable from the container, and plain tcp lets socat pick it -> EOF/502s.
  docker run -d --name wa-aas-app-shell-bridge --restart unless-stopped \
    --network wa-aas_default --network-alias app-shell \
    alpine/socat tcp4-listen:3000,fork,reuseaddr tcp4:host.docker.internal:3000
fi
