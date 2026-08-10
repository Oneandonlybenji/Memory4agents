---
status: active
source-report: .agents/reports/evidence-and-runs/CHAT_RUNTIME_PROOF_2026-06-25.md
source-basename: CHAT_RUNTIME_PROOF_2026-06-25.md
category: evidence-and-runs
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CHAT_RUNTIME_PROOF_2026_06_25_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CHAT_RUNTIME_PROOF_2026_06_25 — execution checklist

Source report: `CHAT_RUNTIME_PROOF_2026-06-25.md` (`.agents/reports/evidence-and-runs/CHAT_RUNTIME_PROOF_2026-06-25.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat Runtime + Public Route Proof — 2026-06-25 — sections: Local stack — confirmed up; Authenticated session; Unauthenticated facade probes (connectivity + session-gating) — all healthy, no 500/silent-fallback; Authenticated probes (session = test@test.com admin); Public route proof — COMPLETE; Open / blocked.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/SEARCH_PLATFORM_RUNTIME_DATABASE_PROOF_2026_07_16_CHECKLIST_2026-07-23.md` — 0/3 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/evidence-and-runs/CHAT_RUNTIME_PROOF_2026-06-25.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Local stack — confirmed up

- [ ] Assess & close: `docker ps`: `wa-aas-postgres` (healthy, 5432), `wa-aas-cold-postgres`, redis, minio, redpanda, cloudflared tunnels all Up.
- [ ] Assess & close: `:3000/chat` -> **200**; chat dev server also on `:3001`.
- [ ] Assess & close: Java backend on `:8080` (chat-gateway) — was healthy during the authenticated run below; later returned `000` under load while the P0 `next build` ran (transient).

### Phase 3 — Authenticated session

- [ ] Assess & close: Obtained a real session via `POST :3000/api/auth/login` (JSON `{email,password}`, `Origin: http://localhost:3000`) for local seed admin `test@test.com`. Backend set `wa_aas_session` + `__Host-wa_aas_csrf`/`wa_aas_csrf` cookies.
- [ ] Assess & close: Mutations require `x-csrf-token` header == `__Host-wa_aas_csrf` cookie (double-submit, `PRIMARY_CSRF_COOKIE_NAME` read first by the facade) AND `Origin: http://localhost:3001` (the facade derives `requestOrigin` from `request.nextUrl.origin`, which is the chat app's own port `:3001`, not the shell's `:3000`).
- [ ] Assess & close: Note: backend rotates the session token on responses; follow rotation with `curl -b jar -c jar` or the next request 307s to `/login?proxyAlert=session_check_failed`.

### Phase 4 — Public route proof — COMPLETE

- [ ] Assess & close: `https://leadcaravan.com/chat` -> **200**, final URL stays `/chat` (Cloudflare `cf-cache-status: DYNAMIC`, `server: cloudflare` — served, not a cached error/502).
- [ ] Assess & close: `https://leadcaravan.com/chat/` -> **200**.
- [ ] Assess & close: `launch/cloudflared/leadcaravan-legacy.yml`: `path: /chat` and `path: /chat/*` both -> `http://host.docker.internal:3000` (App Shell). Confirmed source routing matches the live 200.
- [ ] Assess & close: Unauthenticated public behavior = sign-in/session-required (matches local 401/redirect), not a Cloudflare/origin failure.

### Phase 5 — Open / blocked

- [ ] Assess & close: Final 2xx for **message send** and **attachment download**: the chat-gateway backend process (host process on `:8080`, unsupervised) **died under concurrent P0 `next build` load** and did not self-restart (nothing listening on `:8080`; `session/check` -> 502 afterward). Auth + CSRF + origin + route + the correct `content` body field are all proven for message send; the upload returned the download URL. Only a stable backend window is needed to capture the two final 2xx bodies — re-run after restarting chat-gateway. NOT restarted here (heavy/outward-facing on a live env; strong evidence already captured).
- [ ] Assess & close: **Correction to the source review/checklist:** the "production chat SQL root" is NOT `services/chat/db/chat` (that path does not exist anywhere in repo or git). Production chat migrations actually live — **untracked (`??`)** — at `services/chat/chat-gateway/src/main/resources/db/migration/chat/` (26 `V*.sql`). App-local source `apps/chat-app/db/chat-messaging` (18), generated pack `apps/chat-app/db/postgres-schema` (17), artifact mirror `libraries/artifacts/schema-packs/chat/postgres` (17) all confirmed. `bun run --cwd apps/chat-app/src/app schema:postgres` -> exit 0 (idempotent, 39 tables); chat-schema-smoke loads the pack into Postgres with the 4 core tables (`inboxes`, `channels`, `conversations`, `messages`) materializing. The untracked production migration root is a genuine handoff risk.
- [ ] Assess & close: **Ably token** returns 500 only because no local `ABLY_API_KEY` is set — environment config gap, distinct from chat source.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/evidence-and-runs/CHAT_RUNTIME_PROOF_2026-06-25.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
