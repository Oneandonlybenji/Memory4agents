# ADR: Client DNS And Mailgun Domain Ownership

## Decision

App-Shell owns customer landing-page domain onboarding and client Mailgun email-domain status. It extends the existing Cloudflare for SaaS custom-hostname flow instead of creating a parallel DNS system.

## Consequences

- `company_custom_domains` stores DNS scope, landing-page purpose, generated DNS instructions, verification timestamps, and the published preview binding.
- Public custom hostnames resolve through verified active custom-domain rows and serve the existing published preview renderer.
- `client_email_domains` tracks Mailgun subdomain setup for SPF, DKIM, MX, tracking, and inbound route status.
- Inbound Mailgun replies resolve owner/workspace from verified `client_email_domains`; static `MAILGUN_INBOUND_OWNER_USER_ID` remains fallback only.
- Subdomains are v1 default. Apex is gated by preflight. Full DNS delegation remains a managed-service runbook.
