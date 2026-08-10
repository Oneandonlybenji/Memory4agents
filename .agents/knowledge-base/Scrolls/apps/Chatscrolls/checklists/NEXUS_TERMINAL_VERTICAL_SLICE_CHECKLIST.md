# Nexus Terminal vertical slice

Goal: give Chat command rooms a usable, keyboard-first developer control room while keeping the current allowlisted script runner boundary explicit.

## Surface

- [x] Build a Nexus Terminal control-room surface with navigation, pane layouts, command palette, agent mesh, and command timeline.
- [x] Keep the command room visually distinct from ordinary chat and label seeded workspace telemetry as a local model.
- [x] Preserve accessible labels, focus treatment, reduced-motion behavior, and responsive collapse behavior.

## Interaction

- [x] Load the trusted script inventory through the existing Chat facade.
- [x] Surface the complete generated Claude command catalog alongside Bun scripts; current canonical count is 35.
- [x] Run approved allowlisted scripts with streamed output and stop support.
- [x] Send selected Claude commands into the existing assistant thread through a clearly labeled text-only lane.
- [x] Support layout switching, terminal tabs, palette open/close, and command shortcuts.
- [x] Record command requests in the existing Chat room audit echo.
- [x] Organize the 428-script Bun inventory into intent lanes: Start here, Build & verify, Run locally, Data & schema, Ship & recover, Automate & govern, and Everything.
- [x] Surface metadata-backed descriptions, purpose, safety tags, and guardrails before the human approval gate.
- [x] Add suggested script paths inside each lane while keeping the complete raw inventory searchable.

## Voice command mode

- [x] Add a repo-owned PulseAudio-friendly voice command capture helper that keeps audio in `/tmp` by default and emits a transcript-backed prompt file.
- [x] Add canonical `/voice` slash-command instructions for Claude and sync the Codex prompt copy.
- [x] Regenerate the Chat/Nexus Claude command catalog so `/voice` is discoverable without widening the backend command-execution allowlist.
- [x] Verify the helper and generated command surfaces with focused source tests/checks.

## Verification

- [x] Add focused source/render coverage for the Nexus surface and ChatApp route ownership.
- [x] Run the focused Chat tests and app lint; 16 tests passed and lint exited 0 with four pre-existing warnings.
- [x] Run `git diff --check` on the touched files.
- [x] Record that direct runtime/browser proof is limited when the Docker chat mount is stale or the runner is disabled.
- [x] Restore missing workspace typings and pre-existing ChatApp inference errors, then rerun the app type check.
  - Evidence 2026-07-31: `bun run --cwd apps/chat-app/src/app test` passed 395 tests / 0 failures after adding Nexus terminal facade-label backend auth proof to `apps/chat-app/src/app/chat-production-contract.test.ts`; `bun run --cwd apps/chat-app/src/app check-types` passed.
- [ ] Add authenticated Claude tool execution only after the agent permission, approval, audit, and sandbox contracts exist.

## Deferred transport and platform work

- [ ] Replace script-only execution with authenticated PTY, SSH, WSL, and Docker sessions.
  - [x] Add chat-owned terminal session/event persistence with tenant-scoped audit rows.
  - [x] Add an authenticated chat-gateway terminal service with SSE output, POST input/resize/close, and per-user sandbox workspaces.
  - [x] Add a Docker/local PTY runtime adapter with conservative resource/network defaults and explicit enablement.
  - [x] Allow the terminal API through the Chat backend facade without opening broad backend access.
  - [x] Wire Nexus Terminal to a mobile-first terminal/editor session UI while keeping the script playbook as a fallback lane.
  - [x] Add focused backend/frontend coverage and route-contract proof for the new terminal surface.
  - [x] Verify focused frontend tests, app type check, and final diff whitespace checks; record that backend terminal test execution is blocked by broader chat-gateway `compileTestKotlin` classpath failures after main terminal Kotlin reaches `compileKotlin`.
  - [x] Add a WebSocket terminal transport endpoint and a raw upgrade path through the Next chat facade.
    - Evidence 2026-07-31: `apps/chat-app/src/app/chat-next-facade-server.mjs` now intercepts `GET /chat/api/backend/chat/terminal/sessions/{sessionId}/ws` upgrades and forwards them to chat-gateway while ordinary HTTP stays on the Next route-handler facade; chat-gateway exposes `@ServerWebSocket("/backend/chat/terminal/sessions/{sessionId}/ws")`.
  - [x] Verify the WebSocket route policy, facade upgrade helper, client URL helper, and backend endpoint contract.
    - Evidence 2026-07-31: `bun test apps/app-shell-app/platform-ops/scripts/dev/launcher-delivery-checks.test.ts apps/chat-app/src/app/api/backend/route-policy.test.ts apps/chat-app/src/app/api/backend/proxy.test.ts apps/chat-app/src/app/api/backend/websocket-upgrade.test.mjs apps/chat-app/src/features/chat-runtime/terminal-api.test.ts` passed 33 tests / 0 failures; `bun run --cwd apps/chat-app/src/app check-types` passed; `node --check` passed for `chat-next-facade-server.mjs` and `websocket-upgrade.mjs`; `./gradlew -Dorg.gradle.jvmargs='-Xmx4g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8' compileKotlin` passed after the default 2 GiB daemon hit KSP OOM; `./gradlew -Dorg.gradle.jvmargs='-Xmx4g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8' :test --tests 'chat.gateway.chat.terminal.ChatTerminalControllerContractTest'` passed.
- [ ] Add durable RxDB/IndexedDB workspace state, session replay, and layout snapshots.
- [ ] Add backend-authenticated agent permissions, approvals, audit logs, and sandboxing.
- [ ] Add deployment, database, observability, workflow, Git, and global-search adapters.
