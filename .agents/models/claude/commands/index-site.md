---
description: Resolve or refresh a specific standalone site page index and URL
argument-hint: ~site-name
allowed-tools: Read, Bash
---

Resolve and refresh the page index for the requested standalone site.

Input: **$ARGUMENTS**. Accept a leading `~`, for example `~leadcarvan`.

Run:

```bash
bun run index:site -- $ARGUMENTS
```

Use the script output as the source of truth for:

- index artifact path
- project/site URL
- route count
- command flag

If the user asks only to inspect or check, run one of:

```bash
bun run index:site -- $ARGUMENTS --check
bun run index:site -- $ARGUMENTS --json
```

Do not guess hostnames. If the script cannot resolve the site, run:

```bash
bun run index:site -- --list
```

Then ask for a more exact site name.
