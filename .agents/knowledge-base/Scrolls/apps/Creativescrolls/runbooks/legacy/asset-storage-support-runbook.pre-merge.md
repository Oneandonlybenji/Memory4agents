# Asset Storage Support Runbook

Use this runbook for production asset-storage incidents involving uploads, publishing, cache behavior, rights takedown, and private delivery links.

## Upload Failures

- Check the upload intent in `asset_upload_intents` and the paired `asset_records` row.
- If the intent is `expired`, create a new upload intent. Do not extend expired signed URLs.
- If verification failed, inspect `verification_failures_json` for `checksum-mismatch`, `file-signature-mismatch`, `svg-unsafe`, `malware-detected`, or size/dimension failures.
- Keep failed assets in quarantine until the user retries with a clean object or an operator deletes the record.

## Publish Failures

- Confirm the asset status is `ready`.
- Public publishing requires rights metadata with `publicPublishingAllowed=true`.
- Confirm the public URL points to the configured asset host and a public/versioned object path.
- Do not publish quarantine, private generated, customer brand, prompt, or workspace attachment assets without an explicit publish transition.

## CDN And Cache Issues

- Public published variants should use immutable cache headers.
- Draft, private, signed, quarantine, rejected, and workspace attachment assets must use private/no-store or short signed-link headers.
- Confirm public URLs point to the dedicated asset host/path and not private signed URLs.
- Purge CDN only for metadata or routing mistakes; versioned immutable URLs should normally be replaced, not purged.

## Rights Takedown

- Unpublish the asset first so public delivery stops.
- Preserve audit events and rights metadata for investigation.
- Replace public render references with a compliant asset or a safe fallback variable.
- Do not delete archive evidence until legal or retention policy allows it.

## Private-Link Expiration

- Private download links should be short-lived.
- If a link expires, issue a fresh signed URL or backend-mediated download request after authentication.
- Never put private signed URLs into shared-cache HTML, global CSS, or public stylesheet variables.

## Operator Review Queue

- Use `GET /backend/assets/admin/review-queue` to inspect quarantined, processing, rejected, and expired upload records in the active operator scope.
- Review `verificationFailuresJson` before deleting or asking the user to retry.
- Treat `svg-unsafe` and `malware-detected` as security events, not ordinary content errors.
