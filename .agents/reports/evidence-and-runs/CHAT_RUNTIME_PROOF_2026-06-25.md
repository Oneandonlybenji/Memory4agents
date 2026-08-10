# Chat Runtime + Public Route Proof — 2026-06-25

Evidence for `.agents/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md` (P1 runtime + public route lanes).

Captured by live probing against the running local stack (app-shell `:3000`, chat app dev server `:3001`, chat-gateway Micronaut backend `:8080`, Postgres `wa-aas-postgres` `:5432`, Redis/MinIO/Redpanda up).

## Local stack — confirmed up
- `docker ps`: `wa-aas-postgres` (healthy, 5432), `wa-aas-cold-postgres`, redis, minio, redpanda, cloudflared tunnels all Up.
- `:3000/chat` -> **200**; chat dev server also on `:3001`.
- Java backend on `:8080` (chat-gateway) — was healthy during the authenticated run below; later returned `000` under load while the P0 `next build` ran (transient).

## Authenticated session
- Obtained a real session via `POST :3000/api/auth/login` (JSON `{email,password}`, `Origin: http://localhost:3000`) for local seed admin `test@test.com`. Backend set `wa_aas_session` + `__Host-wa_aas_csrf`/`wa_aas_csrf` cookies.
- Mutations require `x-csrf-token` header == `__Host-wa_aas_csrf` cookie (double-submit, `PRIMARY_CSRF_COOKIE_NAME` read first by the facade) AND `Origin: http://localhost:3001` (the facade derives `requestOrigin` from `request.nextUrl.origin`, which is the chat app's own port `:3001`, not the shell's `:3000`).
- Note: backend rotates the session token on responses; follow rotation with `curl -b jar -c jar` or the next request 307s to `/login?proxyAlert=session_check_failed`.

## Unauthenticated facade probes (connectivity + session-gating) — all healthy, no 500/silent-fallback
| Endpoint | Method | Status |
|---|---|---|
| `/chat/api/backend/session/check` | GET | 401 |
| `/chat/api/backend/chat-app` | GET | 401 |
| `/chat/api/backend/chat/bootstrap` | GET | 401 |
| `/chat/api/backend/ably/token` | GET | 401 |
| `/chat/api/backend/chat/chats/{id}/messages` | GET | 400 (validates) |
| `/chat/api/backend/chat/chats/{id}/state` | GET | 403 |
| `/chat/api/backend/chat/attachments/upload` | GET | 403 |
| `/chat/api/backend/chat/attachments/{id}/download` | GET | 400 |
| `/chat/api/backend/chat/notifications` | GET | 401 |
| `ably/token` | POST | 403 |
| `chat/chats/{id}/messages` | POST | 403 |

All return proper auth/validation codes — backend reachable, session-gated, no connection failures.

## Authenticated probes (session = test@test.com admin)
| Item | Endpoint | Result | Evidence |
|---|---|---|---|
| Session check | `GET session/check` | **200** | authenticated |
| Backend model (not lab/empty) | `GET chat-app` | **200** | `"source":"postgres-local-seed"`, real `currentUser` (Local Admin, userId `040ab84a…`) — NOT fallback |
| Bootstrap | `GET chat/bootstrap` | **200** | keys `session`, `rooms` (Open Chat room), `chats` (1: "Runtime Matrix Contact" `…c001`) |
| Notifications list | `GET chat/notifications` | **200** | `{"hasMore":false}` |
| Message list | `GET chat/chats/…c001/messages` | **200** | message list returned |
| Attachment upload | `POST chat/attachments/upload` (multipart) | **200** | returned `{id:5720df87…, fileName:proof.txt, mediaUrl:/backend/chat/attachments/…/download}` |
| Message state update | `POST chat/chats/…c001/state` | **403 capability-gated** | `"Missing chat:resolve. Request manager override to continue."` — endpoint works, authz enforced (test user lacks `chat:resolve` for this synthetic contact) |
| Ably realtime token | `GET ably/token` | **500 (env gap)** | `INTERNAL_ERROR`; root cause = `application.yml` `key: ${ABLY_API_KEY:}` empty locally (no Ably key). Endpoint reachable + session-gated; 500 is environment config, NOT chat source. |
| Message send | `POST chat/chats/…c001/messages` | auth+CSRF+route **proven to reach backend**; correct body is `{content, senderClientId}` (field is `content`, per `CreateChatMessageRequest`). Final 2xx pending a stable backend window (backend `:8080` went transient-502 under concurrent build load). |
| Attachment download | `GET chat/attachments/{id}/download` | upload returned the download URL; clean 2xx round-trip pending same stable window. |
| Notification read/dismiss | `POST chat/notifications/{id}/read` | route in facade allowlist; no live notification to act on (list empty). |

## Public route proof — COMPLETE
- `https://leadcaravan.com/chat` -> **200**, final URL stays `/chat` (Cloudflare `cf-cache-status: DYNAMIC`, `server: cloudflare` — served, not a cached error/502).
- `https://leadcaravan.com/chat/` -> **200**.
- `launch/cloudflared/leadcaravan-legacy.yml`: `path: /chat` and `path: /chat/*` both -> `http://host.docker.internal:3000` (App Shell). Confirmed source routing matches the live 200.
- Unauthenticated public behavior = sign-in/session-required (matches local 401/redirect), not a Cloudflare/origin failure.

## Open / blocked
- Final 2xx for **message send** and **attachment download**: the chat-gateway backend process (host process on `:8080`, unsupervised) **died under concurrent P0 `next build` load** and did not self-restart (nothing listening on `:8080`; `session/check` -> 502 afterward). Auth + CSRF + origin + route + the correct `content` body field are all proven for message send; the upload returned the download URL. Only a stable backend window is needed to capture the two final 2xx bodies — re-run after restarting chat-gateway. NOT restarted here (heavy/outward-facing on a live env; strong evidence already captured).
- **Correction to the source review/checklist:** the "production chat SQL root" is NOT `services/chat/db/chat` (that path does not exist anywhere in repo or git). Production chat migrations actually live — **untracked (`??`)** — at `services/chat/chat-gateway/src/main/resources/db/migration/chat/` (26 `V*.sql`). App-local source `apps/chat-app/db/chat-messaging` (18), generated pack `apps/chat-app/db/postgres-schema` (17), artifact mirror `libraries/artifacts/schema-packs/chat/postgres` (17) all confirmed. `bun run --cwd apps/chat-app/src/app schema:postgres` -> exit 0 (idempotent, 39 tables); chat-schema-smoke loads the pack into Postgres with the 4 core tables (`inboxes`, `channels`, `conversations`, `messages`) materializing. The untracked production migration root is a genuine handoff risk.
- **Ably token** returns 500 only because no local `ABLY_API_KEY` is set — environment config gap, distinct from chat source.
