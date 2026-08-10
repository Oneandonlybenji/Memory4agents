# Creative Landing Page Domain Policy

Status date: 2026-06-05

Purpose: define how Creative landing page custom domains behave across publish, republish, unpublish, and delete flows.

## Policy

Unpublish removes the live page mapping but keeps the custom hostname attached to the landing page project.

The domain should move from `published` back to `verified`, clear `isPrimary`, and clear `liveUrl`. Creative should not delete or deactivate the Cloudflare custom hostname during unpublish.

Delete-domain is the explicit destructive action that removes the custom hostname from Cloudflare when Cloudflare is configured.

## Rationale

- Unpublish is a content availability action, not domain offboarding.
- Keeping a verified hostname attached allows quick republish without forcing the user through DNS validation again.
- Accidental unpublish should not destroy Cloudflare hostname state or require support recovery.
- Delete-domain remains available when a user intentionally wants to remove the host from the project.

## Required Behavior

- Publish requires the selected domain to verify through Cloudflare refresh first.
- Republish requires an existing live revision or pending live state.
- Unpublish clears `primaryDomain`, `liveUrl`, and the current published status.
- Unpublish changes published domains back to `verified`, not deleted.
- Delete-domain removes the Cloudflare custom hostname when configured.
- Public custom-host lookup must fail closed unless project, domain, Cloudflare hostname, and SSL states are active.

## Evidence In Source

- `CreativeWriteService.unpublishLandingPageProject` clears live mapping and moves published domains back to `verified`.
- `CreativeWriteService.deleteLandingPageProjectDomain` calls `CreativeCloudflareForSaasService.delete`.
- `CreativeWriteService.publishLandingPageProjectInternal` refreshes the selected domain before publishing.
