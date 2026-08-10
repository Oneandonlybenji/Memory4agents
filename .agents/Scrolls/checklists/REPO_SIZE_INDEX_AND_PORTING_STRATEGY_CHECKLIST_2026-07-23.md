---
status: active
source-report: .agents/reports/platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md
source-basename: REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/REPO_SIZE_INDEX_AND_PORTING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# REPO_SIZE_INDEX_AND_PORTING_STRATEGY — execution checklist

Source report: `REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md` (`.agents/reports/platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Repo Size Index & Porting Strategy — sections: 1. Folder size index; 2. Toolchain a new machine needs; 3. Recommended porting strategy — clone, don't copy; 4. Secrets & env — the one thing Git does NOT carry; 5. "Keep assets & sources clean" — recommended cleanups (optional, do before/after handoff); 6. One-page handoff for the other developer.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Folder size index

- [ ] Assess & close: ✅ **No build artifacts tracked** in git (`dist`, `build`, `.next` → 0 tracked files).
- [ ] Assess & close: ✅ **No real `node_modules` contents tracked** — the one hit (`apps/customer-success-app/node_modules`) is a **symlink**, not vendored modules.
- [ ] Assess & close: ⚠️ **Asset duplication** — `sites/*` and `apps/customer-success-app/Active/*` are near-identical site trees (`bookwithbenji`, `oneandonlybenji`, `wa-aas`, `yourhvacinfo`, `yoursolarinfo`, `leadcarvan`). The same hero PNGs are committed twice. See §5.
- [ ] Assess & close: ⚠️ **Large binary assets in git** — biggest tracked files are 1–2 MB hero PNGs and 0.6–1.1 MB SQL schema packs, several duplicated across `sites/` ↔ `apps/` and `libraries/artifacts/schema-packs/` ↔ `apps/*/db/`.

### Phase 3 — 2. Toolchain a new machine needs

- [ ] Assess & close: **Bun** `1.3.14+` (declared `packageManager`), **Node** `20.9+`
- [ ] Assess & close: **Turborepo** (via Bun)
- [ ] Assess & close: **JDK + Gradle** for the Kotlin backends (1,068 `.kt/.kts/.gradle` files under `services/`)
- [ ] Assess & close: **Docker / Docker Compose** (`compose.yaml`, profiles) for Postgres + service runtime
- [ ] Assess & close: **git** with SSH access to `github.com/Oneandonlybenji/WA-AAS`
- [ ] Assess & close: Optional: **SOPS** (repo has `.sops.yaml`) + **gitleaks** (`.gitleaks.toml`) for secret decryption/scanning

### Phase 4 — 4. Secrets & env — the one thing Git does NOT carry

- [ ] Assess & close: `.env.example` is the template (committed). Real `.env*` files are git-ignored.
- [ ] Assess & close: `launch/env/deployment-secret-manifest.json` + `server-launcher/launch/env/...` (0.66 MB each) describe the **manifest** of required secrets — use them as the checklist of what the new dev must obtain.
- [ ] Assess & close: Repo is wired for **SOPS** (`.sops.yaml`) — if encrypted secret files are shared, the new dev needs the decryption key out-of-band (never commit it).
- [ ] Assess & close: Provision the new dev: Postgres connection, payment/email provider keys (Mailgun etc.), Cloudflare tokens. Hand these over a secure channel — **not** in the repo, not in chat.
- [ ] Assess & close: After setup, run `bun run security:secrets` to confirm nothing leaked into tracked files.

### Phase 5 — 5. "Keep assets & sources clean" — recommended cleanups (optional, do before/after handoff)

- [ ] Assess & close: **De-duplicate `sites/` ↔ `apps/customer-success-app/Active/`.** The same site trees and 1–2 MB hero PNGs are committed in both places. Decide one canonical home (the memory note says microsites moved to standalone Astro under `sites/`) and make the other a build-time copy or symlink. Removes several MB of duplicated binaries.
- [ ] Assess & close: **De-duplicate schema packs.** `libraries/artifacts/schema-packs/*` and `apps/*/db/*` carry identical 1 MB SQL packs. Confirm whether the app copies are generated; if so, generate them at build time instead of committing both. (Touching `*.sql`/schema → use the `db-change` skill; CI guards apply.)
- [ ] Assess & close: **Consider Git LFS** for `*.png`/`*.jpg` hero assets if more are coming — keeps clone size flat as the marketing sites grow.
- [ ] Assess & close: **Verify `apps/customer-success-app/node_modules` symlink** resolves on the new OS (symlinks can break on Windows non-WSL). On a fresh `bun install` it's regenerated, so usually a non-issue.

### Phase 6 — 6. One-page handoff for the other developer

- [ ] Assess & close: Install: Bun 1.3.14+, Node 20.9+, JDK+Gradle, Docker, git (SSH key on GitHub).
- [ ] Assess & close: git clone git@github.com:Oneandonlybenji/WA-AAS.git && cd WA-AAS
- [ ] Assess & close: bun install
- [ ] Assess & close: cp .env.example .env → fill real secrets (get from Benji, secure channel)
- [ ] Assess & close: Read in order: CLAUDE.md → .agents/MEMORY.md → .agents/AGENTS.md → nearest README
- [ ] Assess & close: Smoke test: bun run check-types && bun run lint
- [ ] Assess & close: Run a surface: bun run dev:frontend (or dev:crm / dev:chat / dev:finance)
- [ ] Assess & close: Backend (optional, heavy): docker compose up per launch/ + compose.yaml profiles

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
