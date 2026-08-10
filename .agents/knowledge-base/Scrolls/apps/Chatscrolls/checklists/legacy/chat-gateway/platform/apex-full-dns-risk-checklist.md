# Apex And Full-DNS Risk Checklist

Use this checklist before activating `client.com`, `www.client.com`, or delegated nameservers.

## Apex Preflight

- Document the current apex and `www` records.
- Confirm the existing website impact and maintenance window.
- Decide whether `www` redirects to apex or apex redirects to `www`.
- Lower TTL before cutover.
- Prepare rollback records before changing DNS.
- Confirm the DNS provider supports ALIAS, ANAME, flattened CNAME, or Cloudflare CNAME flattening.
- Activate only after Cloudflare hostname and SSL validation are active.

## Full DNS Delegation

- Get explicit client approval for managed DNS.
- Import the existing zone before nameserver changes.
- Preserve MX, SPF, DKIM, DMARC, verification TXT, payment, and analytics records.
- Compare imported zone records with the source zone.
- Keep nameserver rollback steps and old zone exports available.

Full DNS delegation is not part of v1 automation.
