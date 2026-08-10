# Bun Local Development Resource Guidance

## Goal
Tune local hardware for this repo’s workspace build/dev commands.

## What `bun run dev` starts by default
- `bun run dev` executes `scripts/dev/run-root-dev.mjs` with scope `all`.
- Default profile (`all`) runs shell + backend + frontend + model-management plus repo-wide build prep.
- Backend development also starts Docker dependencies unless disabled:
  - `postgres`
  - `redis`
  - `redpanda`
- Backend Java settings include JVM memory defaults around ~2.8 GB combined (`-Xmx2g`, `-XX:MaxMetaspaceSize=768m`).

## Recommended hardware
- Minimum viable local experience: **4 vCPU, 16 GB RAM**
- Comfortable baseline: **6–8 vCPU, 16–24 GB RAM**
- Best productivity for heavy parallel local work: **8 vCPU, 32 GB RAM**

## Workload profiles
- `bun run dev` (default `all`): full stack + services + frontend apps + Docker deps → highest memory/CPU.
- `bun run dev` uses dev defaults aligned to **8 vCPU / 32 GB RAM** via `--build-profile local-8-core` and Turbo dev concurrency capped around 8.
- `bun run dev -- --frontend-only` or frontend-focused profile: lighter; avoids backend JVM + most Docker overhead.
- `bun run dev -- --scope services` (or equivalent): useful when focusing on backend, still Java + service processes.

## Practical tuning
- Start with profile-based mode for your task before enabling full stack.
- If you run frequent hot-reload cycles, prefer a lighter profile and start full stack only when needed.
- For backend-only work on lower-spec machines, keep nonessential frontend dev tasks off and limit parallelism where possible.
