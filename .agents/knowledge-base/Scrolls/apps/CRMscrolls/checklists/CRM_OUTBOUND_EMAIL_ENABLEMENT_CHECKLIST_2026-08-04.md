# CRM Outbound Email Enablement - 2026-08-04

Scope: get real outbound email sending from the CRM, safely. All findings verified against the running
`wa-aas-backend` container and the live `wa_aas` database on 2026-08-04, not inferred from source.

## The finding that started this

**The CRM can send email, but not in the environment currently running.** Two `MailService`
implementations were selected by environment:

| Impl | Old condition | Behaviour |
| --- | --- | --- |
| `MailgunMailService` | `@Requires(notEnv = ["dev"])` | Actually sends |
| `InMemoryMailService` | `@Requires(env = ["dev"])` | Appends to a 100-item queue, **sends nothing** |

The running backend logs `Established active environments: [dev]`, so **every CRM email goes to an
in-memory queue and is never delivered**. The UI still shows "sent" and an `email_sent` activity row is
still written, because `sendEmail` logs the activity regardless of transport — so the failure is
invisible from the product side.

Credentials are already present in the container (`MAILGUN_API_KEY`, `MAILGUN_DOMAIN_KEY`,
`EMAIL_DEFAULT_FROM_ADDRESS`), and `MailConfiguration` falls back to `no-reply@leadcaravan.com`.
Nothing is missing except the switch — and the two safety gaps below.

## 1. Suppression was not enforced on the send path

`CrmOutreachDispatchService.send()` had **no suppression check**. Its cold-email guard points callers
at `/backend/email/sends` "so domain verification, suppression filtering, and one-click unsubscribe are
enforced" — but that only covers *cold* email. Every other caller reached a live provider unchecked:
automation `send_email`/`send_sms` steps via `CrmAutomationSideEffectExecutor`, and appointment
reminders. `crm_suppressed_contacts` holds **16 live rows**, so this is not hypothetical.

The dev stub masked it entirely. It becomes a real compliance problem the instant a live transport is
selected — which is exactly what this checklist is for.

- [x] Enforce suppression in `CrmOutreachDispatchService.send()` for **every** channel, before any provider call.
  - Added `CrmOutreachDispatchRepository.isSuppressed(scope, contactId)` + a guard in `send()`.
  - **Matches on `contact_id`, not address.** `crm_suppressed_contacts` also stores `email`/`phone`, but address matching needs normalisation those columns do not guarantee, and a near-miss there **fails OPEN** — sending to someone who opted out. Id matching fails closed.
  - **Throws rather than returning "sent".** A caller that believes it sent when it did not is how a suppressed contact gets retried forever. `CrmOutreachSuppressedContactException` is deliberately distinct from not-found: it is a *successful refusal*, not a bad request.
  - Lookup validated against live data (the 16 suppression rows return a hit).
- [ ] Teach automation/reminder callers to catch `CrmOutreachSuppressedContactException` and record a skip rather than a failure.
- [ ] Add a test proving a suppressed contact is refused and a non-suppressed contact is sent (two-sided — a one-sided test passes even if the check suppresses everything).

## 2. Mail and SMS could only be enabled together

Both transports were gated on the same `dev` flag, so enabling Mailgun also enabled **Twilio** — which
has live credentials in that container. All-or-nothing, with real money and real customer contact on
the other side.

- [x] Split the gate into independent `mail.transport` / `sms.transport` switches.
  - `InMemoryMailService` → `mail.transport=in-memory`; `MailgunMailService` → `mail.transport=mailgun`; `InMemorySmsService` → `sms.transport=in-memory`; `TwilioSmsService` → `sms.transport=twilio`.
  - Defaults preserve today's behaviour exactly: `application-dev.yml` sets both to `in-memory`, base `application.yml` sets `mailgun`/`twilio`. Overrides: `MAIL_TRANSPORT` / `SMS_TRANSPORT`.
- [x] Fix the DI break the split would otherwise cause.
  - `DevMailController` injects `InMemoryMailService`. With mail flipped to Mailgun while still in `dev`, that bean no longer exists and **the application fails to start**. Both dev controllers are now gated on the transport as well as the env. Found while making the change, not by the compiler.
- [ ] Confirm `bun run security:secrets` still passes after the config additions.

## 3. Prove the path end-to-end before sending for real

- [x] `/backend/dev/mail` is reachable and returns `200 []` (the queue is empty since the last restart). Note the path is `/backend/dev/mail`, not `/dev/mail`.
- [x] Compile clean (`compileKotlin`, `compileTestKotlin`, `:app-shell:compileTestKotlin`) — `BUILD SUCCESSFUL in 4m08s`, `GRADLE_EXIT=0`, `grep -c "^e: "` = 0.
- [ ] Drive a real send through the stub and read it back:
  1. Rebuild the fat jar — **mandatory**, see the trap below.
  2. Restart `wa-aas-backend` (leave `MICRONAUT_ENVIRONMENTS=dev`).
  3. Log in via the localhost dev admin (`auth.dev-admin.email` default `test@test.com` / `test`) to get a session token.
  4. `POST /backend/crm/messages/send` for a contact.
  5. Read `/backend/dev/mail/latest` and assert subject/from/HTML.
  - This exercises endpoint → auth → contact lookup → **suppression gate** → transport → activity log with **zero delivery risk**, because dev still defaults to `in-memory`.
- [ ] Repeat step 4 against a **suppressed** contact and assert it is refused.

## 4. Enable real delivery

- [ ] Set `MAIL_TRANSPORT=mailgun` on `wa-aas-backend` (leave `SMS_TRANSPORT=in-memory`) and restart.
- [ ] Send one real email to an internal address and confirm receipt.
- [ ] Confirm the `email_sent` activity row still lands.
- [ ] Decide separately whether to enable `SMS_TRANSPORT=twilio`. It is now an independent decision — that was the point of §2.

## Restart trap — read before restarting

The container boots a **prebuilt fat jar** (`chat-gateway-0.1-all-optimized.jar`); it does **not**
rebuild on start. A restart therefore revalidates migrations against whatever that jar contains.

An earlier restart in this session took the backend down for ~20 minutes because the jar was two days
stale and could not resolve applied migrations 317/318/319. Rebuild first:

```
cd services/chat/chat-gateway
./gradlew optimizedJitJarAll -PwaAot=true --console=plain \
  -Dorg.gradle.jvmargs="-Xmx10g -XX:MaxMetaspaceSize=2g --enable-native-access=ALL-UNNAMED"
```

**Second-order risk, specific to now:** migrations **V322–V326** exist on disk and are NOT yet applied
(inbound-number tenancy, appointment management, reminders, calendar linkage, booking-schedule
tenancy). The next restart applies all five. Each has been validated against the live schema inside
`BEGIN … ROLLBACK`, but this is a larger change than "restart to test email" — decide deliberately.

## Build notes

- Use `GRADLE_BUILD_ROOT_DIR=<private dir>` for an isolated build root. Concurrent builds sharing
  `build/` corrupt KSP/Serde output and produce bogus failures.
- Never `--rerun-tasks` — it fails on a pre-existing KSP error and corrupts shared output.
- `--no-build-cache` is required for `:test`, or Gradle reports SUCCESS with **zero tests run**.
- Verify tests from `test-results/test/*.xml`, never the exit code.

## Proof limits

- No real email has been sent. Everything above is verified against the stub, the schema, or the
  source — delivery itself is unproven until §4.
- `bun run check-types` / `test:changed` do **not** cover Kotlin; green there proves nothing here.
- Whether chat-gateway's `:test` runs in CI is unverified — do not assume these tests are gated.


## Restart executed 2026-08-04 — and two self-inflicted bugs found

The backend was rebuilt and restarted. **All five pending migrations (V322-V326) applied successfully**
and both new tables are live. Final state: `Up (healthy)`, `/backend/session/check` = 401
(unauthenticated, correct), `/backend/dev/mail` = `200 []`, missing-bean errors down from **48,864 to 1**
(the remainder is a benign `DataSourcePoolMetadata`).

Getting there took two rounds, both my own doing, and **both compiled cleanly**:

**Bug 1 — incomplete AOT bean graph.** I deleted `services/App-Shell/app-shell/build/generated/ksp`
several times during the session to get past KSP build failures, including while other builds were in
flight. The fat jar then baked an incomplete app-shell bean graph: `ApiRateLimitConfiguration` and
`ScheduledJobRunner` existed in source but had no bean definitions in the artifact, so every endpoint
500'd. Fixed by wiping all generated output + KSP caches for both modules and rebuilding; verified by
reading the bean definitions back out of the jar before restarting.
**Lesson: deleting `build/generated/ksp` is not free.** The correct fix for those KSP races is
`GRADLE_BUILD_ROOT_DIR=<private dir>`, which gives each build an isolated root.

**Bug 2 — YAML duplicate key.** Adding the transport split, I *appended* a `mail:` block to
`application.yml`. `mail:` already existed at line 569, and in YAML a later top-level key **replaces**
the earlier one — silently wiping `mail.templates.project-dir`. Every request through
`/backend/session/check` (which is exactly what the container healthcheck probes) then failed with
`Error resolving property value [${mail.templates.project-dir}]`, so the container reported unhealthy.
Fixed by merging `transport` into the existing block, with a comment saying why it must live there.
**Lesson: I verified the config *shipped* into the jar but never that it was *correct*.** Parsing both
files with a YAML loader — ten seconds — would have caught it immediately. That check is now the
verification step, not a grep.

- [x] Rebuild the fat jar and restart — done, backend healthy, V322-V326 applied.
- [x] Transport split confirmed live in the running artifact (`mail` retains `from`/`templates`/`ttl`/`url` **and** `transport`; `sms.transport` is its own key).
