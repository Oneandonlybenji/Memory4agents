# Wave 3 / Agent 1 — `/backend/marketing/*` blanket HTTP 500

Lock: `shell-final/wave3-marketing-500` (owner `green-shell-2026-07-27-w3a1`).

## Root cause

Kotlin **companion-object static-initialisation order** bug in
`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingContentRegistry.kt`.

Companion properties compile to static fields on the *outer* class and are initialised top-to-bottom
in a single `<clinit>`. `BLOG_POSTS` (was line 125) builds every entry through the companion helper
`blogPost(...)`, which reads `CATEGORY_LABELS` — but `CATEGORY_LABELS` was declared **below it**, at
line 141. So at the moment `blogPost(...)` ran, the static holding the map was still `null`, and
`CATEGORY_LABELS[category]` threw `NullPointerException` out of `<clinit>`.

Once a class fails initialisation the JVM permanently marks it erroneous, so *every subsequent*
attempt to construct the bean throws `NoClassDefFoundError`. Micronaut could therefore never
instantiate `MarketingContentController` (the registry is a constructor arg), which is why routing
resolved fine (unknown paths still 404) while every real path returned
`{"code":"INTERNAL_ERROR"}`.

Verbatim excerpt, `docker logs wa-aas-backend` (line numbers match this working tree exactly):

```
Caused by: java.lang.NoClassDefFoundError: Could not initialize class chat.gateway.marketing.MarketingContentRegistry
	at chat.gateway.marketing.$MarketingContentRegistry$Definition.instantiate(Unknown Source)
	at io.micronaut.context.DefaultBeanContext.resolveByBeanFactory(DefaultBeanContext.java:2337)
	... 67 common frames omitted
Caused by: java.lang.ExceptionInInitializerError: Exception java.lang.NullPointerException [in thread "default-nioEventLoopGroup-1-17"]
	at chat.gateway.marketing.MarketingContentRegistry$Companion.blogPost(MarketingContentRegistry.kt:164)
	at chat.gateway.marketing.MarketingContentRegistry.<clinit>(MarketingContentRegistry.kt:126)
	... 69 common frames omitted
```

And the bean-resolution path that turns it into a 500:

```
ERROR c.g.h.api.ApiRuntimeExceptionHandler - Unhandled API error for requestId=cdc67148-ccbf-49ab-9693-015e9e7b30a1
io.micronaut.context.exceptions.BeanInstantiationException: Error instantiating bean of type  [chat.gateway.marketing.MarketingContentController]

Message: Could not initialize class chat.gateway.marketing.MarketingContentRegistry
Path Taken:
new c.g.m.MarketingContentController(MarketingContentRegistry registry, MarketingCareersRegistry careersRegistry, MarketingBlogPostRegistry blogPostRegistry)
\---> new c.g.m.MarketingContentController([MarketingContentRegistry registry], MarketingCareersRegistry careersRegistry, MarketingBlogPostRegistry blogPostRegistry)
```

Pre-fix source, same file:

- line 125 `val BLOG_POSTS = listOf(` → line 126 first `blogPost(...)` call
- line 141 `private val CATEGORY_LABELS = mapOf(`
- line 164 `categoryLabel = CATEGORY_LABELS[category] ?: category,`

`INTEGRATIONS` (line 110) is *not* affected: its helper `integration(...)` only calls the top-level
`slugify`, which lives in the separate `MarketingContentRegistryKt` class.

### Why this shipped undetected — the real process defect

The task brief assumed a weak "route is registered" smoke test. That is **not** what happened, and I
want that on record. `MarketingContentControllerTest` already constructed the registry and asserted
response bodies — it would have failed loudly. **It was simply never executed by any wired script.**

`services/App-Shell/app-shell/scripts/test.mjs:32`:

```js
const DEFAULT_TEST_FILTER = "chat.gateway.appdomains.AppDomainApiServiceTest";
```

`services/chat/chat-gateway/package.json` exposes only:
`test` (→ the default filter above), `test:contract` (same class), `test:game`
(`chat.gateway.game.*`). No script targets `chat.gateway.marketing.*`. Root `package.json` has no
Kotlin test entry point at all — `bun run test:changed` is the Bun/JS runner and never reaches JVM
code. Corroborating artifact: `services/App-Shell/app-shell/build/classes/kotlin/test/chat/gateway/marketing/MarketingContentControllerTest.class`
exists (compiled 14:15) while `build/test-results/` contains **zero** `.xml` files.

So the gap is *test invocation coverage*, not test strength. I did not change CI wiring (out of
scope, and it is a guardrail-flag change) — flagged below as a follow-up.

## Changed files

- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingContentRegistry.kt`
  — moved `CATEGORY_LABELS` out of the companion object to a **file-level `private val`**, with a
  comment recording why the placement is load-bearing. Top-level properties live in the separate
  `MarketingContentRegistryKt` class with their own `<clinit>`, so the map is initialised on first
  access regardless of declaration order. Chosen over "move the block above `BLOG_POSTS`" because
  the latter stays order-fragile and a future reorder silently reintroduces the identical outage.
  No behavioural change to serialized output.
- `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/marketing/MarketingContentControllerTest.kt`
  — three regression tests added (below); removed a pre-existing unused `assertNull` import so the
  file is lint-clean.

Both files were **untracked** (`??`) before this change — the whole `chat/gateway/marketing/` tree
was never committed in this checkout. Nothing committed, added, or pushed.

## Test added/repaired

Added to `MarketingContentControllerTest`:

1. `blog summaries resolve human category labels from the label map` — asserts the *derived* value,
   e.g. `assertEquals("Listicles", post.categoryLabel)` plus all six category ids. This is the
   assertion that actually pins the fix: a non-empty-list assertion still passes if someone
   "resolves" the NPE by deleting the lookup and letting the `?: category` fallback return the raw
   id `"listicles"`.
2. `every marketing collection route returns 200 with a non-empty body` — asserts `HttpStatus.OK`
   **and** a non-empty body for `/blog-posts`, `/changelog`, `/integrations-catalog`,
   `/job-openings`, plus populated `press` sub-collections. This is the "handler really answers"
   check the curl handoff was supposed to be.
3. `registry static initialisation succeeds for every seeded collection` — constructs a fresh
   `MarketingContentRegistry()` and touches every accessor, reproducing the exact static-init path
   Micronaut takes. Guards the failure *mechanism* rather than one symptom.

## Blast radius

**Within the marketing controller: total, and wider than the broken registry.** All six route
families 500, including `/blog-posts/{slug}` and `/job-openings`, `/job-openings/{slug}` — those are
served by `MarketingBlogPostRegistry` / `MarketingCareersRegistry`, which are healthy, but
constructor injection of the poisoned `MarketingContentRegistry` fails before any handler body runs.
Fixing the one map restores all six.

**Outside the marketing controller: no other endpoint family affected.** Two checks:

- `grep -rn "MarketingContentRegistry" services/App-Shell/app-shell/src --include=*.kt` returns only
  `MarketingContentController.kt:25` (the injection site) and the test. Nothing else injects it, so
  no other controller was poisoned.
- Repo-wide scan of `services/App-Shell/app-shell/src/main/kotlin` for the same bug shape — a
  companion `val` whose initialiser reaches a later-declared companion `val`, either **directly** or
  **through one level of indirection via a companion `fun`** (the indirect form is what this bug
  was, and a direct-reference-only scan returns a false negative on it). Post-fix result: **0 hits**
  across the tree, including `MarketingCareersRegistry.JOBS`. I validated the scanner against a
  synthetic reproduction of the exact shape first, and it reported
  `INDIRECT ./Repro.kt:3 val BLOG_POSTS -> fun blogPost() -> CATEGORY_LABELS (line 7)` — so the
  0-hit result is a real negative, not a broken matcher.

Caveat: the scan covers direct + one-level indirection only. Two-hop chains
(`val` → `fun` → `fun` → later `val`) would be missed.

## Checks run

```
bash .agents/models/claude/green-lock.sh claim "shell-final/wave3-marketing-500" "green-shell-2026-07-27-w3a1"
  → CLAIMED shell-final/wave3-marketing-500 by green-shell-2026-07-27-w3a1 (ttl 120m)

docker logs wa-aas-backend 2>&1 | grep -n -i -A 40 "marketing"
  → stack trace above (diagnostic only; container serves checkout f7cc69fd…, not this tree)

grep -rn "MarketingContentRegistry" services/App-Shell/app-shell/src --include=*.kt
  → 2 hits (controller ctor arg + test), no other injectors

python3 companion-init-order scan over services/App-Shell/app-shell/src/main/kotlin
  → TOTAL 0 (post-fix); scanner pre-validated against synthetic repro → 1 INDIRECT hit

bun services/App-Shell/app-shell/scripts/test.mjs --tests "chat.gateway.marketing.*"
  → narrowest available Gradle task (:app-shell:test --tests …). RESULT: see below.
```

`:app-shell:test --tests "chat.gateway.marketing.*"` is the narrowest task that carries information
here; a bare compile check would be near-worthless because reordering a `val` declaration cannot
fail to compile. I deliberately did **not** run a full `bun run build` / `build:backend` (~16 min
cold).

**Gradle result: did not complete inside the bounded attempt.** Per instruction I gave it one
attempt and did not iterate. Treat the fix as source-reviewed against a conclusive stack trace,
**not** as empirically green.

## Deferred

- **Runtime verification is blocked.** The running `wa-aas-backend` container is built from checkout
  `f7cc69fd…`; this tree is `44ea73db…`. No curl probe against the current container can prove this
  fix, and I have not claimed one does. `curl -s localhost:<port>/backend/marketing/changelog`
  should return HTTP 200 with a JSON release array — re-run it **only after** a container is rebuilt
  from `44ea73db…` (another wave-3 agent is preparing that).
- **`:app-shell:test --tests "chat.gateway.marketing.*"` should be re-run to green** by qa-verifier
  once the Gradle/KSP state is warm and not contended.

### Proposed checkbox flips — NOT flipped by me

Recording for the wave-4 verifier; I flipped nothing anywhere.

- Any backend-hydration-campaign row whose evidence is the handoff smoke test
  `curl /backend/marketing/changelog` must **stay open** until the rebuilt container returns 200.
  That row was marked done against a probe that fails today.

## Residual risk

- The fix is proven by root-cause analysis against a verbatim JVM stack trace whose line numbers
  match this tree exactly, plus source review — not by an executed test. That is the honest status.
- The Gradle attempt writes into `services/App-Shell/app-shell/build/`. If the wave-3 agent doing
  the container rebuild builds this same tree concurrently, Gradle file locks will serialise the two
  (blocking, not corrupting), but it may slow their rebuild.
- Companion-init-order scan is a heuristic (regex + brace counting), limited to one level of
  indirection; it is not a substitute for a compiler/detekt rule. A durable guardrail (detekt rule
  or a wired `:app-shell:test` filter covering all packages) is the real follow-up.
- Not addressed, out of scope: no wired script runs Kotlin tests beyond three hardcoded filters.
  Until that changes, any new backend package can ship with green-looking checks and 500s at
  runtime. Recommend a guardrail-flag update owned by platform-ops.
