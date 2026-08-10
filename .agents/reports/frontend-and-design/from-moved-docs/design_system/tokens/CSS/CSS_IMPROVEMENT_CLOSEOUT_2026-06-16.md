# CSS Improvement Closeout

Date: 2026-06-16

Scope: `design_system/tokens/CSS`, the `@wa-aas/design-system-base` package shims, and the app CSS imports that consume those tokens.

## Completed Improvements

1. Folder layout guard: `design_system/scripts/check-token-css-layout.mjs` now fails on root-level token CSS files, symlinked token directories, missing typed folders, missing required token sheets, unresolved CSS imports, and the removed legacy `tokens/CSS/Main` bundle.
2. Split entrypoints: `entrypoints/primitives.css`, `entrypoints/tokens.css`, and `entrypoints/runtime.css` now represent primitive/component consumers, all-token consumers, and full runtime consumers. `entrypoints/index.css` is a thin compatibility alias for `runtime.css`.
3. Import boundaries: runtime app CSS now consumes package exports instead of repo-relative `design_system/base/tokens` paths, and the layout checker rejects those boundary violations in the main app CSS entrypoints.
4. Duplicated app CSS reduced: project-management primitive color aliases were removed, customer-success globals collapsed to `entrypoints/tokens.css`, and the leadcarvan factoring template collapsed thirteen token imports to `entrypoints/primitives.css`.
5. Raw CSS gates tightened: the layout checker blocks raw color literals in runtime CSS folders, verifies contrast through `check-token-contrast.mjs`, and is wired into `generate-design-tokens.mjs --check`.
6. Semantic token usage strengthened: the checker verifies semantic role prefixes and component API prefixes, while app-local primitive aliases in project-management are no longer allowed.
7. Cascade layers standardized: `entrypoints/runtime.css` declares the runtime layer order `reset`, `base`, `integrations`, `utilities` and imports reset/global/utilities through those layers.
8. Generated and migration CSS isolated: generated Figma tokens live only in `tokens/CSS/generated/figma.css`; vendor snapshots are classified and checked for provenance without importing generated Figma tokens.

## Verification

```sh
node design_system/scripts/check-token-css-layout.mjs
node design_system/scripts/generate-design-tokens.mjs --check
node design_system/scripts/check-token-contrast.mjs
node design_system/scripts/check-design-system-base.mjs
```

All four commands passed after the closeout changes.

Additional focused checks:

```sh
find design_system/tokens/CSS -maxdepth 1 -type f -name '*.css' | wc -l
node -e "const fs=require('fs'); const path=require('path'); const pkg=JSON.parse(fs.readFileSync('design_system/base/package.json','utf8')); const root=path.resolve('design_system/base'); const failures=[]; for (const [key,target] of Object.entries(pkg.exports||{})) { if (typeof target!=='string') continue; const probe=target.includes('*') ? target.slice(0,target.indexOf('*')) : target; if (!fs.existsSync(path.resolve(root, probe))) failures.push(key+' -> '+target); } if (failures.length) { console.error(failures.join('\n')); process.exit(1); } console.log('Package exports resolved: '+Object.keys(pkg.exports||{}).length);"
rg -n "design_system/base/tokens|design_system/tokens/CSS|@wa-aas/design-system-base/tokens/(?:[^/'\"]+\.css|figma\.css)|--projects-color-primitive-" apps/project-management-app/src/style apps/app-shell-app/platform/ui apps/customer-success-app/src apps/customer-success-app/Active/wa-aas/src apps/app-shell-app/src/style --glob '*.css'
```

Results: root-level token CSS count is `0`, package exports resolved `5`, and the import-boundary search returned no matches.
