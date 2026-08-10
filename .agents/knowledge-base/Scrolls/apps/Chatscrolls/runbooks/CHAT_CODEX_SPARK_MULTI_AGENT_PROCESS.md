# Chat Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Chat work.

## App Ownership

- Current source: `apps/chat-app/src/app`
- Supporting UI paths: `apps/chat-app/chat_components`, `apps/chat-app/chat_pages`
- Scrolls lane: `.agents/apps/Chatscrolls`
- Key entry points:
  - `checklists/PRODUCTION_READINESS_CHECKLIST.md`
  - `checklists/CHAT_APP_COMPLETION_CHECKLIST.md`
  - `checklists/CHATBOT_CONVERSATION_CONTROL_CHECKLIST.md`
  - `checklists/OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md`
  - `runbooks/chatbot-conversation-control-rollback.md`

## Spark-Safe Work

- Read-only checklist and production-readiness scans.
- Focused test skeletons around:
  - `chat-production-contract.test.ts`
  - `chat-config.test.ts`
  - `chat-alpha-readiness.test.ts`
  - `releaseSmoke.test.ts`
  - `route-contract.test.ts`
  - `api/backend/route-policy.test.ts`
- Pure logic in `logic/`, `utils/`, and non-provider settings/state helpers.

## Main-Agent Owned Work

- `/chat` App Shell route proof.
- Backend facade behavior under `/chat/api/backend` and canonical `/backend/*` proxy checks.
- Provider-backed send/transcribe actions, identity orchestration, billing/onboarding handoffs, and production smoke.
- Any external message, email, SMS, or voice action.

## Standard Agent Split

- Checklist Scout: list open Chat production/control rows and rollback requirements.
- Source Scout: identify pure logic/API-facade tests safe for Spark.
- Verification Scout: separate app-local proof from provider/live route proof.
- Main Orchestrator: owns provider/runtime decisions and final evidence.

## Verification Gates

- `bun run --cwd apps/chat-app/src/app lint`
- `bun run --cwd apps/chat-app/src/app check-types`
- `bun run --cwd apps/chat-app/src/app test`
- `bun run --cwd apps/chat-app/src/app build`
- `bun run --cwd apps/chat-app/src/app test chat-production-contract.test.ts`
- `bun run --cwd apps/chat-app/src/app test releaseSmoke.test.ts`
- `bun run test:e2e:chat` when browser proof is required.

## Closure Rules

- Source contract rows can close with focused Bun tests.
- Provider or user-message rows require main-agent verification and explicit external-action approval if sending is involved.
- Production browser rows require the named route and environment, not generic app tests.
