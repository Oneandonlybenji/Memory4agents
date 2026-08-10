# Design System Consumption & Drift Audit — 2026-07-21

Scope: how `apps/**` consume `@wa-aas/design-system-base` (tokens) and `@wa-aas/ui-kit`
(components), where the enforcement toolchain has drifted, and what to do next.

Method: ran the existing gates rather than re-deriving an audit. Every number below is
from a command executed on this checkout today, not from a committed doc.

---

## 1. Consumption map (measured)

Every app depends on both DS packages. Import-level counts (excluding `node_modules`):

| App | files importing `@wa-aas/design-system-base` | files importing `@wa-aas/ui-kit` | files importing legacy `@wa-aas/ui` |
| --- | ---: | ---: | ---: |
| app-shell-app | 5 | 755 | 0 |
| creative-app | 3 | 184 | 0 |
| crm-app | 2 | 124 | 0 |
| product-app | 5 | 70 | 0 |
| chat-app | 1 | 59 | 0 |
| customer-success-app | 2 | 48 | 0 |
| finance-app | 2 | 45 | 0 |
| tech-app | 2 | 39 | 0 |
| project-management-app | 1 | 25 | 0 |
| legal-app | 2 | 11 | 0 |
| game-app | 1 | 3 | 0 |
| front-end | 3 | 0 | 0 |

**Good news, and it is worth stating plainly:** the `ui-kit` vs legacy `ui` split is
effectively *closed at the app layer*. 1,363 app files import `@wa-aas/ui-kit`; **zero**
app files import `@wa-aas/ui`. The only remaining `"@wa-aas/ui"` dependency declaration
is `apps/app-shell-app/platform/ui/package.json` — i.e. the legacy package itself. The
historical "which apps are on the old kit" trap no longer describes reality.

Token consumption is deliberately narrow (1–5 CSS/TS entrypoints per app) — apps pull the
DS through a style entrypoint, not scattered per-component imports. That is the right
shape and it is holding.

---

## 2. Gate results (run today)

| Gate | Result |
| --- | --- |
| `design_system/base` → `check:intake` | ✅ pass (library catalog OK) |
| `design_system/base` → `tokens:vendor:check` | ✅ pass (0 template dirs out of sync) |
| `design_system/base` → `motion:sites:check` | ✅ pass (7 sites in sync) |
| `design_system/base` → `check:css-layout` | ❌ fail — 1 file |
| `quality:app-style-contracts` | ❌ fail — 3 apps |
| `audit:design-tokens --check --fail-on-debt` | ❌ fail — 43 debt files / 3,217 findings |
| `generate:app-tokenization-checklists` | 💥 **crashes** (see §4) |

### 2a. `check:css-layout` — 1 violation
```
runtime app CSS must consume design-system tokens through package exports:
  apps/project-management-app/src/style/app.css
```

### 2b. `quality:app-style-contracts` — 3 apps
- **projects (project-management-app)** — 10 tracked tokens used without definitions:
  `--state-active-surface`, `--state-disabled-foreground`, `--state-disabled-surface`,
  `--state-focus-ring`, `--state-hover-surface`, `--state-selected-border`,
  `--state-selected-surface`, `--status-error`, `--status-error-border`,
  `--status-error-soft`
- **game (game-app)** — 3 undefined: `--status-error`, `--status-error-border`, `--status-error-soft`
- **sandbox** — `packageName does not resolve to apps/sandbox`; **0 source files scanned**.
  `apps/sandbox` no longer exists. This entry is not a failure to fix, it is a stale
  config entry silently reporting a green-ish "0 files" for a deleted app.

Note `--status-error*` is undefined in *two* apps. That is not two app bugs; it is one
missing shared token family. Adding `--status-error{,-soft,-border}` to the shared status
contract fixes 13 of the 13 contract findings at the source.

---

## 3. Token debt: the checklist's picture is stale

`DESIGN_SYSTEM_GAP_CHECKLIST.md` (last reviewed 2026-07-11) records:

> 11,750 files scanned, 153 debt files, 4,325 debt findings.
> Creative transitional/generated surfaces are the largest tokenization debt bucket…
> Product transitional offer-management surfaces still use direct Tailwind palette utilities…

Today's run:

```
files_scanned=7906  files_with_matches=227  debt_files=43  debt_findings=3217
```

Debt files fell 153 → **43** (−72%). But the *narrative* is now wrong in a way that would
misdirect the next person:

| Project | Debt files | Debt findings |
| --- | ---: | ---: |
| `apps/desktop` | 4 | **2,193** |
| `apps/creative-app` | 7 | 254 |
| `apps/chat-app` | 1 | 236 |
| `services/creative` | 2 | 104 |
| `apps/app-shell-app` | 11 | 96 |
| `services/App-Shell` | 3 | 69 |
| `scripts` | 2 | 66 |
| `design_system/motion system` | 1 | 49 |
| `apps/front-end` | 1 | 38 |
| `services/crm` | 2 | 52 |
| `services/legal` | 2 | 35 |
| `apps/crm-app` | 3 | 20 |
| `apps/customer-success-app` | 2 | 3 |
| `apps/project-management-app` | 1 | 1 |
| `apps/game-app` | 1 | 1 |
| **`apps/product-app`** | **0** | **0** (1,812 total findings, all allowlisted) |

Two corrections:
- **Product is done.** The checklist calls it a top debt bucket; it is at zero debt files.
- **`apps/desktop` is now 68% of all remaining debt** (2,193 of 3,217 findings across just
  4 files) and is **not mentioned anywhere in the checklist**. It is the single highest-
  leverage target and it is invisible to the current plan.

Finding kinds: `tailwind_color_utility` 4,771 · `palette_token_usage` 975 ·
`inline_px_style` 958 · `arbitrary_px_utility` 422 · `arbitrary_color_utility` 44 ·
`theme_fallback_literal` 35. (Counts include allowlisted token-source files.)

---

## 4. The real drift: the enforcement toolchain itself

This is the most important section. Three of the mechanisms meant to *detect* drift have
themselves drifted, so parts of the DS are currently unmonitored.

### 4a. `generate:app-tokenization-checklists` crashes — repo root is off by one
`design_system/scripts/generate-app-tokenization-checklists.mjs:15`
```js
export const designSystemRoot = path.resolve(scriptDir, "..");   // → <repo>/design_system
export const repoRoot         = path.resolve(designSystemRoot, "../..");  // → one level ABOVE the repo
```
`designSystemRoot` is already `<repo>/design_system`, so `../..` lands outside the
checkout. The script dies on `scandir '/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/apps'`.
Should be `".."`. Almost certainly a casualty of the `design_system/base` → `design_system`
restructure.

### 4b. …and 6 of its 13 configured app groups point at pre-rename directories
Even once the path is fixed, the group config (lines 36–53) is stale:

| Configured id | Exists? |
| --- | --- |
| `crm-tool` | ❌ (now `crm-app`) |
| `customer-success` | ❌ (now `customer-success-app`) |
| `game` | ❌ (now `game-app`) |
| `project-management` | ❌ (now `project-management-app`) |
| `tech` | ❌ (now `tech-app`) |
| `sandbox` | ❌ (deleted) |
| `front-end` → `projects/wa-aas/src` | ❌ (path gone) |
| app-shell-app, chat-app, creative-app, finance-app, legal-app, product-app | ✅ |

Same stale-rename family as the `sandbox` entry in §2b.

### 4c. `.agents/knowledge-base/design-system/INDEX.md` is a frozen artifact with 13 broken links
Dated **2026-06-15** and never regenerated since (its generator has been crashing). It
reports "Raw color count: 0 / Raw unit count: 715" against app groups named `CRM Tool`,
`Game`, `Sandbox` — names that predate the renames. All **13** per-app checklist links
(`apps/app-shell-app.md`, `apps/crm-tool.md`, …) are broken: the generator writes to
`design_system/checklists/app-tokenization/apps/`, which is **empty**, not to the
knowledge-base dir the INDEX links into.

Treat every number in that INDEX as unverified. Per CLAUDE.md's own drift rule, trust the
filesystem over it.

### 4d. Root `package.json` is not the symlink CLAUDE.md documents
CLAUDE.md: *"root bun.lock/package.json symlink into launch/"*. Reality:
```
-rwxrwxrwx 1 benjamin benjamin 25394 Jul 20 17:50 package.json   # regular file
```
Root has **275** scripts; `launch/package.json` has **425**. ~150 scripts are unreachable
from the repo root, including the DS gates the gap checklist tells you to run:
`audit:design-tokens`, `audit:design-tokens:experience`, `quality:design-tokens`.

Consequence: `bun run audit:design-tokens` — the exact command written in the checklist's
"Next Fix Order" — **fails with "Script not found"** from the repo root. You must
`cd launch` first. Anyone following the documented workflow hits a dead end.

### 4e. `DESIGN_SYSTEM_GAP_CHECKLIST.md` duplicate reduced
- `.agents/knowledge-base/design-system/DESIGN_SYSTEM_GAP_CHECKLIST.md` (hyphen)

`diff` reports identical in earlier reports, but the `design system/` copy has since been removed so
only one live source remains.

---

## 5. What to do, in leverage order

1. **Fix `repoRoot` (`"../.."` → `".."`) and refresh the 13 app-group ids** in
   `generate-app-tokenization-checklists.mjs`; drop `sandbox`, repoint `front-end`. One-line
   + config edit that restores a whole reporting lane. *(§4a, §4b)*
2. **Restore root↔launch `package.json` parity** (or re-create the symlink). Until then the
   documented DS commands do not run from the repo root. *(§4d)*
3. **Define `--status-error{,-soft,-border}` in the shared status contract** — closes all 13
   `app-style-contracts` token findings across projects + game at the source, not per-app. *(§2b)*
4. **Remove the `sandbox` entry** from the app-style-contract config; it reports on a
   deleted app. *(§2b)*
5. **Point the debt plan at `apps/desktop`** — 4 files, 2,193 findings, 68% of all remaining
   debt, currently absent from the checklist. *(§3)*
6. **Repoint `apps/project-management-app/src/style/app.css`** at package exports to clear
   `check:css-layout`. *(§2a)*
7. **Regenerate or delete `INDEX.md`**; do not cite its numbers meanwhile. *(§4c)*
8. **Collapse the duplicate gap checklist** to the hyphenated dir. *(§4e)*
9. **Mark Product done** and rewrite the debt narrative in the gap checklist from today's
   numbers. *(§3)*

### Structural improvement worth considering
Items 1, 2, 4 and the stale `sandbox`/`crm-tool`/`game` ids are all the **same class of
bug**: config that hardcodes app directory names and silently no-ops (or crashes) when an
app is renamed. Three separate configs each carry their own copy of the app list.
A single source of truth — deriving the app list from `module-catalog.yml` — plus a gate
that fails when a configured app id has no directory, would have caught all of them at
rename time instead of months later. That is the highest-value durable fix here.

---

Rerun commands used:
```bash
bun run quality:app-style-contracts
bun run --cwd design_system/base check:css-layout   # + check:intake, tokens:vendor:check, motion:sites:check
cd launch && bun run audit:design-tokens -- --check --fail-on-debt
bun run --cwd design_system/tokens/JSON generate:app-tokenization-checklists   # currently crashes
```
