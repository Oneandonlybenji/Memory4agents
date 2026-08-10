# Gradle Caching Strategy

This repository currently has two independent Gradle workspaces. Together, they represent all current Gradle-backed sub apps in the repository:

- `services/chat-app/chat-gateway`
- `services/sandbox/model-management`

They share the same caching baseline:

- enable Gradle build caching in every workspace
- scope dependency caches by OS, Java version, and Gradle version
- avoid archiving `build/` directories as cache artifacts
- only enable configuration cache or incremental compiler features per workspace after validation

They should not share task output caches blindly. Their dependency caches can be shared when the Java version and operating system match, but task output reuse should stay scoped by workspace and Gradle version.

## Goals

- Reuse downloaded dependencies, plugin artifacts, and transformed jars across runs.
- Reuse task outputs when inputs are unchanged.
- Avoid caching generated runtime folders such as `build/` directly between branches or jobs.
- Keep cache behavior predictable in local shells, CI, and restricted environments.

## Current state

- `services/sandbox/model-management` already enables:
  - `org.gradle.caching=true`
  - `org.gradle.configuration-cache=true`
- `services/chat-app/chat-gateway` now enables:
  - `org.gradle.caching=true`
- `services/chat-app/chat-gateway` still leaves these disabled:
  - `org.gradle.configuration-cache`
  - `ksp.incremental`
  - `kotlin.incremental`

That is intentional for now. The chat gateway build includes Micronaut AOT, KSP, and custom task gating. Those need verification before enabling more aggressive caching.

## Cache layers

### 1. Wrapper and dependency cache

Cache Gradle wrapper distributions and the Gradle user home caches:

- `wrapper/dists`
- `caches/modules-*`
- `caches/jars-*`
- `caches/transforms-*`
- `caches/build-cache-*`
- `caches/<gradle-version>/` when present

Recommended rule:

- Scope by operating system
- Scope by Java major version
- Scope by Gradle version per workspace

For this repo today:

- `chat-gateway` uses Gradle `8.11.1`
- `model-management` uses Gradle `8.14.3`
- Both target JDK `21`

### 2. Task output build cache

Use Gradle's build cache, not archived `build/` folders.

- Keep local build cache enabled in both workspaces.
- If CI adds a remote cache later, treat `main` or a dedicated warm-cache branch as the only writer.
- Feature branches and pull requests should read from the remote cache but avoid writing unless trust boundaries are clear.

### 3. Configuration cache

- Keep enabled for `services/sandbox/model-management`.
- Keep disabled for `services/chat-app/chat-gateway` until compatibility is verified for:
  - `:chat-gateway:prepareDev`
  - `:chat-gateway:build`
  - Micronaut AOT-disabled task graphs
  - KSP-driven compile paths

## Local development

### Chat gateway

The wrapper and Bun scripts default `GRADLE_USER_HOME` to a writable temp path:

- `/tmp/wa-aas-gradle/chat-gateway`

That works for restricted environments, but it is not durable across machine cleanup. For repeat local builds, prefer setting a persistent writable location, for example:

```bash
export GRADLE_USER_HOME="$PWD/.gradle-user-home"
```

Do not commit that directory.

### Model management

This workspace already prefers a repo-local `.gradle/` layout, which is appropriate for local persistence.

## CI strategy

In CI, restore only Gradle-managed caches and key them from stable inputs.

Recommended cache key components:

- OS
- JDK `21`
- Gradle version
- Hash of:
  - `**/gradle.properties`
  - `**/settings.gradle.kts`
  - `**/build.gradle.kts`
  - `gradle/wrapper/gradle-wrapper.properties`
  - `gradle/libs.versions.toml` when present

Recommended restore scope:

- Exact key first
- Fallback to same OS + JDK + Gradle version

Do not cache:

- `**/build/`
- `.kotlin/`
- test reports
- temporary generated runtime outputs outside Gradle's own cache directories

## Workspace-specific guidance

### `services/chat-app/chat-gateway`

Use cache-safe task paths for warm builds:

- Local compile loop: `:chat-gateway:prepareDev`
- Type check loop: `:chat-gateway:compileKotlin`
- CI verification: `:chat-gateway:build`

Do not enable configuration cache here until a validation pass confirms that repeated runs reuse the configuration cache without Micronaut or KSP invalidation failures.

Before enabling incremental Kotlin or KSP here, validate:

- unchanged-source rebuild time
- changed-single-file rebuild time
- annotation processing correctness
- generated source stability

### `services/sandbox/model-management`

This workspace is already in the right baseline state for caching. The main requirement is to make CI preserve its Gradle user home and avoid caching task output folders directly.

## Baseline summary by workspace

| Workspace | Build cache | Configuration cache | Default Gradle home |
| --- | --- | --- | --- |
| `services/chat-app/chat-gateway` | Enabled | Disabled pending validation | `/tmp/wa-aas-gradle/chat-gateway` |
| `services/sandbox/model-management` | Enabled | Enabled | repo-local `.gradle/` |

## Validation checklist

Use this before enabling more aggressive caching in `chat-gateway`:

1. Run `./gradlew --no-daemon :chat-gateway:prepareDev` twice and confirm second-run task reuse.
2. Run `./gradlew --no-daemon :chat-gateway:build` twice and confirm cache hits on unchanged inputs.
3. Trial `org.gradle.configuration-cache=true` in a branch and run:
   - `:chat-gateway:prepareDev`
   - `:chat-gateway:build`
4. Only enable configuration cache permanently if the second run reports reuse and no incompatible tasks.
5. Only then test `kotlin.incremental=true` and `ksp.incremental=true` separately.

## Recommended next step

If this repository adds or updates CI workflows, wire the cache there with a workspace-specific `GRADLE_USER_HOME`, for example `.gradle-user-home/chat-gateway` and `.gradle-user-home/model-management`, so cache restoration is deterministic and isolated.
