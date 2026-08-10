# Repo Size Index & Porting Strategy

**Generated:** 2026-06-24
**Repo:** WA-AAS (`agent-ready-app-shell-repo`) — Bun + Turborepo monorepo
**This checkout:** git **worktree** of `/mnt/a/WA-AAS`, branch `cleanup/app-shell-structure` @ `4ef480de`
**Remote:** `origin git@github.com:Oneandonlybenji/WA-AAS.git`

---

## 1. Folder size index

### Working tree (on-disk, what's actually sitting on this machine)

| Folder | On-disk | What's in it |
| --- | --- | --- |
| `services/` | **3.6 GB** | Kotlin/Gradle backend builds (`target/`, `build/`, `.gradle`) + node_modules |
| `sites/` | **2.2 GB** | Standalone Astro/marketing sites — each site + template has its own `node_modules` |
| `apps/` | **1.1 GB** | Next.js app surfaces + per-app `node_modules` / `.next` |
| `server-launcher/` | 379 MB | Platform runtime artifacts |
| `libraries/` | 160 MB | Shared libs + their `node_modules` |
| `env/` | 104 MB | Env/infra contracts + generated material |
| `.agents/` | 43 MB | Context system, indexes, reports |
| `design_system/` | 6.8 MB | Design-system source |
| `launch/` | 3.2 MB | Root runtime config (compose, boundaries, tsconfig) |
| `scripts/` | 772 KB | Helper scripts |
| `.github/` | 272 KB | CI workflows |
| **TOTAL** | **~7.6 GB** | |

> Note: a full `du` of this tree took **~14 minutes** — this is a slow WSL Docker bind-mount filesystem. That slowness is itself a reason to give the new developer a clean clone on a **native** filesystem (see §4).

### Tracked source (what Git actually stores — the real "source of truth")

Total: **159.6 MB across 15,850 files.** This is what a `git clone` delivers.

| Top-level | Tracked size |
| --- | --- |
| `apps/` | 92.3 MB |
| `sites/` | 29.9 MB |
| `services/` | 16.6 MB |
| `libraries/` | 6.3 MB |
| `design_system/` | 5.5 MB |
| `.agents/` | 5.0 MB |
| `server-launcher/` | 2.2 MB |
| `launch/` | 1.7 MB |
| everything else | < 1 MB |

**The gap is the whole story: 7.6 GB on disk vs 160 MB tracked.** ~98% of the disk footprint is **regenerable** — `node_modules`, Gradle/Kotlin build output, `.next`, `dist/`, `.turbo`. None of it should ever travel between machines.

### Verified clean / dirty

- ✅ **No build artifacts tracked** in git (`dist`, `build`, `.next` → 0 tracked files).
- ✅ **No real `node_modules` contents tracked** — the one hit (`apps/customer-success-app/node_modules`) is a **symlink**, not vendored modules.
- ⚠️ **Asset duplication** — `sites/*` and `apps/customer-success-app/Active/*` are near-identical site trees (`bookwithbenji`, `oneandonlybenji`, `wa-aas`, `yourhvacinfo`, `yoursolarinfo`, `leadcarvan`). The same hero PNGs are committed twice. See §5.
- ⚠️ **Large binary assets in git** — biggest tracked files are 1–2 MB hero PNGs and 0.6–1.1 MB SQL schema packs, several duplicated across `sites/` ↔ `apps/` and `libraries/artifacts/schema-packs/` ↔ `apps/*/db/`.

### Heaviest tracked files (top 12)

```
2.08 MB  sites/yoursolarinfo/public/assets/solar-rooftop-hero.png
2.08 MB  apps/customer-success-app/Active/yoursolarinfo/public/assets/solar-rooftop-hero.png   (dup)
1.83 MB  sites/bookwithbenji/public/assets/booking-hero-v2.png
1.83 MB  apps/customer-success-app/Active/bookwithbenji/public/assets/booking-hero-v2.png       (dup)
1.75 MB  sites/oneandonlybenji/public/assets/brand-hero-v2.png   (+ dup under apps/)
1.55 MB  sites/yoursolarinfo/public/assets/sourced/nrel-solar-sunflowers.png   (+ dup)
1.10 MB  libraries/artifacts/schema-packs/crm/postgres/3002_crm_999_crm-schema-pack.sql
1.10 MB  apps/crm-app/db/postgres-schema/3002_crm_999_crm-schema-pack.sql   (dup)
1.02 MB  services/chat/chat-gateway/.../V70__refresh_crm_airtable_metadata...sql
1.02 MB  libraries/artifacts/schema-packs/crm/postgres/3002_crm_020_crm_airtable_metadata.sql (+ dup)
0.90 MB  finance airtable-raw schema pack (+ dup)
0.88 MB  .agents/knowledge-base/Scrolls/indexes/sql-runtime-drift-report.json
```

---

## 2. Toolchain a new machine needs

- **Bun** `1.3.14+` (declared `packageManager`), **Node** `20.9+`
- **Turborepo** (via Bun)
- **JDK + Gradle** for the Kotlin backends (1,068 `.kt/.kts/.gradle` files under `services/`)
- **Docker / Docker Compose** (`compose.yaml`, profiles) for Postgres + service runtime
- **git** with SSH access to `github.com/Oneandonlybenji/WA-AAS`
- Optional: **SOPS** (repo has `.sops.yaml`) + **gitleaks** (`.gitleaks.toml`) for secret decryption/scanning

---

## 3. Recommended porting strategy — clone, don't copy

**Do NOT rsync/zip the 7.6 GB working tree.** It's slow, it drags dead build state and stale `node_modules` between OSes (Linux node_modules and Gradle caches won't work on macOS/Windows anyway), and it pollutes the new machine. Ship the 160 MB of source via Git and rebuild locally.

### Path A — fresh clone from GitHub (preferred, cleanest)

```bash
# On the new machine:
git clone git@github.com:Oneandonlybenji/WA-AAS.git
cd WA-AAS
bun install                 # rebuilds node_modules from bun.lock — reproducible
cp .env.example .env        # then fill in real secrets (NOT in git — see §4)
bun run check-types         # smoke test the toolchain
bun run dev:frontend        # or dev:crm / dev:chat / etc.
```

The other developer gets `main`. If they need the in-flight branch:
```bash
git fetch origin cleanup/app-shell-structure
git switch cleanup/app-shell-structure
```

**First push the current worktree branch** so it exists on the remote:
```bash
# from this worktree:
git push -u origin cleanup/app-shell-structure
```

### Path B — git bundle (if GitHub access for the new dev isn't ready yet)

A bundle is a single file containing full history, no working-tree cruft:
```bash
# from /mnt/a/WA-AAS (the main checkout):
git bundle create wa-aas.bundle --all      # ~size of .git, far under 7.6 GB
# transfer wa-aas.bundle, then on the new machine:
git clone wa-aas.bundle WA-AAS && cd WA-AAS
git remote set-url origin git@github.com:Oneandonlybenji/WA-AAS.git
bun install
```

### Path C (avoid) — copy the directory

Only if there is no network at all. If you must, **exclude regenerable dirs** so you copy ~160 MB not 7.6 GB:
```bash
rsync -a --info=progress2 \
  --exclude='node_modules/' --exclude='.next/' --exclude='dist/' \
  --exclude='build/' --exclude='target/' --exclude='.gradle/' \
  --exclude='.turbo/' --exclude='coverage/' --exclude='**/reports/' \
  /mnt/a/WA-AAS/ newmachine:/path/WA-AAS/
```
Then run `bun install` on the new machine regardless. (`.gitignore` already lists every one of these — Path A/B get this exclusion for free.)

---

## 4. Secrets & env — the one thing Git does NOT carry

Source is clean and shareable; **secrets are intentionally not in git** and must be provisioned separately:

- `.env.example` is the template (committed). Real `.env*` files are git-ignored.
- `launch/env/deployment-secret-manifest.json` + `server-launcher/launch/env/...` (0.66 MB each) describe the **manifest** of required secrets — use them as the checklist of what the new dev must obtain.
- Repo is wired for **SOPS** (`.sops.yaml`) — if encrypted secret files are shared, the new dev needs the decryption key out-of-band (never commit it).
- Provision the new dev: Postgres connection, payment/email provider keys (Mailgun etc.), Cloudflare tokens. Hand these over a secure channel — **not** in the repo, not in chat.
- After setup, run `bun run security:secrets` to confirm nothing leaked into tracked files.

> See the `security-secrets` skill for what's enforced vs advisory before the new dev commits anything.

---

## 5. "Keep assets & sources clean" — recommended cleanups (optional, do before/after handoff)

These don't block the port but make the shared repo leaner and less confusing:

1. **De-duplicate `sites/` ↔ `apps/customer-success-app/Active/`.** The same site trees and 1–2 MB hero PNGs are committed in both places. Decide one canonical home (the memory note says microsites moved to standalone Astro under `sites/`) and make the other a build-time copy or symlink. Removes several MB of duplicated binaries.
2. **De-duplicate schema packs.** `libraries/artifacts/schema-packs/*` and `apps/*/db/*` carry identical 1 MB SQL packs. Confirm whether the app copies are generated; if so, generate them at build time instead of committing both. (Touching `*.sql`/schema → use the `db-change` skill; CI guards apply.)
3. **Consider Git LFS** for `*.png`/`*.jpg` hero assets if more are coming — keeps clone size flat as the marketing sites grow.
4. **Verify `apps/customer-success-app/node_modules` symlink** resolves on the new OS (symlinks can break on Windows non-WSL). On a fresh `bun install` it's regenerated, so usually a non-issue.

---

## 6. One-page handoff for the other developer

```
1. Install: Bun 1.3.14+, Node 20.9+, JDK+Gradle, Docker, git (SSH key on GitHub).
2. git clone git@github.com:Oneandonlybenji/WA-AAS.git && cd WA-AAS
3. bun install
4. cp .env.example .env  → fill real secrets (get from Benji, secure channel)
5. Read in order: CLAUDE.md → .agents/MEMORY.md → .agents/AGENTS.md → nearest README
6. Smoke test: bun run check-types && bun run lint
7. Run a surface: bun run dev:frontend (or dev:crm / dev:chat / dev:finance)
8. Backend (optional, heavy): docker compose up per launch/ + compose.yaml profiles
9. Before committing: bun run security:secrets ; respect launch/boundaries.yml
```
