# Cloudflare Tunnels

The repo exposes local services through `cloudflared` using `bun run tunnel:cloudflare`.

## Command entrypoint

- Root command: `bun run tunnel:cloudflare`
- Script implementation: [apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh](../../../../apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh)

## Supported modes

### Quick tunnel

- Default mode when no token, config, or credentials+hostname flow is selected.
- Default origin URL: `http://127.0.0.1:3000`
- Typical use: temporary QA link for the local app shell.

Example:

```bash
bun run tunnel:cloudflare
```

### Quick tunnel to another local service

Example:

```bash
bun run tunnel:cloudflare --url http://127.0.0.1:3002
```

### Named tunnel via token

- Uses `CLOUDFLARE_TUNNEL_TOKEN` or `--token`.
- Optional hostname expectation can still be supplied for operator clarity.

Example:

```bash
CLOUDFLARE_TUNNEL_TOKEN=replace-me bun run tunnel:cloudflare
```

### Named tunnel via existing config file

- Uses `--config` or `CLOUDFLARED_CONFIG_FILE`.
- Best when `cloudflared` config is already managed outside the repo.

Example:

```bash
bun run tunnel:cloudflare --config ~/.cloudflared/wa-aas.yml
```

### Named tunnel via local credentials file

- Requires a tunnel credentials JSON and a hostname.
- The script generates a temporary config and can optionally provision the DNS route.

Example:

```bash
bun run tunnel:cloudflare \
  --credentials ~/.cloudflared/<tunnel-id>.json \
  --hostname local.example.com \
  --provision-dns
```

## Default behavior

- If `PUBLIC_APP_HOST` is set in deploy config, local credentials mode defaults to `<PUBLIC_APP_HOST>` and `www.<PUBLIC_APP_HOST>`, both routed to `http://127.0.0.1:3000`.
- If local tunnel credentials exist but no hostname is configured, the script falls back to a quick tunnel.
- `cloudflared` autoupdate is disabled by default unless `--allow-autoupdate` is passed.

## Required local dependency

- `cloudflared` must be installed and on `PATH`.

## 2026-06-03 App Shell connector note

- `wa-aas.com` and `www.wa-aas.com` were restored by running the named tunnel `008f829b-7d67-4192-a904-9bb30328bfb7` from a Docker `cloudflare/cloudflared:2026.5.2` container.
- The connector maps both WA-AAS hostnames to `http://host.docker.internal:3000`, which reaches the App Shell service published by `launch/compose.yaml`.
- The local `cloudflared tunnel route dns` command should not be used blindly from this host: the available `cert.pem` defaulted to the `yoursolarinfo.com` account and attempted to route `wa-aas.com.yoursolarinfo.com`.
- Treat the current Docker connector as a live recovery path until it is promoted into a durable service with a restart policy and non-`/tmp` config.
