# WA AAS Site Final Checklist

Generated: 2026-07-25
Site scope: `sites/wa-aas`
Public host: `wa-aas.com` / core host
Site class: platform public runtime, Next.js.

## Snapshot

| Bucket | Files | Done/Total | Open | Notes |
| --- | ---: | ---: | ---: | --- |
| Site completion burn-down | 1 | 0/9 | 9 | WA-AAS public runtime owner final. |

## Completion Burn-down

- [ ] Confirm `sites/README.md`, tenant/core-host ownership, and analytics ownership are current.
- [ ] Confirm dependencies, lockfile state, package scripts, and Next.js config.
- [ ] Run the supported public-runtime build lane and record command/output or blocker.
- [ ] Prove runtime output through the owning platform lane, not Astro `dist/`.
- [ ] Prove local route behavior through the owning App Shell/public runtime.
- [ ] Prove browser-visible canonical public pages, responsive behavior, assets, structured data, and no incoherent overlap.
- [ ] Prove public-host and analytics/consent behavior only in matching proof lanes.
- [ ] Reconcile `wa-aas-public-page-best-practices-completion-checklist.md` and domain-separation rows.
- [ ] Refresh `SITES.final.md` and run `bun run checklists:refresh`.
