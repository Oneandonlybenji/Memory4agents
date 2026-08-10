# App-Shell & Apps — File-Structure Cleanup Strategy

_Companion to `APP_SHELL_DRIFT_REPORT.md`. Grounded in verified facts (inodes, git modes,
workspace globs, reference counts). Two tracks: **Safe** (low-risk, being executed now on branch
`cleanup/app-shell-structure`) and **Structural** (high-risk re-architecture, doc-only — needs
sign-off). Nothing here frames the symlink layer as pure mess: part of it is **deliberate** (see §1)._

---

## 1. What the structure actually is (read this first)

The repo is a Bun + Turborepo monorepo with a **mother-child** shape and a **committed
symlink-aliasing layer** that makes shared things reachable from layer-appropriate paths.

- **Workspace members are `apps/*/src/app`** (and a few explicit extras), _not_ app roots —
  see `package.json:343` `workspaces`. So an app's real package is `apps/<app>/src/app/package.json`.
- **The real home of platform/dev scripts is `apps/app-shell-next/platform-ops/scripts/`.**
  Everything else is a **committed symlink** (git mode `120000`) onto it:
  `scripts` → `services/App-Shell/scripts`; `apps/scripts` → `../scripts`;
  `services/App-Shell/platform-ops` → `apps/app-shell-next/platform-ops`; plus per-subdir links
  (`scripts/dev`, `scripts/db`, …). `readlink -f scripts/dev` →
  `apps/app-shell-next/platform-ops/scripts/dev`. **270 non-node_modules symlinks total.**
- **Deliberate & documented (do NOT "clean up"):** root config symlinks into `launch/`
  (`module-catalog.yml`, `repo.manifest.json`, `tsconfig.base.json`, `turbo.json`, `bun.lock`,
  `bunfig.toml`) — CLAUDE.md calls these "root symlink → launch/" by design.
- **Accidental & harmful (DO clean up):** `apps/customer-success/{services,libraries,scripts}`
  are committed symlinks to the **repo root** — an app pointing at the whole `services/` tree,
  a latent backdoor around the `apps/** ⇏ services/**` boundary (nothing imports through it
  today, so unused, but it defeats the boundary by existence).

**Implication for any move:** app `package.json` build refs (`../../../../scripts/dev/…`) go
*through* the `scripts` alias, so they survive a relocation **if the alias is repointed**. But
the 320 scripts' own **internal** relative paths resolve from the *real* dir — those break
silently if the real dir moves. That is why relocation is Structural-track, not Safe-track.

---

## 2. SAFE track — low-risk, executing now

Each item is reversible, git-tracked, and verified to be unreferenced or cosmetic. Running on
branch `cleanup/app-shell-structure`; verification in §4.

| # | Action | Why safe | Paths |
|---|---|---|---|
| S1 | **Remove the customer-success root-symlink backdoor** — `git rm` the 3 committed symlinks | Unreferenced (build uses the root `scripts` alias 4 levels up, not these); not workspace members; closes a boundary backdoor | `apps/customer-success/{services,libraries,scripts}` |
| S2 | **Delete npm lockfile in a Bun repo** | Inert artifact; Bun uses `launch/bun.lock` | `apps/project-management/package-lock.json` |
| S3 | **Normalize chat-app build-path spelling** → root `scripts/dev/…` like every peer | Resolves to the **same inode** via the alias — purely cosmetic | `apps/chat-app/src/app/package.json:7-18` |
| S4 | **Fix crm-tool root TS version** `^5` → `^6.0.3` | Aligns the lone version outlier; file kept (aggregate scripts delegate via `--cwd src/app`) | `apps/crm-tool/package.json:75` |
| S5 | **Remove orphaned `tech/schema_finance`** | Unused in tech (drizzle points at `src/lib/db/schema.ts`; no refs); finance owns this data | `apps/tech/schema_finance/` |
| S6 | **Rename misspelled `project_mangement_components` → `project_management_components`** + update the unique token across ~7 code files, the lint script, and docs | The token is unique → token-replace can't over-match; only ~6 real code refs (rest are regenerable `.next/`) | `apps/project-management/src/app/` + `…/package.json:19-20` |

**Deliberately NOT in the safe track** (and why): finance `schema_finance` *restoration* (run
finance's own generator — needs DB/env, S5 only removes the stray copy); root `package.json`
*removal* for crm-tool/project-management (referenced by aggregate tooling — version-fix only);
`apps/customer-success/Active/wa-aas` (a **registered workspace member** per `package.json:346` —
load-bearing, see §3); `tmp/`, `tmp_projects_test/` (ambiguous git state); sandbox toolchain
(intentional, `admin-only`); the broader `project_` / `projects_` / `project_management_` prefix
inconsistency (naming-policy decision, not just a typo).

---

## 3. STRUCTURAL track — high-risk, doc-only (needs sign-off)

These are real improvements but carry large blast radius. Listed so they're captured; **not**
executed. Each needs its own branch, owner sign-off, and a green full `qa` run.

### ST1 — Decide & document the canonical script home (do this before any move)
Today the real dir is `apps/app-shell-next/platform-ops/scripts/` — platform-wide tooling
physically inside the mother **app**, which contradicts the repo's own layering (tooling belongs
in `services/` or `launch/`). Option A (low-effort): keep the location, **document** the alias
graph in one manifest + add a guard test that asserts each alias's target. Option B (high-effort):
relocate the real dir to `services/App-Shell/platform-ops/scripts/`, invert the symlink direction,
and audit all 320 scripts' internal relative paths. **Recommend A first**; B only with a dedicated
migration.

### ST2 — De-load the mother app
`apps/app-shell-next/` currently also hosts repo-wide concerns: `model-inventory/`,
`design_system/`, `content/`, `desktop/`, `mobile/`, `mobile-app/`, `platform/`, `platform-ops/`.
Per layer rules these belong under `services/App-Shell/*`, `design_system/`, or `launch/`. Move
incrementally, one concern per PR, repointing the workspace globs (`package.json:347-352`) and
aliases as you go. Highest risk; sequence last.

### ST3 — Collapse multi-hop symlink chains
`root scripts → services/App-Shell/scripts → [per-subdir] → app-shell-next/platform-ops/scripts`
is 2–3 hops. Flatten to single-hop aliases off one documented root. Pairs with ST1.

### ST4 — Resolve `customer-success/Active/wa-aas` (client site as workspace member)
A static client deliverable is a registered workspace (`package.json:346`) with its own
root-symlinks. Decide: promote to a real app surface, move to a `clients/` area, or drop from the
workspace. Architectural call — not cleanup.

### ST5 — Backend buildout (from the drift report, tracked here for completeness)
`legal` / `customer-success` / `product` run on seed data because the gateway has no controller
for them. Separate workstream: add `LegalController` etc. to `services/chat/chat-gateway` using
`crm`/`creative` as the template. Not a file-structure task.

---

## 4. Verification (safe track)

After S1–S6, on the branch:
```bash
# imports still resolve in the renamed app + touched apps
bun run --cwd apps/project-management/src/app check-types
bun run --cwd apps/chat-app/src/app check-types
# no dangling refs to the old misspelled token (excluding regenerable build output)
git grep -n project_mangement_components -- ':!*.next/*' || echo "clean"
# the removed symlinks are gone and nothing references them
git status --short
```
Expected: check-types pass on touched apps, zero non-`.next` hits for the old token, and a diff
limited to the S1–S6 paths. Full `bun run qa` is recommended before merge but not required for
these low-risk edits.

---

## 5. Recommended sequence

1. **Now:** Safe track S1–S6 on `cleanup/app-shell-structure` → verify → PR.
2. **Next PR:** ST1 Option A (document alias graph + guard test) — cheap, high clarity payoff.
3. **Then, each with sign-off:** ST3 (flatten chains), ST4 (Active/wa-aas decision).
4. **Last, dedicated migration:** ST2 (de-load mother app), ST1 Option B if still wanted.
5. **Parallel, separate owner:** ST5 backend controllers.
6. After any structure/ownership change: `bun run memory:refresh` to regenerate `.agents/MEMORY.md`.
