<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# CTO Move 13 - SOPS And Secret Rotation Checklist

## Source

Derived from [CTO_REPO_ASSESSMENT.md](../../reports/strategy-and-assessments/CTO_REPO_ASSESSMENT.md), roadmap move 13.

## Goal

Operationalize SOPS and secret rotation by replacing placeholder recipients with real ones and proving encrypt-to-deploy end to end.

## Dependencies

- Move 3: first SOPS proof path and branch-protection verification are complete or in progress.

## P0 - Recipient And Ownership Setup

- [ ] Replace placeholder age recipients with approved real recipients.
- [ ] Document key owners, backup, break-glass access, and revocation.
- [ ] Define which secret classes belong in SOPS versus external secret stores.
- [ ] Add a check that rejects placeholder recipients and plaintext deploy secrets.

## P0 - Encrypt To Decrypt Proof

- [ ] Create or update an approved encrypted deploy-shaped secret file.
- [ ] Prove local decrypt with approved keys.
- [ ] Prove CI or deploy decrypt path without printing values.
- [ ] Prove application/runtime can consume decrypted values.
- [ ] Record which values remain out-of-band and why.

## P1 - Rotation

- [ ] Define rotation cadence by secret class.
- [ ] Run one non-production secret rotation.
- [ ] Prove old credentials stop working or are revoked where safe.
- [ ] Prove new credentials are loaded by the runtime.
- [ ] Add rotation evidence to the runbook.

## P2 - Governance

- [ ] Add owners and expiration reminders for SOPS-managed secrets.
- [ ] Add a quarterly decrypt drill.
- [ ] Add a contributor path for requesting new recipients.
- [ ] Add incident steps for leaked or revoked recipients.

## Evidence

- [ ] Recipient proof captured:
- [ ] Encrypt/decrypt proof captured:
- [ ] Deploy/runtime proof captured:
- [ ] Rotation proof captured:

## Repo-Wide Scanner Triage Evidence - 2026-07-16

- The canonical `bun run security:secrets` scan initially reported 22
  high-confidence matches.
- Every match was reviewed without copying values into this checklist. The set
  consisted of security reference documentation, test fixtures, dynamic
  environment placeholders, mock UI data, and documentation examples.
- No confirmed live credential was found in this scan, so there was no credential
  from this finding set to rotate or revoke.
- Live-shaped mock/example values were replaced with unmistakably fake values.
  Narrow allowlist rules cover only reviewed security-reference and test paths;
  dynamic `${...}` DSN placeholders are not treated as literal credentials.
- `node --check scripts/quality/check-secret-hygiene.mjs` passed.
- `bun run security:secrets` passed with zero unallowlisted matches.
- This evidence closes the repo-wide scanner-triage package. It does not close the
  broader SOPS recipient, decrypt, deployment, rotation-drill, or governance rows
  above.
