# Build Optimization Best Practices

This guide applies current build-performance practices to this repository's Bun, Turborepo, Gradle, GitHub Actions, and Docker setup. Treat it as the cross-repo baseline before adding new build infrastructure.

## Current State

- The repository manifest identifies this as a Bun-managed app-shell monorepo using Turborepo.
- Root build commands flow through [package.json](../../../package.json) and local build orchestration scripts.
- Turborepo task behavior is defined in [turbo.json](../../../turbo.json). Current `build` and `build:ci` tasks depend on upstream builds, hash `.env*`, declare backend-related env vars, and cache `dist/**`, `.next/**`, and `build/**` while excluding `.next/cache/**`.
- Pull request CI already runs affected-style checks through `bun run changed:build --base ...` in [ci.yml](../../../.github/workflows/ci.yml).
- Gradle cache guidance for backend workspaces lives in [gradle-caching-strategy.md](gradle-caching-strategy.md).
- Docker runtime guidance lives in [env/infra/docker](../../../env/infra/docker/README.md), with executable Compose and Dockerfile sources under `launch/`.

## Core Practices

### Incremental builds

Incremental builds only work when the build system can trust task inputs and outputs. Keep source inputs narrow, declare generated outputs, and avoid writing undeclared files outside the task's output directory.

For Turborepo tasks, prefer explicit `inputs`, `outputs`, and `env` entries when a task depends on files or variables outside default source discovery. Turborepo hashes task inputs and restores declared outputs on cache hits, so missing outputs cause cache hits that do not restore the files callers expect. Use `turbo run <task> --summarize` or `--dry` when a task misses cache unexpectedly. Source: [Turborepo caching](https://turborepo.dev/docs/crafting-your-repository/caching).

For Gradle tasks, keep task inputs and outputs declared through Gradle APIs so unchanged tasks report `UP-TO-DATE` and cache-restored tasks report `FROM-CACHE`. Source: [Gradle incremental builds and build caching](https://docs.gradle.org/current/userguide/gradle_optimizations.html).

### Build graph systems

Use the graph before adding custom orchestration. Turborepo builds its package graph from workspace dependencies and its task graph from `turbo.json`; `dependsOn: ["^build"]` means a package's dependency builds run before its own build. Source: [Turborepo package and task graph](https://turborepo.dev/docs/core-concepts/package-and-task-graph).

Best practice for this repo:

- Keep package dependencies accurate instead of scripting manual build order.
- Keep shared code in packages, contracts, or platform-owned modules rather than importing between sub-apps.
- Use `turbo run build --graph` when changing task dependencies.
- Keep generated clients and contracts as explicit inputs or package dependencies so downstream tasks rebuild when contracts change.

### Remote caching

Remote cache is the first scale lever after local deterministic tasks. It should share validated task outputs between CI and developers without allowing untrusted branches to poison shared cache entries.

Recommended posture:

- Enable Turborepo remote cache for CI and developers once task inputs and outputs are stable.
- Let trusted `main` or release workflows write shared cache entries.
- Let pull requests read cache, but avoid writing from forks or untrusted branches.
- Hash every environment variable that changes task output by listing it under task `env`, not only `passThroughEnv`.
- Do not cache secrets or outputs that embed secrets.
- Disable cache for persistent servers, watchers, destructive scripts, and tasks whose outputs are larger or slower to transfer than to rebuild.

Turborepo stores local task results under `.turbo/cache` and can share them with teammates and CI through remote caching. Source: [Turborepo remote caching](https://turborepo.dev/docs/crafting-your-repository/caching#remote-caching).

Gradle can use local and remote build caches together, checking local cache first and then remote cache when configured. Source: [Gradle build cache](https://docs.gradle.org/current/userguide/build_cache.html).

For GitHub Actions dependency caches, use keys that include runner OS, tool versions, and dependency lock/config hashes, with restore keys only for safe fallback layers. GitHub's cache action searches exact keys, partial matches, restore keys, and then the default branch when allowed by scope. Source: [GitHub Actions dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching).

### Parallel execution

Parallelism should respect the task graph. In Turborepo, do not use deprecated `--parallel` for normal builds because it ignores dependency ordering and dependency awareness. Use graph-aware task definitions and tune `--concurrency` when the runner has spare CPU and memory. Source: [Turborepo run reference](https://turborepo.dev/docs/reference/run#--parallel).

Practical defaults:

- Use default Turbo scheduling for `build`, `build:ci`, `lint`, and `check-types`.
- Increase `--concurrency` only after measuring CPU, memory, and I/O saturation in CI.
- Split CI jobs by task class only when logs, timeouts, or runner resource pressure justify it.
- Avoid running multiple package managers or Docker image builds in parallel on small runners unless cache mounts are isolated.

### Affected-only builds

Affected-only builds reduce PR latency by running tasks only for changed projects and dependents. This repo already exposes `bun run changed:build`, so prefer improving that path before introducing another affected engine.

Best practice:

- In PR CI, compare against the PR base SHA or last successful main SHA.
- In main CI, keep a full validation path or rerun all changes since the last successful main build.
- Treat lockfile, root config, shared contract, and build-script changes as broad invalidators.
- Publish the affected project list in CI logs when diagnosing missed work.

Turborepo has an `--affected` mode for packages affected by changes on the current branch. By default, it is equivalent to `--filter=...[main...HEAD]`, so CI checkouts need enough Git history for that comparison. Source: [Turborepo run reference](https://turborepo.dev/docs/reference/run#--affected).

Nx documents the same general model: use Git history plus the project graph to identify changed projects and dependents, then run tasks for that subset. It also notes affected runs are strongest when paired with remote caching and distribution. Source: [Nx affected](https://nx.dev/docs/features/ci-features/affected).

### Distributed builds

Distributed builds are useful after local parallelism and remote cache hit rate are healthy. They add runner cost, coordination, log collection, and cache-security work, so they should be introduced for measured bottlenecks rather than by default.

Use this threshold:

- Stay with Turborepo local graph execution when CI is mostly cache misses from inaccurate inputs, install time, or Docker layer misses.
- Add remote cache before distributed workers.
- Consider distributed task execution when graph-aware tasks remain CPU-bound after cache improvements and regularly exceed CI time budgets.
- Consider Bazel-style remote execution only for highly hermetic builds with explicit inputs, outputs, tools, and environment.

Nx describes distribution as running graph-ordered work across multiple machines after affected runs and remote caching are no longer enough. Source: [Nx parallelization and distribution](https://nx.dev/docs/concepts/ci-concepts/parallelization-distribution).

Bazel remote execution distributes build and test actions across machines, but requires stricter build constraints and reproducible action definitions. Source: [Bazel remote execution](https://bazel.build/remote/rbe). Bazel remote caching also illustrates the core model: actions declare inputs, output names, command line, and environment variables, and reproducible outputs can be reused across machines. Source: [Bazel remote caching](https://bazel.build/remote/caching).

### Docker layer caching

Docker image builds should be optimized separately from Turborepo task caching. Layer cache depends on Dockerfile order, build context, and BuildKit cache/export settings.

Best practice:

- Keep `.dockerignore` tight so source control history, test output, local caches, and `node_modules` do not enter build context.
- Copy dependency manifests before application source so dependency installation layers are reused when source changes.
- Put expensive, stable steps before volatile source-copy and app-build steps.
- Use BuildKit cache mounts for package-manager caches where supported.
- Use external cache for CI image builds through registry or GitHub Actions cache backends.
- Give each image a distinct cache scope; otherwise multiple image builds can overwrite each other's cache.

Docker recommends ordering layers from stable/expensive to volatile, keeping context small, using cache mounts, and using external cache for ephemeral CI builders. Sources: [Docker build cache optimization](https://docs.docker.com/build/cache/optimize/) and [Docker GitHub Actions cache backend](https://docs.docker.com/build/cache/backends/gha/).

### Precompiled artifacts

Precompiled artifacts are useful when an output is expensive, stable, and consumed by multiple workflows. They are risky when they hide source changes, contain environment-specific paths, or bypass the normal dependency graph.

Use precompiled artifacts for:

- Release bundles produced from trusted main builds.
- Generated clients/contracts when generated output is treated as a versioned artifact.
- Large backend or frontend bundles that are tested before publication and reused only by deploy jobs.

Do not use precompiled artifacts for:

- PR validation that should prove the branch builds from source.
- Outputs that embed local paths, secrets, timestamps, or machine-specific values.
- Replacing dependency caches such as Bun, Gradle, or Docker layer caches.

Artifact rules:

- Name artifacts by commit SHA and build profile.
- Attach provenance: source SHA, command, tool versions, and environment profile.
- Keep retention short for CI-only artifacts.
- Verify artifact contents before deploy.

## Adoption Order

1. Tighten Turbo task definitions: verify each cacheable task declares the files, env vars, and outputs that affect behavior.
2. Measure local cache hits with repeated `turbo run build --summarize` and Gradle `UP-TO-DATE` / `FROM-CACHE` labels.
3. Enable Turborepo remote cache for trusted CI writers and developer readers.
4. Keep PR builds affected-only through `bun run changed:build`, and document broad invalidators in that script when discovered.
5. Improve Docker image builds with BuildKit cache mounts and external cache only where image build time is a measured bottleneck.
6. Evaluate distributed execution only after remote cache, affected-only builds, and Docker layer caching are stable.

## Validation Checklist

- `bun run quality:readmes`
- `bun run quality:git:clean`
- For Turbo changes: run the same cacheable task twice and inspect cache hits with `--summarize`.
- For Gradle changes: run the same task twice and confirm unchanged tasks are `UP-TO-DATE` or `FROM-CACHE`.
- For Docker changes: build twice with BuildKit and confirm dependency-install layers or cache mounts are reused.

## Source References

- [Turborepo caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Turborepo package and task graph](https://turborepo.dev/docs/core-concepts/package-and-task-graph)
- [Turborepo run reference](https://turborepo.dev/docs/reference/run)
- [Gradle incremental builds and build caching](https://docs.gradle.org/current/userguide/gradle_optimizations.html)
- [Gradle build cache](https://docs.gradle.org/current/userguide/build_cache.html)
- [Docker build cache optimization](https://docs.docker.com/build/cache/optimize/)
- [Docker GitHub Actions cache backend](https://docs.docker.com/build/cache/backends/gha/)
- [GitHub Actions dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)
- [Nx affected](https://nx.dev/docs/features/ci-features/affected)
- [Nx parallelization and distribution](https://nx.dev/docs/concepts/ci-concepts/parallelization-distribution)
- [Bazel remote execution](https://bazel.build/remote/rbe)
- [Bazel remote caching](https://bazel.build/remote/caching)
