# Git hooks (`.githooks/`)

Committed, version-controlled git hooks for WA-AAS. They are **not** installed
automatically by cloning — git only runs hooks from a configured `core.hooksPath`.
Each developer (and each fresh clone) enables them once:

```bash
bun run hooks:install
```

That script runs `git config core.hooksPath .githooks`, pointing git at this
directory. It is a one-time, per-clone step; nothing here uses husky, lefthook,
or any other dependency.

> The `hooks:install` package.json script is wired up separately. If `bun run
> hooks:install` is not yet available, you can run the underlying command
> directly: `git config core.hooksPath .githooks`.

## Hooks

### `pre-commit`

A bash script that runs fast, **staged-aware** repo-hygiene guards against the
files you are about to commit, and **blocks the commit** (non-zero exit) if any
fails:

| Guard | What it catches |
| --- | --- |
| `node scripts/quality/check-large-files.mjs` | staged files over the size limit (default 5 MB) |
| `node scripts/quality/check-no-foreign-artifacts.mjs` | staged binary archives (`.deb`, `.zip`, …) and foreign lockfiles (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`) in the bun workspace |
| `bun run security:secrets` | high-confidence secrets (AWS/Google/OpenAI keys, GitHub/Slack tokens, private-key blocks) in tracked text files |

The first two run in **staged mode** (no `--tracked`), so they only inspect the
diff that is being committed. The secret scan currently only supports a tracked
scan, so it runs via the canonical `security:secrets` script (tracked text files
only — fast).

The hook runs **all** guards before exiting, so a single commit attempt reports
every problem at once rather than one per attempt.

## Requirements & robustness

- **Node 20.9+** must be on `PATH`. If `node` is missing, the hook prints an
  install hint and exits non-zero (it will not silently let a commit through).
- **Bun 1.3.14+** is preferred for the secret scan. If `bun` is missing, the
  hook falls back to invoking the secret scan with `node` directly, so the scan
  is never silently skipped.

## Bypassing (deliberately, rarely)

```bash
git commit --no-verify
```

Use this only when you understand why a guard is firing and have a reason to skip
it — for example committing an intentionally exempt artifact that the guard does
not yet allowlist.
