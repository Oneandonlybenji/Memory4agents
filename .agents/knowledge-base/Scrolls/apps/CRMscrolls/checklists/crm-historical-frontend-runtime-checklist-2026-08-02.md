# CRM Historical Frontend Runtime Checklist - 2026-08-02

Scope: serve the two CRM frontend commits identified in the current conversation without changing the dirty primary checkout.

Targets:
- `1303d5aa3415e96b50a57bf734565ffc23763ec3` - earlier `apps/crm-tool` look-and-feel change.
- `6d395f2d3b5b954820e7413afd887d4dc11ab247` - current `apps/crm-app` shell/style restyle checkpoint.

Ports:
- `4303` for `1303d5aa3`.
- `4306` for `6d395f2d3`.

Checklist:
- [x] Extract both commits into isolated `/tmp` trees.
- [x] Resolve dependencies without mutating the primary dirty checkout.
- [x] Build or start `1303d5aa3` CRM frontend and prove the URL responds.
- [x] Build or start `6d395f2d3` CRM frontend and prove the URL responds.
- [x] Report exact URLs, commit IDs, commands, and proof limits.

Evidence:
- `1303d5aa3`: extracted to `/tmp/wa-aas-crm-1303d5aa3-20260802`, built `@wa-aas/ui`, built `apps/crm-tool`, and served with Vite preview on `http://127.0.0.1:4303/crm/`; local HTTP probe returned `200 text/html`.
- `1303d5aa3` proof limit: the archived commit needed a local-only copied `responsive-breakpoint-tokens.css` shim under `/tmp/.../apps/app-shell-next/src/app-shell/styles/crm/` because the commit imported that file from the wrong relative path.
- `6d395f2d3`: extracted to `/tmp/wa-aas-crm-6d395f2d3-20260802`, forced a frozen install to repair the missing cached Next package, built `apps/crm-app`, and served the production Next output on `http://127.0.0.1:4306/crm/`; local HTTP probe returned `200 text/html; charset=utf-8`.
- `6d395f2d3` proof limit: the archived commit needed an empty `.git` marker in the `/tmp` extraction so the historical runner could locate the repo root.
