# MCP Integration Candidates

Status date: April 29, 2026.

Source inventory: [team-profile-integrations-inventory.md](team-profile-integrations-inventory.md).

The Profile and Team integration catalog already supports `mcp` as a connection method in code, but none of the 129 catalog providers are currently marked as MCP integrations. Workflow Builder already has an external `mcp_server` step, so the clean path is to add MCP servers for high-value providers and then mark those providers with `mcp` once the server exists.

## Recommendation

Build MCPs first for systems where agents need to read, search, summarize, and make small auditable updates. Do not start with payment execution, messaging sends, ad spend changes, lending decisions, or insurance policy actions unless they are heavily permissioned and review-gated.

## Priority 1: Build First

These are the best MCP fits because they expose useful context and low-risk tools for agent workflows.

| Integration | Why MCP fits | Suggested MCP tools |
| --- | --- | --- |
| `notion` | Knowledge bases, docs, and databases are ideal MCP resources. | `search_pages`, `get_page`, `query_database`, `create_page`, `append_block` |
| `aws-s3` | Artifacts, exports, attachments, and generated files need file-list/read/write tools. | `list_objects`, `get_object`, `put_object`, `create_presigned_url`, `delete_object` |
| `snowflake` | Data warehouse querying is a strong MCP use case with read-only guardrails. | `list_databases`, `list_schemas`, `describe_table`, `run_readonly_query` |
| `jira` | Issues, boards, sprints, and comments are common agent work objects. | `search_issues`, `get_issue`, `create_issue`, `add_comment`, `transition_issue` |
| `asana` | Task and project execution maps well to agent action tools. | `search_tasks`, `get_task`, `create_task`, `update_task`, `add_comment` |
| `monday` | Board/item workflows are structured and easy to expose. | `list_boards`, `get_item`, `create_item`, `update_column_values` |
| `clickup` | Tasks, docs, spaces, and lists are good MCP resources/tools. | `search_tasks`, `get_task`, `create_task`, `update_task`, `add_comment` |
| `salesforce` | CRM read/write workflows are high-value if fields are constrained. | `search_records`, `get_record`, `create_task`, `update_record`, `log_activity` |
| `hubspot` | CRM contacts, companies, deals, notes, and tasks are high-value agent surfaces. | `search_contacts`, `get_company`, `get_deal`, `create_note`, `update_deal_stage` |
| `pipedrive` | Pipeline and activity updates are compact and agent-friendly. | `search_deals`, `get_deal`, `create_activity`, `update_deal`, `add_note` |
| `gohighlevel` | Sales/support workflows benefit from contact and opportunity tools. | `search_contacts`, `get_contact`, `create_task`, `update_opportunity`, `add_note` |
| `zendesk` | Support tickets and knowledge search are strong MCP resources. | `search_tickets`, `get_ticket`, `add_internal_note`, `update_ticket_status` |
| `intercom` | Conversations, contacts, and help-center content fit MCP well. | `search_conversations`, `get_conversation`, `reply_internal_note`, `search_articles` |
| `slack` | Team context and channel search are valuable, but sends should be gated. | `search_messages`, `get_thread`, `list_channels`, `send_message_reviewed` |
| `teams` | Similar to Slack for org communication and meeting context. | `search_messages`, `get_chat`, `list_channels`, `send_message_reviewed` |
| `discord` | Useful for community/support workflows. | `search_messages`, `get_channel`, `send_message_reviewed` |
| `google-analytics` | Analytics read/query tools are safe and high-leverage. | `get_properties`, `run_report`, `get_realtime_report` |
| `mixpanel` | Product analytics queries and funnel reports are useful to agents. | `query_events`, `run_funnel`, `get_cohort`, `export_report` |
| `amplitude` | Similar product analytics use case. | `query_events`, `run_chart`, `get_cohort`, `export_report` |

## Priority 2: Good Candidates With Guardrails

These can be MCPs, but writes should require explicit approval, idempotency keys, and audit events.

| Category | Integrations | MCP stance |
| --- | --- | --- |
| Ecommerce | `shopify` | Good for catalog/order/customer reads. Mutating inventory, refunds, fulfillment, and discounts should be guarded. |
| Accounting | `quickbooks-online`, `xero`, `netsuite`, `sage-intacct`, `freshbooks`, `wave`, `zoho-books`, `myob`, `oracle-financials`, `dynamics-business-central` | Strong read/reporting MCPs. Invoice, payment, journal, reconciliation, and vendor changes should be approval-gated. |
| Payments | `stripe`, `square`, `paypal-braintree`, `adyen`, `authorizenet`, `paddle`, `sezzle` | Useful for customer/subscription/transaction reads. Payment creation, refunds, captures, cancellations, and webhook config changes should stay behind explicit confirmation. |
| Messaging and email | `mailgun`, `sendgrid`, `amazon-ses`, `postmark`, `telegram`, `whatsapp`, `ringcentral`, `twilio`, `ably`, `imessage` | Good for message lookup, delivery status, and drafts. Sends/calls should be human-reviewed or policy-gated. |
| Social | `facebook`, `x`, `instagram`, `youtube`, `tiktok`, `linkedin`, `threads`, `snapchat`, `reddit` | Good for content search, metrics, drafts, and moderation queues. Publishing/deleting should be approval-gated. |
| Advertising | `google-ads`, `meta-ads`, `tiktok-ads`, `linkedin-ads`, `microsoft-advertising`, `amazon-ads`, `pinterest-ads`, `snapchat-ads`, `reddit-ads`, `criteo` | Good for reporting and diagnostics. Budget, bid, targeting, and campaign status mutations are high-risk and should require review. |
| Integration platforms | `zapier`, `make`, `workato`, `tray`, `n8n`, `mulesoft`, `boomi`, `celigo`, `jitterbit`, `pabbly-connect` | Useful for listing recipes/scenarios/jobs and triggering approved workflows. Creating or editing automations should be guarded. |
| IDE and editor | `vscode`, `cursor`, `windsurf`, `jetbrains`, `visual-studio`, `zed`, `neovim`, `xcode`, `android-studio` | Possible MCPs for workspace/plugin metadata, but lower value than source-control/build/test MCPs. Treat as later unless there is a specific IDE workflow. |

## Priority 3: Later Or Domain-Specific

These are possible MCPs, but they should come after the general business systems because they need deeper domain rules, vendor-specific API behavior, or compliance review.

| Category | Integrations | MCP stance |
| --- | --- | --- |
| Insurance | `guidewire`, `duck-creek`, `applied-epic`, `vertafore`, `ezlynx`, `ivans`, `insurity`, `snapsheet`, `socotra`, `one-inc` | Build only around read/search, claim/policy summaries, and draft updates first. Binding, billing, claim settlement, and policy changes need strict review gates. |
| Auto finance | `routeone`, `dealertrack`, `autofi`, `ally-lending`, `capital-one-auto`, `santander-auto`, `westlake-financial`, `global-lending-services`, `credit-acceptance`, `open-lending` | Treat as regulated workflow MCPs. Start with application status and document lookup, not credit decisions or submissions. |
| Solar workflow | `aurora-solar`, `opensolar`, `solo`, `sunbase`, `enerflo`, `solargraf`, `scanifly`, `salesrabbit`, `jobnimbus`, `solarnexus`, `helioscope`, `energy-toolbase`, `eagleview`, `goodleap`, `sunlight-financial`, `sungage` | Good domain MCPs after CRM/project basics are live. Start with project/design/proposal lookup and draft generation. |
| AI providers | `openai`, `claude`, `gemini` | Do not make these first-class MCPs just to call models. Keep them as model providers unless exposing account/project/file/vector-store management tools. |
| Custom webhook | `webhook` | This is already generic integration plumbing. It can be an MCP target/bridge, but not a provider-specific MCP by itself. |

## Suggested Build Order

1. `notion`, `aws-s3`, `snowflake`
2. `jira`, `asana`, `clickup`, `monday`
3. `salesforce`, `hubspot`, `pipedrive`, `gohighlevel`
4. `zendesk`, `intercom`
5. `slack`, `teams`, `discord`
6. `google-analytics`, `mixpanel`, `amplitude`
7. `shopify`, then accounting and payments with approval-gated writes
8. Messaging, social, and advertising with draft-first tools
9. Finance, insurance, and solar domain systems after policy and audit controls exist

## Standard MCP Shape

Every provider MCP should use the same baseline shape:

- Resources: read-only objects such as records, tickets, tasks, docs, conversations, files, reports, and schemas.
- Tools: bounded actions with typed inputs, small response payloads, idempotency keys, and clear error codes.
- Auth: reuse Profile/Team integration credentials by owner scope: `user`, `org`, and `team`.
- Safety: read-only by default; require explicit approval for send, spend, publish, delete, payment, lending, insurance, and external-user-impacting actions.
- Observability: emit provider, owner scope, tool name, object id, request id, result status, and audit metadata.

## Catalog Changes Needed

When a server exists for a provider, update `apps/app-shell-app/src/app/data/profile-integrations.ts` by adding `mcp` to that provider's `connectionMethods`.

Initial examples:

```ts
connectionMethods: ["api", "mcp"]
```

For Slack or payment providers that already use webhooks:

```ts
connectionMethods: ["api", "webhook", "mcp"]
```
