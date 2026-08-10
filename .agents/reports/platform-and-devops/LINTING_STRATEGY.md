# Linting Strategy — WA-AAS Monorepo

> Generated audit of how linting works across the WA-AAS Bun + Turborepo monorepo.

## TL;DR

**One linter: Biome 2.x.** ESLint and Prettier are both present-but-disabled stubs. Config is centralized in `launch/biome.jsonc` (mirrored at root), most packages inherit it, and enforcement is **CI-first** with a few fast local pre-commit guards.

---

## 1. Linter tools in use

**Primary (and only active) linter:** **Biome 2.x** (`@biomejs/biome ^2.4.9`) — handles both linting and formatting.

| Tool | Status |
| --- | --- |
| Biome | ✅ Active — sole linter + formatter |
| ESLint | ❌ Disabled — `launch/eslint.config.js` is `export default [];` |
| Prettier | ❌ Unused — `launch/prettier.config.js` exists but Biome owns formatting |
| stylelint / oxlint / dprint | ❌ None found |

**Config files:**
- `biome.jsonc` (root — auto-discovered by Biome)
- `launch/biome.jsonc` (launch-owned authoritative copy)
- `apps/app-shell-app/src/app/biome.jsonc` (per-app override)
- `apps/creative-app/src/app/biome.jsonc` (per-app override)

---

## 2. Root-level config

**Root `biome.jsonc`** and **`launch/biome.jsonc`** are near-identical and kept in sync by design:
> Root file is what Biome discovers from package workspaces; `launch/biome.jsonc` remains the launch-owned config referenced by guardrail docs.

Key settings:
- Schema 2.4.14, `"root": false` (part of workspace discovery)
- VCS integration on — respects `.gitignore`
- Formatter enabled, space indentation
- Linter enabled with **`"recommended": true`** (conservative — no nursery/strict tier)
- `noRestrictedImports` overrides emit **warnings** for boundary violations:
  - `apps/**` importing `services/**`
  - `domains/**` importing `apps/**`, `services/**`, `platform/**`, `infra/**`
  - `infra/**` importing `apps/**`, `services/**`

**`launch/eslint.config.js`:**
```javascript
export default [];
```

**`launch/prettier.config.js`** (present but unused):
```javascript
export default { semi: true, singleQuote: true, trailingComma: "all" };
```

---

## 3. Per-package / per-app linting

Most packages **inherit** the root Biome config via workspace discovery. Only **two apps override:**

**`apps/app-shell-app/src/app/biome.jsonc`** — excludes a folder:
```jsonc
{
  "$schema": "https://biomejs.dev/schemas/2.4.14/schema.json",
  "files": { "includes": ["**", "!components/controller/**"] }
}
```

**`apps/creative-app/src/app/biome.jsonc`** — adds a11y / correctness / suspicious rules as warnings.

Per-package scripts:
- `apps/crm-tool/package.json`: `"lint": "bun run --cwd src/app lint"`
- `libraries/contracts/**`: most only have `"check-types": "tsc --noEmit"` (no local lint)

---

## 4. npm/bun scripts

Root `package.json` lint-related scripts:
```bash
"lint":         "bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always"
"format:check": "node scripts/quality/check-biome-format-changed.mjs"
"check-types":  "bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always"
```

Quality / boundary scripts (linting-adjacent):
```bash
"check:repo-structure":          "node apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs"
"check:large-files":             "node scripts/quality/check-large-files.mjs --tracked"
"check:no-foreign-artifacts":    "node scripts/quality/check-no-foreign-artifacts.mjs --tracked"
"quality:boundaries":            "node scripts/quality/check-boundaries-yml.mjs"
"quality:app-service-boundaries":"node scripts/quality/check-app-service-boundaries.mjs"
"quality:backend-boundaries":    "node scripts/quality/check-backend-boundaries.mjs"
```

Turbo pipeline (`launch/turbo.json`) — runs in topological dependency order:
```json
"lint":        { "dependsOn": ["^lint"] },
"check-types": { "dependsOn": ["^check-types"] }
```

---

## 5. CI / enforcement

**CI (`.github/workflows/ci.yml`)** — 🟢 **LIVE**
On every PR and push to `main`/`development`, the `pr-validate` / `main-validate` jobs run:
- `bun run lint`
- `bun run format:check`
- `bun run check-types`
- boundary checks: `quality:boundaries`, `quality:app-service-boundaries`, `quality:backend-boundaries`, `quality:shell`
- anti-bloat: `check:large-files`, `check:no-foreign-artifacts`
- `check:repo-structure`

Lint/format/typecheck failures **block** the PR.

**Pre-commit (`.githooks/pre-commit`)** — 🟢 **LIVE** (activated via `bun run hooks:install`)
Only fast staged checks:
```bash
run_guard "large-files"          node scripts/quality/check-large-files.mjs
run_guard "no-foreign-artifacts" node scripts/quality/check-no-foreign-artifacts.mjs
run_guard "secret-hygiene"       bun run security:secrets
```
**Lint is intentionally NOT in pre-commit** — it is CI-enforced only.

---

## 6. Custom rules / boundaries

Architecture boundaries are enforced **two ways**:
- **Soft (linter):** Biome `noRestrictedImports` → warnings only (won't fail local `bun run lint`).
- **Hard (CI gate):** `quality:boundaries` parses `launch/boundaries.yml` and validates real imports.

`launch/boundaries.yml`:
```yaml
rules:
  - name: apps-cannot-import-services
    from: "apps/**"
    disallow: ["services/**"]
  - name: subapps-cannot-import-each-other
    from: "apps/subapps/*/**"
    disallow: ["apps/subapps/*/**"]
  - name: domains-are-pure-contracts
    from: "domains/**"
    disallow: ["apps/**", "services/**", "platform/**", "infra/**"]
  - name: infra-cannot-import-product-code
    from: "infra/**"
    disallow: ["apps/**", "services/**"]
```

No custom ESLint plugins (ESLint is disabled).

---

## 7. Consistency / drift

| Aspect | Status |
| --- | --- |
| Multiple linters | None — only Biome active |
| Biome + ESLint conflict | None — ESLint is an empty stub |
| Config consistency | Root + `launch/biome.jsonc` near-identical, "keep in sync" |
| Per-app overrides | Only 2 apps (`app-shell-app`, `creative-app`) |
| Legacy/disabled configs | `eslint.config.js` (empty), `prettier.config.js` (unused) |
| CI breadth | Full lint + format + typecheck on all PRs/main |
| Local hook coverage | Files/secrets/artifacts only — no lint |

---

## Assessment

The strategy is genuinely clean — no biome/eslint coexistence, no competing formatters, no drift. Two things worth flagging on strictness:

1. The Biome ruleset is **`recommended` only** — fairly permissive, no nursery rules or project-wide strict tier.
2. Boundary rules are **warnings in Biome** (won't fail a local lint). The real teeth come from the separate `quality:boundaries` CI script — the linter alone won't stop a boundary violation locally.

## Key files

- `biome.jsonc`
- `launch/biome.jsonc`
- `launch/turbo.json`
- `launch/boundaries.yml`
- `.github/workflows/ci.yml`
- `.githooks/pre-commit`
- `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`
