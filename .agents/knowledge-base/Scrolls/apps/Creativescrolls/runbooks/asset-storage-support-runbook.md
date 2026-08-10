# Asset Storage Support Runbook

Last updated: 2026-06-04

Use this when asset upload, publish, delivery, rights, or signed-link failures are reported. This runbook covers the durable asset-storage path described by `.agents/knowledge-base/Scrolls/strategies/asset-storage-implementation-strategy.md` and tracked by `.agents/knowledge-base/Scrolls/checklists/asset-storage-implementation-checklist.md`.

## First Checks

1. Confirm whether the failing asset is a repo-static asset, draft tenant asset, published public asset, private published asset, or quarantined upload.
2. Run `bun run quality:asset-storage:report` and confirm the checklist, contract package, backend migration, adapter module, and quality guard are present.
3. For backend issues, confirm `assets.object-store.provider`, `assets.object-store.bucket`, `assets.object-store.local-dir`, `assets.object-store.public-base-url`, and `assets.upload-intent.ttl-seconds` are set as expected.
4. For Creative/public-site issues, confirm the renderer is resolving asset records and variants rather than local URLs, data URLs, or fixture content.

## Upload Failures

- Check the upload intent status first: `created`, `uploading`, `uploaded`, `verifying`, `accepted`, `rejected`, or `expired`.
- Reject uploads that fail owner-app, tenant, MIME type, byte size, checksum, signature, or permission checks.
- Treat user filenames as metadata only. Object keys must come from the generated key path.
- If an upload expires, create a new intent. Do not extend expired signed URLs.
- Keep failed or unverified uploads in `quarantine` or `draft`; do not publish them manually.

## Publish Failures

- Confirm the asset is `ready` before publishing.
- Confirm public publish requests include rights metadata for non-system assets.
- Confirm `visibility = public`, `status = published`, and `cache_policy` is public-safe only after the asset is approved for public delivery.
- Confirm public URLs point to the dedicated asset host/path and not private signed URLs.
- For Creative exports, confirm builder records store asset IDs/keys and resolve the latest published variant at render time.

## CDN And Cache Issues

- Public variants should use immutable, versioned URLs when possible.
- Drafts, customer brand assets, generated private assets, prompts, workspace attachments, and signed delivery must use private/no-store or short signed-cache headers.
- Never put private signed URLs into shared-cache HTML, global CSS, or public stylesheet variables.
- If a stale public asset is visible, verify whether the published variant URL changed. If the URL did not change, the issue is a publish/versioning miss before it is a CDN purge issue.

## Rights Takedown

- Archive or unpublish the asset record before removing objects.
- Record an audit event with the takedown reason, actor, and rights metadata snapshot.
- Remove public delivery URLs and published variants. Keep private audit evidence unless legal hold or retention policy requires a different action.
- Re-run the public asset report once it exists and confirm no public assets reference the removed record.

## Private-Link Expiration

- Signed/private delivery links are intentionally short-lived.
- Regenerate a signed link through the backend when the user still has permission.
- Do not widen cache headers to make private links last longer.
- If repeated expirations are reported, check client retry behavior and upload/download clock skew before increasing TTL policy.

## Operator Review Queue

- Use `GET /backend/assets/admin/review-queue` to inspect quarantined, processing, rejected, and expired upload records in the active operator scope.
- Review `verificationFailuresJson` before deleting or asking the user to retry.
- Treat `svg-unsafe` and `malware-detected` as security events, not ordinary content errors.
