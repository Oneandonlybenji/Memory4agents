# Monitoring Commands

Use these commands for the current monitoring and readiness surface.

## Local preflight and runtime checks

Runtime prerequisites:

```bash
bun run preflight:runtime
```

Root runtime contract:

```bash
bun run quality:runtime-contract
```

Local runtime diagnostics:

```bash
bun scripts/dev/check-local-runtime.mjs
```

Machine-readable diagnostics:

```bash
bun scripts/dev/check-local-runtime.mjs --json
```

Local smoke checks:

```bash
bun run dev:smoke
```

Route smoke checks:

```bash
bun run quality:routes:smoke
```

Shell guard checks:

```bash
bun run quality:shell
```

App-shell healthcheck:

```bash
bun run shell:healthcheck
```

## Deploy and remote checks

Linode deploy preflight:

```bash
bun run preflight:linode
```

Provision-aware Linode preflight:

```bash
bun run preflight:linode --provision
```

SSH probe during preflight:

```bash
bun run preflight:linode --probe-ssh
```

Remote service status:

```bash
ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-frontend --no-pager'
ssh <REMOTE_USER>@<REMOTE_HOST> 'sudo systemctl status wa-aas-backend --no-pager'
```

## Recommended operator sequence

1. `bun run preflight:runtime`
2. `bun scripts/dev/check-local-runtime.mjs`
3. `bun run dev:smoke`
4. `bun run quality:routes:smoke`
5. `bun run quality:shell`

For remote deploy validation:

1. `bun run preflight:linode --provision`
2. remote `systemctl status`
3. public route checks
