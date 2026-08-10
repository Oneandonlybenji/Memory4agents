# WA-AAS Flat Cost Reference

Status date: April 29, 2026.

This is a flat cost sheet for the current WA-AAS production shape: Linode/Akamai hosting, Cloudflare edge, OpenAI/Gemini/Claude LLM calls, Twilio/WhatsApp user messaging, and Mailgun email.

## Baseline Monthly Hosting

| Item | Flat cost | Notes |
| --- | ---: | --- |
| Linode 4 GB shared CPU app node | $24/mo | 2 CPU, 4 GB RAM, 80 GB disk, 4 TB transfer |
| Linode managed PostgreSQL 2 GB, 1 node | $32/mo | 1 CPU, 2 GB RAM, 50 GB storage |
| Cloudflare Workers Paid | $5/mo | Account-level minimum for Workers/Pages Functions/KV/D1/Durable Objects |
| Cloudflare DNS/CDN Free | $0/mo | Enough for basic DNS/CDN |
| Base starter total | $61/mo | App node + managed Postgres + Workers |

## Recommended Monthly Hosting

| Item | Flat cost |
| --- | ---: |
| Base starter total | $61/mo |
| Linode NodeBalancer | $10/mo |
| Linode app-node backups, 4 GB node | $5/mo |
| Linode Object Storage minimum | $5/mo |
| Recommended production total | $81/mo |
| Add Cloudflare Pro, if needed | +$25/mo per domain |
| Recommended with Cloudflare Pro | $106/mo |

## Small HA Monthly Hosting

| Item | Flat cost |
| --- | ---: |
| Two Linode 4 GB app nodes | $48/mo |
| Linode managed PostgreSQL 2 GB, 3 nodes | $74/mo |
| Linode NodeBalancer | $10/mo |
| Cloudflare Workers Paid | $5/mo |
| Linode Object Storage minimum | $5/mo |
| Backups for two 4 GB app nodes | $10/mo |
| Small HA total | $152/mo |
| Add Cloudflare Pro, if needed | +$25/mo per domain |

## Storage Costs

| Storage item | Flat cost |
| --- | ---: |
| Linode 4 GB app node included disk | 80 GB included |
| Linode managed PostgreSQL 2 GB included disk | 50 GB included |
| Linode Block Storage | $0.10/GB-mo |
| Linode Block Storage, 80 GB | $8/mo |
| Linode Block Storage, 160 GB | $16/mo |
| Linode Block Storage, 320 GB | $32/mo |
| Linode Object Storage | $5/mo minimum, includes up to 250 GB |
| Linode Object Storage above 250 GB | $0.02/GB-mo |
| Linode Object Storage outbound transfer | First 1 TB free, then $0.005/GB |
| Cloudflare R2 Standard | First 10 GB free, then $0.015/GB-mo |
| Cloudflare R2 Standard, 100 GB stored | About $1.35/mo before operations |
| Cloudflare R2 Standard, 1 TB stored | About $15/mo before operations |
| Cloudflare R2 Class A operations | $4.50 per million writes/lists |
| Cloudflare R2 Class B operations | $0.36 per million reads/heads |
| Cloudflare R2 egress | $0 |
| Cloudflare D1 storage | First 5 GB included on Workers Paid, then $0.75/GB-mo |
| Cloudflare KV storage | First 1 GB included on Workers Paid, then $0.50/GB-mo |
| Twilio call recording storage | $0.0005/min-mo |
| OpenAI file search storage | First 1 GB free, then $0.10/GB-day |
| OpenAI file search tool calls | $2.50 per 1,000 calls |

Use Cloudflare R2 for user uploads, generated artifacts, exported reports, recordings copied out of Twilio, and other object-style files. Use Postgres for relational app data only. Avoid OpenAI file search as primary storage because $0.10/GB-day is about $3/GB-mo.

## LLM Token Costs

| Linked model/provider | Input | Cached input | Output |
| --- | ---: | ---: | ---: |
| Gemini `gemini-2.5-flash` | $0.30 / 1M tokens | $0.03 / 1M tokens | $2.50 / 1M tokens |
| Claude `claude-sonnet-4-5` | $3.00 / 1M tokens | $0.30 / 1M token cache hit | $15.00 / 1M tokens |
| OpenAI current comparable `gpt-5.4` | $2.50 / 1M tokens | $0.25 / 1M tokens | $15.00 / 1M tokens |
| OpenAI `gpt-5.5` | $5.00 / 1M tokens | $0.50 / 1M tokens | $30.00 / 1M tokens |

The repo default currently names `gpt-5.2`, but current OpenAI pricing lists `gpt-5.4` and `gpt-5.5`. Budget using `gpt-5.4` unless the configured default is changed to a cheaper or newer model.

Flat example: one assistant turn with 2k input tokens and 1k output tokens.

| Model | Cost per turn |
| --- | ---: |
| Gemini 2.5 Flash | About $0.0031 |
| Claude Sonnet 4.5 | About $0.021 |
| OpenAI GPT-5.4 | About $0.020 |
| OpenAI GPT-5.5 | About $0.040 |

## Voice And Transcription

| Item | Flat cost |
| --- | ---: |
| OpenAI `gpt-4o-transcribe` | About $0.006/min |
| OpenAI `gpt-4o-mini-transcribe` | About $0.003/min |
| Twilio local outbound voice | $0.014/min |
| Twilio local inbound voice | $0.0085/min |
| Twilio browser/app voice | $0.004/min each direction |
| Twilio call recording | $0.0025/min |
| Twilio call recording storage | $0.0005/min-mo |

## User Communication Costs

| Channel | Flat cost |
| --- | ---: |
| Twilio SMS long code outbound | $0.0083 per segment, plus carrier fees |
| Twilio SMS long code inbound | $0.0083 per segment, plus carrier fees |
| Twilio local phone number | Usually about $1.15/mo |
| Twilio toll-free phone number | Usually about $2.15/mo |
| Twilio WhatsApp fee | $0.005/message inbound or outbound |
| WhatsApp Meta template fees | Pass-through, varies by template/category/country |
| Mailgun Free | $0/mo, 100 emails/day |
| Mailgun Basic | $15/mo, 10,000 emails/mo |
| Mailgun Foundation | $35/mo, 50,000 emails/mo |
| Mailgun Scale | $90/mo, 100,000 emails/mo |

## Per-User Variable Examples

| User pattern | Monthly variable cost per user |
| --- | ---: |
| 20 Gemini assistant turns, 10 SMS, 10 emails | About $0.20-$0.30 |
| 20 Claude or GPT-5.4 turns, 10 SMS, 10 emails | About $0.55-$0.70 |
| Add 30 outbound voice minutes | Add about $0.42 |
| Add 30 recorded voice minutes | Add about $0.075 recording + storage |
| Add 100 MB stored user files in R2 | Add about $0.0015/mo before operations |

## Practical Flat Budget

| Stage | Monthly fixed cost | Variable cost driver |
| --- | ---: | --- |
| Local/dev with paid APIs only | $0 infrastructure | LLM, SMS, voice, email only |
| Starter production | $61/mo | LLM, storage operations, SMS, voice, email |
| Recommended production | $81/mo | Same variable costs |
| Recommended with Cloudflare Pro | $106/mo | Same variable costs |
| Small HA production | $152/mo | Same variable costs |

## Source Links

- Linode/Akamai pricing: https://www.linode.com/pricing/
- Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Cloudflare KV pricing: https://developers.cloudflare.com/kv/platform/pricing/
- OpenAI pricing: https://developers.openai.com/api/docs/pricing
- Gemini pricing: https://ai.google.dev/gemini-api/docs/pricing
- Anthropic Claude pricing: https://docs.anthropic.com/en/docs/about-claude/pricing
- Twilio SMS pricing: https://www.twilio.com/en-us/sms/pricing/us
- Twilio Voice pricing: https://www.twilio.com/en-us/voice/pricing/us
- Twilio WhatsApp pricing: https://www.twilio.com/en-us/whatsapp/pricing
- Mailgun pricing: https://www.mailgun.com/pricing/
