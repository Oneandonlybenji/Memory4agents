# Repoint creative-app site import to canonical `sites/` + import yoursolarinfo

Context: [`ASTRO_TO_CREATIVE_LANDING_STRATEGY.md`](../../../reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md).
The creative-app "Import a site" pipeline snapshots `dist/index.html` for 4 sites, but
points at the **stale `apps/customer-success-app/Active/*`** tree. Canonical is `sites/*`.

- [x] Repoint all 4 `htmlPath`s in `scripts/sync-client-success-sites.ts` from `apps/customer-success-app/Active/<slug>/dist/index.html` → `sites/<slug>/dist/index.html`
- [x] Update `Active/*` references in the sync-script docstring (+ `registry.ts`, `htmlToBuilder.ts`, README)
- [x] Regenerate snapshots (`bun run apps/creative-app/scripts/sync-client-success-sites.ts`) — all 4 regenerated from canonical
- [x] Confirm yoursolarinfo snapshot regenerated from canonical source — import yields 91 editable elements (navbar→22 headings/50 text/11 buttons/6 images→footer), project name "Compare solar quotes before you sign | Your Solar Info"
- [x] Update `registry.ts` docstring + `clientSuccessSites/README.md` `Active/*` → `sites/*`
- [x] Verify: `htmlToBuilder.test.ts` 9/9 pass (updated stale leadcarvan hero assertion to canonical copy); check-types running
