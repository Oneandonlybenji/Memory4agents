# Sites local Docker cutover — 2026-07-24

## Outcome

The standalone `/sites` Docker setup now has a repo-owned local operator lane:

- `bun run sites:docker:check`
- `bun run sites:docker:up`
- `bun run sites:docker:refresh`
- `bun run sites:docker:status`
- `bun run sites:docker:smoke`
- `bun run sites:docker:clean-builds`
- `bun run sites:docker:down`

The lane preserves the existing site stack model:

- `*-build` services are one-shot `oven/bun` build containers.
- non-`*-build` services are persistent nginx site servers.
- successful build containers exiting `0` are expected.
- `--remove-orphans` is not used.

## Runtime tuning

Before this pass, all six nginx site containers were running, but local HTTP `GET /`
returned `403`. Host `sites/*/dist/index.html` files existed, while
`/usr/share/nginx/html` inside each nginx container was empty. That pointed to
stale deep Docker Desktop bind mounts for `sites/<slug>/dist`.

`launch/compose.sites.yaml` now mounts the repo root at `/repo` for nginx site
containers and generates an nginx config with:

```nginx
root /repo/sites/<slug>/dist;
```

This avoids direct deep `dist/` binds and follows the stable repo-root mount
pattern used elsewhere in this checkout.

## Current local site inventory

| Site service | Container | Port |
| --- | --- | --- |
| `yoursolarinfo` | `wa-aas-yoursolarinfo` | `3011` |
| `oneandonlybenji` | `wa-aas-oneandonlybenji` | `4173` |
| `bookwithbenji` | `wa-aas-bookwithbenji` | `4174` |
| `yourhvacinfo` | `wa-aas-yourhvacinfo` | `4175` |
| `keystroke-lock` | `wa-aas-keystroke-lock` | `4176` |
| `leadcaravan-marketing` | `wa-aas-leadcaravan-marketing` | `3014` |

## Proof

- `docker compose -f launch/compose.sites.yaml config --quiet` exited 0.
- `node --check scripts/dev/sites-local-docker-cutover.mjs` exited 0.
- `bun x biome check scripts/dev/sites-local-docker-cutover.mjs` exited 0.
- `bun run sites:docker:check` exited 0 and reported 6 expected nginx site containers on `wa-aas_default`.
- `bun run sites:docker:refresh` exited 0 and recreated only the six persistent nginx containers with current `dist/` outputs.
- Final `bun run sites:docker:status` exited 0 with 6/6 expected site containers running/healthy.
- Final `bun run sites:docker:smoke` exited 0 with 6/6 local HTTP probes passing.

## Caveats

- This was local Docker proof only. No Cloudflare, Linode, DNS, tunnel, or public deploy state was changed.
- `sites:docker:up` is still the full rebuild/start lane; this pass used `sites:docker:refresh` because host `dist/` output already existed and the runtime failure was the stale mount.
