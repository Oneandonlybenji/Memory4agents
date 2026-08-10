# Mailgun Client Email-Domain Runbook

Scope: authenticated outbound email and inbound replies on a Mailgun subdomain such as `mg.client.com`.

## Rules

- Do not change the customer's root mailbox MX records in v1.
- Provision and verify Mailgun DNS only on the Mailgun subdomain.
- Required records are SPF TXT, DKIM TXT/CNAME, optional tracking CNAME, and Mailgun MX records for inbound replies.
- Inbound replies forward to `/backend/mailgun/webhooks/inbound`.
- Chat routing resolves owner, organization, and workspace from `client_email_domains`, falling back to `MAILGUN_INBOUND_OWNER_USER_ID` only when no verified client domain matches.

## Verification

1. Create the domain from Company Settings > Email Domains.
2. Add the displayed DNS records at the client DNS provider.
3. Refresh status until SPF, DKIM, MX, and inbound route are verified/configured.
4. Send a reply to an address on the Mailgun subdomain and confirm the chat appears under the resolved owner/workspace.

Root-domain MX changes, full mailbox migration, and managed DNS delegation are outside v1.
