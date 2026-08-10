# PM Scrolls auto-reconcile

Keeps the Project Management checklists under `checklists/` honest by running a headless
Claude agent that checks off bullets which are **already done** in `apps/project-management-app`
(and the projects contracts/backend). Reconcile-only: it never writes app code and never
unchecks or rewrites a checklist — it only flips `- [ ]` → `- [x]` on proof. Same discipline
as the repo's `/yellow` + `ryg-scout` engine, scoped to this app and runnable from cron.

## Run it

```bash
bun run pm:scrolls:refresh            # reconcile all PM checklists
bun run pm:scrolls:refresh:dry-run    # print the plan + prompt, run nothing

# or call the script directly for more control:
node scripts/quality/update-pm-scrolls.mjs --only MARKET_PARITY   # one checklist (smoke test)
node scripts/quality/update-pm-scrolls.mjs --safe                 # scoped perms, not bypass
node scripts/quality/update-pm-scrolls.mjs --no-index             # skip RYG index regen
node scripts/quality/update-pm-scrolls.mjs --print-cron           # emit a crontab line
```

Each run:
1. **Snapshots** every checklist to `reports/snapshots/<timestamp>/` (Scrolls are gitignored —
   this is the only revert path).
2. Runs the agent (reconcile-only prompt).
3. **Verifies** the diff is *only* checkbox flips; any other content change is flagged loudly
   and exits non-zero (`2`), pointing at the snapshot.
4. Writes a change log to `reports/pm-scrolls-changelog-<timestamp>.md` and the agent's evidence
   to `reports/pm-scrolls-update-<timestamp>.md`.
5. Regenerates the RYG index so PM checklists reclassify (skip with `--no-index`).

## The cron (local)

`--print-cron` emits a ready line. Install with `crontab -e`:

```cron
# PM Scrolls reconcile — weekly, Mondays 07:30 local
30 7 * * 1 cd <REPO_ROOT> && /usr/bin/node <REPO_ROOT>/scripts/quality/update-pm-scrolls.mjs >> <REPO_ROOT>/.agents/apps/PMscrolls/reports/cron.log 2>&1
```

Requires the `claude` CLI on `PATH` for cron's shell (it lives at `~/.local/bin/claude`; cron
often has a minimal PATH, so the snippet uses an absolute `node` and you may need to export PATH
or call claude by absolute path inside a wrapper if a run logs "command not found").

## Why there is no `/schedule` cloud routine

A Claude `/schedule` cloud routine runs in a **fresh cloud environment that clones the repo from
git**. The PM checklists are deliberately **gitignored** (`.gitignore:224` ignores
`.agents/apps/*scrolls/`) and **0 files are tracked**, so a cloud clone simply would not contain
them — the routine would have nothing to reconcile. The local crontab above is the correct
mechanism. A cloud routine would only become possible by committing these checklists, which the
Scrolls README explicitly forbids (they are local-only scratch).
