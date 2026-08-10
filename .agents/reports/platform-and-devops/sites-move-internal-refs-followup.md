# /sites move — internal relative-reference fixup (2026-06-18)

Active/ -> /sites reduced path depth by 2. git mv copied relative targets verbatim, so upward-escaping refs INSIDE the moved tree are now wrong. Fix AFTER 'wsl --shutdown' (sites/ unwritable until then).

## Symlinks (definitely dangling — recreate with ln -s)
- sites/wa-aas/libraries  ->  ../../../../libraries   (was repo-root; should be ../../libraries , ../../services)
- sites/wa-aas/services  ->  ../../../../services   (was repo-root; should be ../../libraries , ../../services)

## Config relative paths escaping >=3 levels (verify each target: repo-root vs apps/customer-success-app local)
sites/leadcarvan/templates/Project - Integrated Factoring/tsconfig.json:30:        "../../../../design_system/base/mirrored-components/index.ts"
sites/leadcarvan/templates/Project - Integrated Factoring/tsconfig.json:33:        "../../../../design_system/base/mirrored-components/*"
sites/leadcarvan/templates/Project - Integrated Factoring/tsconfig.json:36:        "../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/leadcarvan/templates/Project - Integrated Factoring/tsconfig.json:39:        "../../../../design_system/base/mirrored-components/features.ts"
sites/leadcarvan/templates/Project - Integrated Factoring/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Cabinet Maker/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Digital Product/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Electrician/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - HVAC/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Landscaping/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - M&A/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Plumbing/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Real Estate/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Roofing/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Solar/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/leadcarvan/templates/Template - Suppliment/vite.config.ts:5:import { createUiKitViteAliases } from '../../../../design_system/base/mirrored-components/vite.mjs';
sites/wa-aas/src/app/next.config.ts:4:import { createAssetImageConfig } from "../../../../services/App-Shell/platform/assets/asset-delivery-config";
sites/wa-aas/src/app/next.config.ts:11:const repoRoot = path.resolve(appRoot, "../../../..");
sites/wa-aas/src/app/next.config.ts:190:        "../../../../libraries/platform/app-shell/src/style/front-end/index.css",
sites/wa-aas/src/app/next.config.ts:192:      "@wa-aas/app-shell": path.resolve(appRoot, "../../../../libraries/platform/app-shell/src"),
sites/wa-aas/src/app/next.config.ts:193:      "@wa-aas/public-ui": path.resolve(appRoot, "../../../../libraries/platform/public-ui/src"),
sites/wa-aas/src/app/next.config.ts:196:        "../../../../libraries/platform/app-shell/src/style/shell-tokens.css",
sites/wa-aas/src/app/package.json:7:    "build": "bun ../../../../scripts/dev/run-next-subapp.mjs front-end build",
sites/wa-aas/src/app/package.json:8:    "build:ci": "bun ../../../../scripts/dev/run-next-subapp.mjs front-end build:ci",
sites/wa-aas/src/app/package.json:9:    "dev": "bun ../../../../scripts/dev/run-workspace-dev.mjs front-end",
sites/wa-aas/src/app/package.json:10:    "dev:raw": "bun ../../../../scripts/dev/run-next-subapp.mjs front-end dev",
sites/wa-aas/src/app/package.json:11:    "start": "bun ../../../../scripts/dev/run-next-subapp.mjs front-end start",
sites/wa-aas/src/app/package.json:12:    "start:ci": "bun ../../../../scripts/dev/run-next-subapp.mjs front-end start:ci",
sites/wa-aas/src/app/tsconfig.json:28:        "../../../../libraries/platform/app-shell/src/index.ts"
sites/wa-aas/src/app/tsconfig.json:31:        "../../../../libraries/platform/app-shell/src/*"
sites/wa-aas/src/app/tsconfig.json:34:        "../../../../libraries/platform/app-shell/src/next/createSubAppNextConfig.ts"
sites/wa-aas/src/app/tsconfig.json:37:        "../../../../libraries/content/site-templates/src/index.ts"
sites/wa-aas/src/app/tsconfig.json:40:        "../../../../libraries/content/site-templates/src/*"
sites/wa-aas/src/app/tsconfig.json:43:        "../../../../libraries/contracts/platform/src/index.ts"
sites/wa-aas/src/app/tsconfig.json:46:        "../../../../libraries/contracts/platform/src/*"
sites/wa-aas/src/app/tsconfig.json:49:        "../../../../libraries/platform/public-ui/src/index.ts"
sites/wa-aas/src/app/tsconfig.json:52:        "../../../../libraries/platform/public-ui/src/*"
sites/wa-aas/src/app/tsconfig.json:55:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/src/app/tsconfig.json:58:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/src/app/tsconfig.json:61:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/src/app/tsconfig.json:64:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/src/app/tsconfig.json:67:        "../../../../libraries/platform/workspace-ui/src/index.ts"
sites/wa-aas/src/app/tsconfig.json:70:        "../../../../libraries/platform/workspace-ui/src/*"
sites/wa-aas/src/astro.config.mjs:5:import { createUiKitAstroAliases } from "../../../../../design_system/base/mirrored-components/astro.mjs";
sites/wa-aas/src/tsconfig.json:2:  "extends": "../../../../../tsconfig.frontend.base.json",
sites/wa-aas/src/tsconfig.json:16:        "../../../libraries/platform/app-shell/src/index.ts"
sites/wa-aas/src/tsconfig.json:19:        "../../../libraries/platform/app-shell/src/*"
sites/wa-aas/src/tsconfig.json:22:        "../../../libraries/content/site-templates/src/index.ts"
sites/wa-aas/src/tsconfig.json:25:        "../../../libraries/content/site-templates/src/*"
sites/wa-aas/src/tsconfig.json:28:        "../../../libraries/platform/public-ui/src/index.ts"
sites/wa-aas/src/tsconfig.json:31:        "../../../libraries/platform/public-ui/src/*"
sites/wa-aas/src/tsconfig.json:34:        "../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/src/tsconfig.json:37:        "../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/src/tsconfig.json:40:        "../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/src/tsconfig.json:43:        "../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/src/tsconfig.json:46:        "../../../libraries/platform/workspace-ui/dist/index.d.ts"
sites/wa-aas/src/tsconfig.json:49:        "../../../libraries/platform/workspace-ui/dist/*"
sites/wa-aas/templates/Project - Integrated Factoring/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Project - Integrated Factoring/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Project - Integrated Factoring/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Project - Integrated Factoring/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Project - Integrated Factoring/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - Cabinet Maker/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Cabinet Maker/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Cabinet Maker/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Cabinet Maker/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Digital Product/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Digital Product/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Digital Product/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Digital Product/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Digital Product/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - Electrician/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Electrician/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Electrician/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Electrician/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Electrician/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - HVAC/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - HVAC/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - HVAC/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - HVAC/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - HVAC/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - Landscaping/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Landscaping/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Landscaping/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Landscaping/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Landscaping/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - M&A/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - M&A/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - M&A/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - M&A/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - M&A/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - Plumbing/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Plumbing/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Plumbing/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Plumbing/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Real Estate/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Real Estate/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Real Estate/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Real Estate/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Real Estate/tsconfig.json:21:        "../../../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/templates/Template - Roofing/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Roofing/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Roofing/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Roofing/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Solar/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Solar/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Solar/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Solar/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/templates/Template - Suppliment/astro.config.mjs:5:import { createUiKitAstroAliases } from '../../../../../../design_system/base/mirrored-components/astro.mjs';
sites/wa-aas/templates/Template - Suppliment/tsconfig.json:12:        "../../../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/templates/Template - Suppliment/tsconfig.json:15:        "../../../../../../design_system/base/mirrored-components/*"
sites/wa-aas/templates/Template - Suppliment/tsconfig.json:18:        "../../../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"
sites/wa-aas/tsconfig.json:54:        "../../../../design_system/base/mirrored-components/index.ts"
sites/wa-aas/tsconfig.json:57:        "../../../../design_system/base/mirrored-components/*"
sites/wa-aas/tsconfig.json:60:        "../../../../design_system/base/mirrored-components/features.ts"
sites/wa-aas/tsconfig.json:63:        "../../../../design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts"

## Resolution rule (mixed — do NOT blanket -2)
- Move reduced depth by 2 (apps/customer-success-app/Active/wa-aas -> sites/wa-aas).
- apps/customer-success-app/libraries is itself a symlink -> ../../libraries (repo-root). So OLD 4-level `../../../../libraries` from wa-aas/src/app hopped through that symlink to repo-root/libraries; NEW 4-level from sites/wa-aas/src/app reaches repo-root/libraries directly -> STILL CORRECT, leave alone.
- Targets that resolved to repo-root directly (design_system 6-level, tsconfig `extends` 5-level, astro 5-level, scripts/ in package.json, services in next.config) need 2 FEWER `../`.
- The 2 wa-aas/ symlinks need `../../libraries` and `../../services`.
- SAFE METHOD: for each ref, resolve target against the OLD dir to an absolute repo path (following symlinks), then re-relativize from the NEW dir. Verify by building wa-aas + running `bun run check-types` after `wsl --shutdown`.

## Required sequence
1. From Windows: `wsl --shutdown`; reopen terminal (flushes stale 9p cache so sites/ is readable).
2. Confirm `git status` shows clean R (renames), NOT D (deletes). Do NOT `git add -A` before this.
3. Fix the symlinks + the broken config refs above.
4. Bring serving up: `cd launch && docker compose -p wa-aas up -d app-shell yoursolarinfo oneandonlybenji bookwithbenji` (recreates with ../sites/ volume paths).
5. Verify: `bun run check:repo-structure`, `bun run lint`, build wa-aas, visit the live site URLs.
6. Regenerate gitignored apps/app-shell-app/model-inventory/out (filenames embed old customer-success-Active-* ids).
7. leadcaravan-app-shell was already crash-looping pre-move (ENOENT apps/app-shell-app/src/app) — unrelated; bring back via its own (non-compose) run if wanted.

## Closeout update (2026-06-18)
- Fixed `sites/wa-aas/libraries` -> `../../libraries` and `sites/wa-aas/services` -> `../../services`; both now resolve to repo-root `libraries/` and `services/`.
- Reduced stale `design_system` / root `tsconfig.frontend.base.json` ascents in `sites/wa-aas/src/app`, `sites/wa-aas/src`, `sites/wa-aas/templates/*`, and `sites/wa-aas/tsconfig.json`.
- Left `sites/leadcarvan/templates/*` `../../../../design_system` config refs unchanged after resolution check; from those directories they already point at repo-root `design_system/`.
- Updated moved-tree prose/metadata refs from `apps/customer-success/Active/{wa-aas,leadcarvan}` to `sites/{wa-aas,leadcarvan}`.
- Verification run: symlink `readlink -f` checks, stale-depth `rg` scan over `sites/wa-aas` / `sites/leadcarvan/templates`, and relative-target resolver over moved configs/styles. Remaining resolver misses were pre-existing `workspace-ui/dist` build-output refs or extensionless TS imports; they were not introduced by the move.
- Focused proof: `bun test sites/wa-aas/src/routes.test.ts sites/wa-aas/src/app/route-contract.test.ts` passed; `bun run --cwd sites/wa-aas/src/app check-types` passed; `bun run --cwd sites/wa-aas/src/app build` passed.
- Compose proof: started the requested site/app slice with `docker compose --env-file ../.env -p wa-aas up -d app-shell yoursolarinfo oneandonlybenji bookwithbenji leadcaravan-fallback`. The requested `leadcaravan` service name does not exist; the compose service is `leadcaravan-fallback`.
- URL proof: local origins returned 200 for app-shell `127.0.0.1:3000`, yoursolarinfo `127.0.0.1:3011`, oneandonlybenji `127.0.0.1:4173`, and bookwithbenji `127.0.0.1:4174`. Lead Caravan fallback returned 200 from inside the container but host-mapped `127.0.0.1:3012` reset the connection. Public probes returned 200 for `oneandonlybenji.com`, `bookwithbenji.com`, and `leadcaravan.com`; `wa-aas.com` and `yoursolarinfo.com` returned Cloudflare 530.
- Blocked gates: root `bun run check:repo-structure` has no root script, `bun run --cwd launch check:repo-structure` points at the wrong relative path, and the direct repo-structure guard fails existing baseline drift. Root `bun run lint` fails existing lint debt in `@wa-aas/content-email-templates` and `app-shell-app`.

## Edge recovery update (2026-06-18)
- Root cause of `wa-aas.com` and `yoursolarinfo.com` 530/1033: the primary `cloudflared` / `cloudflared-2` connectors for tunnel `008f829b-7d67-4192-a904-9bb30328bfb7` were not running. Only the legacy Lead Caravan tunnel connectors were healthy.
- Recovery: removed stale exited `wa-aas-cloudflared-1` / `wa-aas-cloudflared-2` containers and recreated them with `docker compose --env-file ../.env --profile shell --profile edge -p wa-aas up -d cloudflared cloudflared-2`.
- Durability: added `restart: unless-stopped` to the static nginx site services (`yoursolarinfo`, `oneandonlybenji`, `bookwithbenji`) and applied the policy to the running containers with `docker update --restart unless-stopped ...`.
- Connector proof: `cloudflared` and `cloudflared-2` are healthy with four ready connections each on `127.0.0.1:20000/ready` and `127.0.0.1:20001/ready`; the legacy Lead Caravan connectors are also healthy.
- Public proof: three repeated rounds returned 200 for `wa-aas.com`, `www.wa-aas.com`, `yoursolarinfo.com`, `www.yoursolarinfo.com`, `oneandonlybenji.com`, `www.oneandonlybenji.com`, `bookwithbenji.com`, `www.bookwithbenji.com`, and `leadcaravan.com`. `www.leadcaravan.com` intentionally 301s to `https://leadcaravan.com/`, and following the redirect returns 200.
