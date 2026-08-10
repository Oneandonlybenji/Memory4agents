# Mobile All Apps Proof Runbook - 2026-08-04

Status: Active runbook for `.agents/Scrolls/checklists/mobile-all-apps-ux-improvement-strategy-2026-08-04.md`.

Strategy: `all-apps-mobile-ux-improvement-strategy-2026-08-04.md`

Source manifest: `libraries/platform/app-shell/src/manifest/subapps.json`

Audit command: `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs`

## Purpose

Use this runbook when proving mobile behavior for all shell-manifest web apps. It keeps direct-port, shell-composed, authenticated, runtime provenance, and public proof separate.

## Direct-Port Baseline

Direct-port mode proves each app can render independently at phone widths. It does not prove App Shell composition, authentication, or public deployment.

Expected direct-port routes:

| App | Port | Path | Start command |
| --- | ---: | --- | --- |
| Public Frontend | 3013 | `/` | `bun run dev:front-end` |
| Chat | 3001 | `/chat` | `bun run dev:chat` |
| CRM | 3002 | `/crm` | `bun run dev:crm` |
| Projects | 3003 | `/projects` | `bun run dev:projects` |
| Customer Success | 3007 | `/success` | `bun run dev:success` |
| Finance | 3004 | `/finance` | `bun run dev:finance` |
| Creative | 3005 | `/creative` | `bun run dev:creative` |
| Product | 3006 | `/product` | `bun run dev:product` |
| Legal | 3008 | `/legal` | `bun run dev:legal` |
| Tech | 3009 | `/tech` | `bun run dev:tech` |
| Game | 3010 | `/game` | `bun run dev:game` |

For a full direct-port session, use either the relevant individual `bun run dev:<app>` commands or a repo profile that includes the same app ports. Confirm the serving checkout before treating evidence as current-checkout proof.

## Evidence Directory

The audit command defaults to `/tmp/wa-aas-mobile-all-apps-audit/<timestamp>` because normal runtime writes under `.agents/reports/evidence-and-runs` may be read-only in this checkout. Pass `--evidence-dir <path>` only when the path is known writable.

Each run writes:

- `mobile-all-apps-audit-results.json`
- one screenshot per app and viewport
- route metadata from `subapps.json`
- best-effort `ss` port provenance
- best-effort Docker provenance for known App Shell/backend containers
- current git branch, head, and short status

## Commands

List direct routes without launching a browser:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs --list-routes
```

Run the Pixel 7 direct-port baseline and preserve failing evidence:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs --viewport pixel7 --no-fail
```

Run Pixel 7 plus iPhone SE:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs --viewport pixel7,iphone-se --no-fail
```

Run one app while fixing it:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs --app game --viewport pixel7 --no-fail
```

Run as a failing quality gate:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/mobile-all-apps-audit.mjs --viewport pixel7,iphone-se
```

Check the existing Full GA mobile route list:

```bash
bun --no-install apps/app-shell-app/platform-ops/scripts/quality/full-ga-mobile-smoke-list.mjs --json
```

## Direct-Port Assertions

The audit command fails a route viewport when it detects:

- non-2xx or non-3xx document response;
- browser `chrome-error://` page;
- blank body;
- raw `Internal Server Error`;
- raw application error text;
- horizontal document/body overflow;
- visible enabled interactive controls below the configured target size, default `44px`;
- visible interactive control overlaps;
- visible loader/busy/progress state after the settle timeout;
- page exceptions;
- failed document requests.

Console errors are recorded by default. Add `--fail-on-console` only when closing rows that explicitly require console quieting.

## Proof Boundaries

- Direct-port browser proof closes only direct-port rows.
- Shell-composed proof must route through the App Shell runtime and record that runtime's checkout provenance.
- Authenticated proof requires a real signed-in session; a handled 401 only proves unauthenticated fallback behavior.
- Public proof requires the externally reachable URL and must not reuse local screenshots as deployed proof.
- Docker container health or HTTP 200 alone is not enough; the evidence JSON must show the process/container serving the requested route and the screenshot path for the viewport under test.
