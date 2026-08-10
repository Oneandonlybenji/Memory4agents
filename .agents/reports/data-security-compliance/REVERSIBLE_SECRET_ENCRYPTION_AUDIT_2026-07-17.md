# Reversible Secret Encryption Audit

Date: 2026-07-17 (America/New_York)

Checkout:
`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`

## Result

PASS. MFA TOTP secrets and Google Calendar OAuth tokens use the existing
`IntegrationSecretCipher` AES-256-GCM envelope at rest. Existing plaintext or
old-key rows are re-encrypted transactionally at application startup, normal
writes store ciphertext, and application reads return decrypted values only to
the owning service path.

## Covered storage

| Table and column | Write boundary | Read boundary | Existing-row migration |
| --- | --- | --- | --- |
| `user_mfa_settings.totp_secret` | `MfaService` encrypts before `MfaRepository.upsertTotpSecret` | `MfaService` decrypts only when TOTP verification needs the secret | `MfaSecretBackfillStartupListener` calls the transactional repository backfill |
| `google_calendar_connections.access_token` | `GoogleCalendarRepository.upsertConnection` and `updateAccessToken` encrypt | Every connection record mapper decrypts | `GoogleCalendarSecretBackfillStartupListener` calls the transactional repository backfill |
| `google_calendar_connections.refresh_token` | `GoogleCalendarRepository.upsertConnection` encrypts non-null values | Every connection record mapper decrypts non-null values | Same Google Calendar startup backfill |

The envelope format begins `enc:v1:<key-version>:` and uses a random GCM IV.
`needsEncryptionUpdate` makes both legacy plaintext and previous-key ciphertext
eligible for the startup pass. The pass is idempotent for current-key rows.

## Production guard

`SecurityRuntimeStartupValidator` rejects the `prod` environment when
`CHAT_INTEGRATION_SECRETS_MASTER_KEY` is absent. The startup backfills propagate
database or decryption failures, so a configured production instance does not
silently continue after a failed migration.

Key material and previous-key configuration remain external runtime secrets:

- `CHAT_INTEGRATION_SECRETS_MASTER_KEY`
- `CHAT_INTEGRATION_SECRETS_KEY_VERSION`
- `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS`

## Verification

| Proof | Result |
| --- | --- |
| `./gradlew :app-shell:test --tests chat.gateway.auth.login.MfaRepositorySecretEncryptionTest` | PASS, 1 test |
| Focused Chat test run for `GoogleCalendarRepositorySecretEncryptionTest` and `GoogleCalendarServiceTest` | PASS, 9 tests |
| `ReversibleSecretAtRestTest` against disposable PostgreSQL 16 | PASS, 1 test |

The PostgreSQL acceptance test inserts plaintext legacy values, invokes both
startup backfill methods, performs raw `SELECT` statements, verifies the stored
values no longer equal the source secrets and begin with `enc:v1:v1:`, and then
decrypts them to prove reversibility.

Docker Engine 29 requires API 1.44 or newer while the pinned Testcontainers
client defaults to an older API. The acceptance command therefore supplied
`JAVA_TOOL_OPTIONS=-Dapi.version=1.44`; this is test-runtime compatibility
configuration and does not alter the encryption result.

## Residual scope

This audit closes reversible application-secret storage for the two named
database surfaces. Managed-database volume encryption, backup encryption,
offsite retention, key custody, production rotation evidence, and restore proof
remain separate disaster-recovery and secret-operations lanes.
