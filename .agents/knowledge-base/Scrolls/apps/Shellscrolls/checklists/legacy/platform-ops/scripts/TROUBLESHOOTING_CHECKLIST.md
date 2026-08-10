# Script Troubleshooting Checklist

Use this checklist for repo-authored scripts in:

- `services/App-Shell/platform-ops/scripts`
- compatibility entrypoints under `scripts/*`

Attach these notes by linking this checklist in script documentation.

## Required Script Contract

### 1) Purpose
- Describe what the script does in one sentence.
- Classify behavior: `safe`, `networked`, `destructive`, `dry-run`.

### 2) Invocation
- Document the canonical command the script is meant to run:
  - `bun run <script-name>` for package scripts
  - `bun <script-file>.mjs/.ts/.sh` for direct invocations

### 3) Inputs
- Required arguments/flags, required env files or keys, required ports/services, and required network targets.
- Include examples for dangerous modes (`--dry-run`, `--write`, `--help`, environment selectors, scope flags).

### 4) Outputs
- Files written, services started/stopped, generated artifacts, and log locations.
- Include the command or file path for the first debug log.

### 5) Exit Codes
- If the script defines its own exit behavior, use the standard repo map below.
- Wrappers should preserve child-tool exit status when they are not adding diagnostic behavior.
- For `turbo run --continue=always`, keep Turbo’s aggregate exit code as the wrapper exit and point to the first failed task log.

### 6) Recovery
- Provide exact next command, log path, and related README link.
- Avoid including secrets or expanded credential values in output.

## Exit code map

Use `decodeExitCode(code)` from `scripts/shared/exit-codes.mjs`.

| Exit code | Meaning | Why it matters | Recovery |
| --- | --- | --- | --- |
| 0 | Success | Completed without errors. | No action required. |
| 1 | General failure | Unclassified script failure. | Re-run with `--help`, capture logs, then compare to known first checks. |
| 2 | CLI usage error | Invalid usage/flags in repo-authored CLI. | Re-run with `--help` and verify required positional args. |
| 64 | Usage error | Repo-authored structured script command misuse. | Re-run with required args and defaults from README. |
| 65 | Invalid input data | Input file/schema/data does not match expected shape. | Inspect input provenance, validate format, and retry with corrected data. |
| 66 | Missing/unreadable input | Expected file or directory not readable. | Verify path exists and file permissions. |
| 69 | Required service unavailable | Local/remote dependency not reachable. | Confirm Docker/services, ports, and network access; rerun readiness checks. |
| 70 | Internal script bug | Unexpected internal logic failure. | Capture repro with logs, then file an issue with reproduction details. |
| 71 | Local OS/process failure | Runner or process failure unrelated to command semantics. | Retry once; if it reoccurs, check process environment and machine resource pressure. |
| 73 | Cannot create/write output | Missing directory/permissions or immutable target file. | Fix target path permissions and rerun. |
| 74 | I/O failure | Read/write path failure during script work. | Check permissions, available space, and locked files. |
| 75 | Temporary, retryable failure | Transient condition likely to resolve on retry. | Retry after checking readiness, rate-limit windows, or service warm-up. |
| 77 | Permission or credential denied | Missing token, role, or filesystem capability. | Run `env:doctor`; verify required env presence without printing secrets. |
| 78 | Configuration/env error | Missing contract or required runtime configuration. | Review config contract docs and required env files, then rerun. |
| 126 | Command found but not executable | Script/command not executable or shebang issue. | Check executable bit, shebang path, and line endings (WSL/Windows). |
| 127 | Command not found / missing dependency | Dependency binary/path not present. | Run `bun install`, verify `PATH`, confirm referenced binary exists. |
| 130 | Terminated by Ctrl+C | Manual interrupt. | Resume if the command was intended to continue. |
| 137 | Process killed (SIGKILL/OOM-style termination) | External kill or memory pressure. | Retry with less load; inspect host/container logs and memory usage. |

## First checks by failure mode

Use this sequence before deep debugging:

- `127`: run `bun install`; verify `PATH`; confirm each referenced binary/file exists.
- `126`: verify executable bits and shebang, including WSL/Windows line-ending issues.
- `2` or `64`: re-run with `--help`; validate required flags and required args.
- `69`: ensure Docker/runtime dependencies are up; verify backend/frontend ports and network routes.
- `73` or `74`: confirm destination directories are writable and not full or locked.
- `75`: wait for readiness, check service/startup race, and retry once.
- `77` or `78`: run `env:doctor`; confirm redacted env presence and contracts.
- `130` or `137`: check for manual cancellation, timeout, or host OOM signals.

## Recovery template

When attaching the checklist to a specific script doc, include:

- "Next command" to reproduce and, if safe, the next step.
- Primary log path (for example: `.turbo/runtime/logs/*`, service logs, or temporary output file).
- README/reference link for the owning subsystem.

