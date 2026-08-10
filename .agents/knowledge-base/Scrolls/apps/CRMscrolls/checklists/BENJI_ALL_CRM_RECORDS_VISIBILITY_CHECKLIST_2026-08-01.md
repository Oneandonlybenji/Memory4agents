# Benji All CRM Records Visibility Checklist - 2026-08-01

Scope: Verify that Benji's canonical Lead Caravan workspace loads the complete current CRM bootstrap without weakening tenant isolation, and pin the unbounded bootstrap behavior with a regression test.

Target user:

- Benji FB Tucker, `benji@leadcaravan.com`

Target scope:

- Organization: Lead Caravan (`9f670186-97c6-4a5e-bebd-699afb1ae046`)
- Workspace: Benjilee94 Workspace (`f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`)

## Execution

- [x] Confirm the CRM access and bootstrap model before mutation.
  - Evidence: `CrmFrontendReadService.getCrmModel` resolves the authenticated session organization/workspace, while `PostgresCrmFrontendRepository.loadCrmModel` loads the current snapshot plus live overlays with unbounded aggregate entity queries. Collection endpoints remain paged independently.
- [x] Confirm Benji has CRM read access to the target scope.
  - Evidence: Postgres membership readback shows Benji is an owner of Lead Caravan and a member of Benjilee94 Workspace with `app.crm.access` and `crm:read`.
- [x] Compare the target scope's loadable rows with the authenticated root payload.
  - Evidence: a short-lived Benji proof session returned HTTP 200 from `/backend/crm`; payload counts and actual array lengths matched exactly: contacts 3,638; companies 12,363; properties 759; locations 26,675; sources 1,290; offers 107; deals 15.
- [x] Remove the short-lived proof session.
  - Evidence: direct Postgres cleanup returned zero remaining rows for proof session `58e0b954-34d-4f5a-8eb1-2c20a4aa40d1`.
- [x] Add a backend regression test proving the root CRM bootstrap returns more than the 200-row collection-page limit without truncation.
  - Evidence: `PostgresCrmFrontendRepositoryTest` now loads 201 contacts through `loadCrmModel`, asserts the payload/count retain all 201, and asserts the aggregate contacts SQL has no `LIMIT`.
- [x] Run the smallest focused source/test checks and record exact results or blockers.
  - Pass: the authenticated `/backend/crm` payload returned all loadable target-scope rows, its declared counts matched every entity array length, and the temporary proof session was removed.
  - Pass: `git diff --check` and the edited-file trailing-whitespace scan completed cleanly.
  - Blocked before test execution: focused Gradle test selection reached `:kspKotlin` and exhausted its configured 2 GiB heap (`java.lang.OutOfMemoryError: Java heap space`); this was not an assertion failure.
  - Blocked before test execution: the CRM frontend test loader could not resolve the existing `@tanstack/react-query` dependency.
  - Blocked by repository tooling: the root has no `quality:boundaries` script alias; `check:repo-structure`, `security:secrets`, and `checklists:refresh` produced no findings or completion and were stopped after hanging.
- [x] Record runtime provenance and tenant-scope limits honestly.
  - Runtime limit: port 8080 is healthy but its backend container is mounted from checkout `/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`, not this `/f52571...` checkout. The authenticated count match proves shared local backend/database behavior, not exact-checkout browser/runtime provenance.
  - Scope limit: Benji belongs to more than one organization/workspace. The complete record set above is intentionally isolated to Lead Caravan / Benjilee94 Workspace; a fresh unscoped session can select an older membership until Benji chooses this workspace in the account switcher.
