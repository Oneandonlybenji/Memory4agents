# Secret Rotation Runbook

Use this runbook when live credentials have been copied between local env files,
deployment env files, provider dashboards, or shared machines. Do not commit
secret values to this repository.

## Integration Secret Encryption Key

1. Generate a new `CHAT_INTEGRATION_SECRETS_MASTER_KEY` in your secret store.
2. Increment `CHAT_INTEGRATION_SECRETS_KEY_VERSION`, for example from `v1` to `v2`.
3. Move the previous key into `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS` using
   `oldVersion=oldKeyMaterial`.
4. Deploy the backend. On startup it decrypts legacy rows with previous keys and
   re-encrypts them with the active key version.
5. After confirming the backend has started cleanly and integration credentials
   still work, remove the old entry from `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS`
   during a later deploy.

## Provider Credentials

Rotate high-value provider credentials in the provider console first, then update
the deploy secret source and redeploy:

- OpenAI, Claude, Gemini, and other model provider API keys.
- Payment provider keys for Whop, Square, Paddle, Sezzle, and Authorize.Net.
- Messaging provider keys for Twilio, Mailgun, Slack, Discord, Teams, Telegram,
  WhatsApp, iMessage relay, and Ably.
- Cloudflare API token and Origin CA private key if either was copied outside
  the intended deploy secret store.
- Linode database password if it was copied into local files or chat transcripts.

## Local Cleanup

1. Keep `scripts/deploy/deploy.local.sh` and service `.env` files ignored.
2. Remove obsolete copies from shell history, temp files, screenshots, and notes.
3. Prefer a password manager or secret manager as the source of truth.
4. Re-run provisioning/deploy only from a machine that has the current secret set.
