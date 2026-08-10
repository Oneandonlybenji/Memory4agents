# Vendored external skills — provenance

These skills were copied in from upstream repos on **2026-06-26**. They are **not** repo-authored
and do **not** follow the local `when_to_use` / `verified:` frontmatter convention, so they show as
🟡 AMBER in the generated health block of [`INDEX.md`](./INDEX.md) (advisory, not a CI failure).
That amber is expected for vendored skills — promote one to full convention only if the team adopts it.

## Sources

| Source | Repo | Commit | License | Skills vendored |
| --- | --- | --- | --- | --- |
| Anthropic official | `github.com/anthropics/skills` | `5754626` | Per-skill `LICENSE.txt` (doc skills marked **Proprietary**) | `mcp-builder`, `pdf`, `docx`, `xlsx`, `pptx`, `webapp-testing` (6) |
| Trail of Bits | `github.com/trailofbits/skills` | `39e10bd` | CC-BY-SA-4.0 | all 74 skills from `plugins/*/skills/*`, flattened |

Per-skill `LICENSE.txt` files were preserved where upstream shipped them. The ToB tree was flattened
from `plugins/<plugin>/skills/<name>/` to `<name>/`; all 74 basenames were unique (no collisions).

## "Installed" ≠ "runnable"

Loading a skill folder gives Claude the **guidance**, not the **tooling** it calls. These need deps:

- **Doc skills** (`pdf`, `docx`, `xlsx`, `pptx`): Python libs — `pypdf`/`pdfplumber`, `python-docx`,
  `openpyxl`, `python-pptx`.
- **`webapp-testing`**: Python Playwright + browsers (`playwright install`).
- **ToB static analysis** (`semgrep`, `codeql`, `sarif-parsing`, `semgrep-rule-creator`): the
  `semgrep` / `codeql` binaries.
- **ToB fuzzing/crypto/blockchain skills**: niche toolchains (AFL++, libFuzzer, Slither, ProVerif,
  Trailmark, etc.) — most are **not relevant** to this TS/Kotlin web stack and were included only
  because the install was explicitly requested as "all".

## Quarantine (2026-07-24)

The harness gives the skill listing ~1% of the context window; over budget it silently drops
descriptions — which was erasing curated skills' auto-load triggers (`forms`, `repo-placement`
observed listed with no description). So the 50 ToB skills irrelevant to this TS/Kotlin web stack
(fuzzers, blockchain scanners, binary/crypto analysis) were **moved, not deleted**, to
`../skills-vendored-archive/` — outside the `.claude/skills` symlink, so not surfaced. To
re-enable one, `mv` it back into `skills/` and run `bun run skills:check:write`. 30 vendored skills
judged relevant (static analysis, review, docs, git/gh, skill-authoring, testing) remain live.

## Re-sync / removal

Re-clone the source repos at a newer commit and re-copy, then run `bun run skills:check:write` to
regenerate the health block. To remove a vendored skill, delete its folder and re-run that command.
