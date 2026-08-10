---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md
source-basename: SECRET_ROTATION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/SECRET_ROTATION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SECRET_ROTATION — execution checklist

Source report: `SECRET_ROTATION.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Secret Rotation Runbook — sections: Integration Secret Encryption Key; Provider Credentials; Local Cleanup.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/cto-move-13-sops-secret-rotation-checklist.md` — 0/29 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Integration Secret Encryption Key

- [ ] Assess & close: Generate a new `CHAT_INTEGRATION_SECRETS_MASTER_KEY` in your secret store.
- [ ] Assess & close: Increment `CHAT_INTEGRATION_SECRETS_KEY_VERSION`, for example from `v1` to `v2`.
- [ ] Assess & close: Move the previous key into `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS` using
- [ ] Assess & close: Deploy the backend. On startup it decrypts legacy rows with previous keys and
- [ ] Assess & close: After confirming the backend has started cleanly and integration credentials

### Phase 3 — Provider Credentials

- [ ] Assess & close: OpenAI, Claude, Gemini, and other model provider API keys.
- [ ] Assess & close: Payment provider keys for Whop, Square, Paddle, Sezzle, and Authorize.Net.
- [ ] Assess & close: Messaging provider keys for Twilio, Mailgun, Slack, Discord, Teams, Telegram,
- [ ] Assess & close: Cloudflare API token and Origin CA private key if either was copied outside
- [ ] Assess & close: Linode database password if it was copied into local files or chat transcripts.

### Phase 4 — Local Cleanup

- [ ] Assess & close: Keep `scripts/deploy/deploy.local.sh` and service `.env` files ignored.
- [ ] Assess & close: Remove obsolete copies from shell history, temp files, screenshots, and notes.
- [ ] Assess & close: Prefer a password manager or secret manager as the source of truth.
- [ ] Assess & close: Re-run provisioning/deploy only from a machine that has the current secret set.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
