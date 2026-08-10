# Server Launcher VM OS Recommendation Report

**Date:** 2026-06-29  
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/ea900374fb159bd7fda5a596bd042caafbafa666376c02b6bc3e04b3fcd9ee91`  
**Scope:** Identify the Linux distribution and VM baseline that should host the WA-AAS server launcher, the App Shell UI, and the Ubuntu Server Access control surface.

## Executive Recommendation

Install **Ubuntu 26.04 LTS Desktop x86_64** for the VM if the machine needs to launch the desktop server launcher and show the UI locally.

Use **Ubuntu Server 26.04 LTS plus Xfce/xrdp** if the machine will mostly run headless and operators will access it through RDP or browser/VNC. This keeps the OS lighter while still allowing the Electron launcher and browser-hosted UI to run.

Use **Ubuntu 24.04 LTS Desktop** only as the conservative compatibility fallback. It has the broader mature ecosystem baseline, but this repo currently wants Java 25, so a 24.04 image needs an explicit JDK 25 install path.

## Why Ubuntu 26.04 LTS

The active checkout is already running in an Ubuntu 26.04 LTS WSL2 environment:

```text
PRETTY_NAME="Ubuntu 26.04 LTS"
VERSION_ID="26.04"
```

The repo preflight and local tool checks passed the important runtime requirements in that environment:

| Requirement | Current proof |
| --- | --- |
| Bun | `1.3.14`, matching root `packageManager` |
| Node | `v22.22.2`, above the repo minimum `>=20.9` |
| Docker | runtime ready in `preflight-runtime --mode dev` |
| Java | `25.0.3`, above the repo Java 25 preflight threshold |
| Turbo | `node_modules/.bin/turbo` present |

This matters because the launcher and backend stack are not just a static web app. They expect a local Linux toolchain, Docker, Bun, Node, Java, and enough RAM for Next, Gradle/Kotlin, and Docker dependencies to coexist.

## Repo Evidence

### Server Launcher Shape

The desktop launcher lives at `server-launcher/src/app` and is an Electron app for the local WA-AAS dev stack. The README describes a launch cockpit with profile selection, Launch/Stop, delivery checks, logs, a command console, run scripts, model usage, and environment controls.

The launcher README states the local prerequisites directly:

- Bun must be on `PATH`, or `BUN_EXECUTABLE` must be set.
- Docker must be on `PATH`, or `DOCKER_EXECUTABLE` must be set.
- WSL-specific browser/log opening is handled separately through Windows-side openers.

Key file: `server-launcher/src/app/README.md`

### Server Coordinator Shape

The server coordinator exists at `scripts/dev/run-root-server.mjs` through the root `scripts` symlink. A dry run resolved this plan:

```text
Scope: profile:legacy-full
Managed units: 15: front-end, shell, chat, crm, projects, success, finance, creative, product, legal, tech, game, sandbox, backend, model-management
Build command: bun --no-install scripts/dev/run-root-build.mjs --env local --scope profile:legacy-full
Start command: bun --no-install scripts/dev/start-workspace.mjs --scope profile:legacy-full
```

This proves the server launcher target is a full local build-and-start orchestration, not a single app server.

Key file: `apps/app-shell-app/platform-ops/scripts/dev/run-root-server.mjs`

### Toolchain Minimums

The runtime preflight encodes these minimums:

- Bun version from root `packageManager`, currently `bun@1.3.14`
- Node minimum from root `engines.node`, currently `>=20.9`
- Java minimum `25.0.0` when Java is required
- Docker runtime required for dev unless backend env intentionally skips Docker deps

Key file: `apps/app-shell-app/platform-ops/scripts/dev/preflight-runtime.mjs`

### Docker Runtime Dependencies

The local Compose stack includes:

- `postgres:16`
- `redis:7-alpine`
- `docker.redpanda.com/redpandadata/redpanda:v24.3.5`
- `minio/minio`
- optional backend/App Shell containers

The backend Docker image is explicitly built on `eclipse-temurin:25-jdk`, with Bun and Node copied in.

Key files:

- `launch/compose.yaml`
- `launch/Dockerfile.backend-dev`

### Ubuntu Server Access UI Status

The Ubuntu Server Access page exists in App Shell, but it is currently a static/mock operations UI:

- `serverNodes` are hardcoded.
- IPs, uptime, CPU, memory, storage, latency, and tmux labels are static values.
- terminal history is simulated.
- command execution only appends a "queued" line and shows a toast.

That means the VM can host the UI today, but the page is not yet a real server-control plane. To make it operational, it needs a backend or launcher IPC bridge for live telemetry, SSH/session brokering, and command execution.

Key file: `apps/app-shell-app/shell_pages/UbuntuServerAccessPage.tsx`

### `69. OS` Prototype Status

`server-launcher/03-platform-runtime/69. OS` is a Vite/React code bundle imported from a Figma/design source. It is not a bootable Linux OS image.

Its README says to run `npm i` and `npm run dev`, and `src/main.tsx` mounts a React `App`. A local `bun --no-install run --cwd 'server-launcher/03-platform-runtime/69. OS' build` failed because `vite` was not available from that package context. Treat this as a prototype app packaging issue, not an OS decision.

Key path: `server-launcher/03-platform-runtime/69. OS`

## Recommended VM Profile

| Resource | Recommended | Minimum for narrow promoted profile |
| --- | ---: | ---: |
| CPU | 8 vCPU | 4 vCPU |
| RAM | 32 GB | 16 GB |
| Disk | 200 GB SSD | 100 GB SSD |
| OS | Ubuntu 26.04 LTS Desktop x86_64 | Ubuntu 26.04 LTS Server + Xfce/xrdp |
| Docker | Docker Engine + Compose plugin | same |
| Java | JDK 25 | same |
| Browser | Chrome/Chromium plus `xdg-utils` | same |

Use the 32 GB profile for `legacy-full`, `all-apps`, Gradle/Kotlin work, model-management, and concurrent Docker services. Use 16 GB only if the launcher defaults to the promoted `full` profile and heavier profiles are treated as manual verification runs.

## Package Baseline

Install these on the VM image:

```sh
sudo apt-get update
sudo apt-get install -y \
  ca-certificates curl gnupg git unzip jq lsof xdg-utils \
  build-essential pkg-config python3 python3-pip \
  openssh-client tmux rsync \
  chromium-browser
```

Install Docker Engine and the Docker Compose plugin from Docker's official Ubuntu repository. Then install:

- Bun `1.3.14`
- Node 22 or 24
- JDK 25, preferably Temurin 25 or the Ubuntu 26.04 OpenJDK 25 package if available in the chosen image
- Rust/Cargo only if the `69. Browser` Rust shell is in scope

For a headless VM, add:

```sh
sudo apt-get install -y xfce4 xrdp
```

For a full desktop VM, install Ubuntu Desktop directly and keep `xdg-utils` available so Electron can open URLs and logs through the local desktop session.

## Current Gaps Before Baking The VM Image

| Gap | Status | Why it matters |
| --- | --- | --- |
| Root `server` alias is missing | Open | `run-root-server.test.ts` expects `package.json.scripts.server`, but root `package.json` currently has `build`, `dev`, and `start` only. |
| Root `launcher:*` aliases are missing in this checkout | Open | `server-launcher/src/app/README.md` documents `launcher:dev`, `launcher:smoke`, `launcher:logs:summary`, and `launcher:build:win`, but root `package.json` does not expose them. |
| `run-root-server.test.ts` has stale expected package names | Open | The dry run returns `customer-success-app` and `game-app`; the test still expects `customer-success` and `game`. |
| Ubuntu Server Access uses static data | Open | The UI is useful visually but cannot manage the VM until wired to real telemetry and action APIs. |
| `69. OS` prototype build is not package-ready | Open | Local build failed because `vite` was unavailable in that package context. |
| Full live launch was not rerun in this report | Partial | This report proves planner/preflight shape, not a live end-to-end desktop launch. |

## Recommended Implementation Sequence

1. Add/repair the root aliases expected by the launcher docs and tests:
   - `server`
   - `launcher:dev`
   - `launcher:smoke`
   - `launcher:logs:summary`
   - `launcher:build:win`
2. Refresh `run-root-server.test.ts` expected package names to match the current planner.
3. Build a disposable Ubuntu 26.04 LTS Desktop VM with the package baseline above.
4. Run:

```sh
bun apps/app-shell-app/platform-ops/scripts/dev/preflight-runtime.mjs --mode verify --json
bun apps/app-shell-app/platform-ops/scripts/dev/preflight-runtime.mjs --mode dev --json
bun --no-install scripts/dev/run-root-server.mjs --dry-run
bun run --cwd server-launcher/src/app check-types
```

5. Start the promoted stack through the launcher or direct root command.
6. Open App Shell and verify `/tools/ubuntu-server-access` renders in the VM browser.
7. Replace static Ubuntu Server Access data with a real control-plane source:
   - local host telemetry (`/proc`, `df`, Docker API, or a backend endpoint)
   - tmux/session inventory
   - command execution through the launcher terminal manager or a restricted backend action API
   - explicit audit logging for privileged actions

## Decision Record

**Decision:** Use Ubuntu 26.04 LTS Desktop x86_64 for the VM that launches the server launcher and UI.

**Rationale:** It matches the current working OS family, satisfies the repo's modern toolchain needs, has a clean path for Docker/Bun/Node/JDK 25, and can run Electron plus browser-hosted App Shell UI without WSL-specific open-path workarounds.

**Fallback:** Ubuntu 24.04 LTS Desktop is acceptable if driver, host-provider, or desktop compatibility problems appear on 26.04. If using 24.04, explicitly provision JDK 25 and verify Docker/Bun/Electron before calling the VM image ready.

## External References To Recheck Before Image Bake

- Ubuntu 26.04 release notes: https://documentation.ubuntu.com/release-notes/26.04/
- Ubuntu 24.04 release notes: https://discourse.ubuntu.com/t/noble-numbat-release-notes/39890
- Docker Engine on Ubuntu: https://docs.docker.com/engine/install/ubuntu/
- Bun installation: https://bun.com/docs/installation

These are support/runtime references, not proof that this checkout launches end-to-end. The authoritative checkout proof remains the local preflight, dry-run planner, and eventual live launcher run.
