# Creative app — "data isn't loading" diagnosis

Date: 2026-08-01
Surface probed: `http://127.0.0.1:3005/creative` (container `wa-aas-creative`)
Verdict: **Backend defect, not a Creative frontend defect.** The Creative UI is silently rendering a
hardcoded offline seed snapshot because every `/backend/creative/*` endpoint returns HTTP 500.

## Symptom

`/creative` renders, so it looks alive — but the workspace label reads **"Offline workspace"** and the
header reads **"Snapshot 112d old"**. That is not live data. `OFFLINE_GENERATED_AT` in
`apps/creative-app/src/app/data/creative-runtime/constants.ts:9` is `2026-04-10T12:00:00Z`, which is
exactly 112 days before today — confirming the rendered content is the baked-in offline seed, not
Postgres.

## Root cause

The running backend JVM was booted from a fat jar that has since been **deleted out from under it**.

Backend boot line (`docker logs wa-aas-backend`, 08:46 UTC):

```
chat-gateway: booting chat-gateway-0.1-all.jar (/workspace/services/chat/chat-gateway/build/libs/chat-gateway-0.1-all.jar)
Startup completed in 17670ms. Server Running: http://0.0.0.0:8080
```

That path no longer exists:

```
$ docker exec wa-aas-backend ls /workspace/services/chat/chat-gateway/build/libs/
ls: cannot access '.../build/libs/': No such file or directory
```

`build/` now contains only `generated`, `kspCaches`, `reports` — no `libs/`, no `classes/`.

Already-loaded classes keep serving from the JVM's resident state, which is why the process stays up
and most modules still answer. But any **lazy** classload or `ServiceLoader` lookup that re-opens the
jar *by path* now fails. Creative is the module that does exactly that:

```
BeanInstantiationException: Error instantiating bean of type [chat.gateway.creative.CreativeController]
Message: io.micronaut.json.JsonMapperSupplier: Error accessing configuration file
  at chat.gateway.creative.CreativeAiGenerationService.<init>(CreativeAiGenerationService.kt:27)
Caused by: java.util.ServiceConfigurationError: io.micronaut.json.JsonMapperSupplier: Error accessing configuration file
Caused by: java.nio.file.NoSuchFileException: /workspace/services/chat/chat-gateway/build/libs/chat-gateway-0.1-all.jar
```

Line 27 of `services/creative/creative-service/creative/CreativeAiGenerationService.kt` is:

```kotlin
private val jsonMapper = JsonMapper.createDefault()
```

`JsonMapper.createDefault()` runs a JDK `ServiceLoader` lookup for `io.micronaut.json.JsonMapperSupplier`,
which reads `META-INF/services/...` from the jar. `CreativeAiGenerationService` is a `@Singleton`
constructor-injected into `CreativeController`, so this lookup happens **lazily, on the first
`/backend/creative/*` request** — long after boot, i.e. after the jar was deleted. Result:
`CreativeController` can never be instantiated, and *every* creative endpoint 500s.

## Why only Creative is broken

| Endpoint | Status | Meaning |
| --- | --- | --- |
| `/health` | 200 | process alive |
| `/backend/crm` | 401 | healthy (auth-gated, controller instantiates) |
| `/backend/projects` | 401 | healthy |
| `/backend/creative` | **500** | controller cannot instantiate |

Other modules' controllers were instantiated at/near boot or don't call `JsonMapper.createDefault()`,
so they never re-open the jar.

## Timeline

- `08:46 UTC` — backend boots from `chat-gateway-0.1-all.jar`.
- `08:53–08:55 UTC` — `build/generated`, `build/kspCaches`, `build/reports` rewritten (mtimes
  `04:53–04:55 EDT`). A Gradle build started against the same tree the live JVM was booted from and
  wiped `build/libs/`.
- No Gradle daemon is running now → that build was interrupted/killed before producing a new jar.
- `08:55 UTC` — browser probe: all `/backend/creative/*` return 500.

So: **a Gradle build deleted the jar the running backend was still lazily reading from, then died
before replacing it.**

## Browser evidence

Playwright against `http://127.0.0.1:3005/creative` (and `?lab=true&labData=seed`):

```
500 /backend/creative/status
500 /backend/creative/shell
500 /backend/creative/route-data/campaigns
500 /backend/creative/route-data/creatives
500 /backend/creative/route-data/assets
```

Page still renders: `Offline workspace` / `Snapshot 112d old` / `Dashboard` / `CREATIVE OWNER WATCHLIST`.

## Fix

### ⚠️ Do NOT restart the backend yet

The backend is currently **degraded but partially serving** — crm, projects, and chat still answer
from classes resident in the running JVM. There is **no jar on disk to boot from**, so
`docker restart wa-aas-backend` right now takes the backend from partially-up to **fully down, with no
way back until a build succeeds**. Confirmed absent in every checkout on this box:

```
absent: WA-AAS_Sales_send
absent: 030b4058…   absent: f6d57a3b…   absent: 61c89deb…
```

So there is no jar to copy in as a shortcut. Rebuild is the only path.

### Gated recovery sequence

Run the build first and **gate the restart on the jar actually existing**:

```bash
bun run --cwd services/chat/chat-gateway build:ci
ls -la services/chat/chat-gateway/build/libs/chat-gateway-0.1-all.jar   # GATE — must exist
docker restart wa-aas-backend                                          # ONLY if the gate passed
```

**This build is documented to fail on this box.** The repo's own records report it dying upstream at
`:app-shell:kspKotlin` on the daemon/bind-mount race:

- `backend-hydration-conversion-checklist-2026-07-21.md`: "chat-gateway `compileKotlin` dies upstream
  at `:app-shell:kspKotlin` ('Gradle build daemon has been stopped' — the documented daemon/bind-mount
  race)"
- `PRODUCTION_SAAS_CHECKLIST.md`: "[pending-test] Kotlin focused verification … timed out before final
  test execution in this environment"

That is almost certainly the same failure that wiped `build/libs/` at 04:53–04:55 today and died
before replacing it. Treat `build:ci` as "likely needs several attempts / daemon cleanup", not as a
reliable ~16 min wait. If it fails again the backend stays degraded — which is strictly better than
restarting into a fully-down state.

Re-verify after a successful restart:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8080/backend/creative   # expect 401, not 500
```

## Secondary findings (not the cause, worth recording)

1. **Latent fragility** — `JsonMapper.createDefault()` at field-initializer scope bypasses the
   injected Micronaut `JsonMapper` bean and forces a `ServiceLoader` lookup. Constructor-injecting
   `JsonMapper` instead would make Creative immune to this whole failure mode. Worth doing regardless
   of the jar situation.

2. **Silent-failure UX** — `NEXT_PUBLIC_CREATIVE_ALLOW_OFFLINE_FALLBACK=true` is set for the Creative
   container in `launch/compose.apps.yaml`. It converts a hard backend outage into a page that looks
   normal but serves 112-day-old seed data. The "Snapshot 112d old" chip is the only signal. This is
   why the failure reads as "data isn't loading" rather than an error screen.

3. **Checkout split across the compose stack** — no container mounts the working checkout
   (`f52571e0…`) except the backend:
   - `wa-aas-backend` → `f52571e0…` (this checkout)
   - `wa-aas-creative` → `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send` (not a git repo at all)
   - `wa-aas-crm` → `030b4058…`
   - `wa-aas-chat`, `wa-aas-finance` → `61c89deb…`
   - `wa-aas-app-shell`, `wa-aas-product` → `f6d57a3b…`

   Consequence: **frontend edits made in this checkout do not affect `:3005`.** The Creative container
   also runs prebuilt (`next start` with a `BUILD_ID`), so `NEXT_PUBLIC_*` values are baked in at build
   time — changing them in compose does nothing without a rebuild. Backend fixes made here DO reach
   `:8080`.
