<!-- burn-phase: 4 (Deep book) — set 2026-07-23 by checklist:phases --apply -->
# Webhook Scaling Implementation Checklist

Use this checklist to turn the webhook scaling architecture in [WEBHOOK_SCALING_ARCHITECTURE.md](WEBHOOK_SCALING_ARCHITECTURE.md) into an implementation plan for 1M, 10M, and 100M webhook deliveries per day.

## Current Status

- [ ] Target daily volume has been selected: 1M, 10M, or 100M webhooks/day.
- [ ] Burst target has been selected, with 10x daily-average burst as the default baseline.
- [ ] The system has an identified source of truth for domain events.
- [ ] The system has an identified owner for webhook delivery infrastructure.
- [ ] The implementation tier is documented in the project architecture notes.

## P0 - Required Foundation

### Event Capture

- [ ] Add a transactional outbox or equivalent durable event store.
- [ ] Ensure business state and outbox event creation happen in the same transaction where possible.
- [ ] Assign every event a stable `event_id`.
- [ ] Store `tenant_id`, `event_type`, `payload`, `payload_version`, and `created_at`.
- [ ] Add an outbox publisher that can resume safely after process restart.
- [ ] Confirm no webhook HTTP calls are made inline with user-facing product transactions.

### Fanout And Delivery Jobs

- [ ] Add a fanout service that converts one domain event into one delivery job per endpoint.
- [ ] Assign every delivery job a stable `delivery_id`.
- [ ] Store `event_id`, `endpoint_id`, `tenant_id`, `status`, `attempt_count`, and `next_attempt_at`.
- [ ] Ensure endpoint disablement prevents new delivery jobs from being sent.
- [ ] Ensure delivery jobs can be replayed without recreating the original domain event.

### Queue Or Stream

- [ ] Select the P0 queue or stream technology.
- [ ] Confirm the selected queue supports durable persistence.
- [ ] Confirm the selected queue supports horizontal consumer scaling.
- [ ] Confirm duplicate and out-of-order messages are acceptable at the queue layer.
- [ ] Add queue-depth and oldest-message-age metrics.
- [ ] Add alerts for queue backlog growth.

### Delivery Workers

- [ ] Add horizontally scalable delivery workers.
- [ ] Workers pull delivery jobs in batches where the queue supports batching.
- [ ] Workers load endpoint config and secret before delivery.
- [ ] Workers sign payloads before HTTP delivery.
- [ ] Workers use short connect and read timeouts.
- [ ] Workers record every delivery attempt.
- [ ] Workers mark `2xx` responses as delivered.
- [ ] Workers retry `408`, `429`, `5xx`, and timeout failures.
- [ ] Workers do not assume global event ordering.

### Idempotency

- [ ] Document at-least-once delivery semantics for webhook consumers.
- [ ] Include stable event IDs in every payload or header set.
- [ ] Include stable delivery IDs in every payload or header set.
- [ ] Ensure replaying the same delivery does not create duplicate internal delivery records.
- [ ] Add a uniqueness constraint or equivalent guard on delivery identity.
- [ ] Add tests for duplicate delivery job processing.

### Retry And Dead Letter Handling

- [ ] Add durable retry state.
- [ ] Add exponential backoff with jitter.
- [ ] Separate fresh delivery traffic from retry traffic where possible.
- [ ] Define max attempts.
- [ ] Define permanent failure rules.
- [ ] Move exhausted deliveries to a DLQ.
- [ ] Preserve attempt history for DLQ records.
- [ ] Add manual replay from DLQ.
- [ ] Add alerts for DLQ growth.

### Security

- [ ] Use HMAC signatures for webhook payloads.
- [ ] Include timestamped signatures to reduce replay risk.
- [ ] Store one secret per endpoint.
- [ ] Store endpoint secrets in a secret manager or encrypted storage.
- [ ] Add endpoint secret rotation.
- [ ] Audit endpoint URL and secret changes.
- [ ] Document signature verification for consumers.

### Observability

- [ ] Track delivery success rate.
- [ ] Track retry rate.
- [ ] Track DLQ rate.
- [ ] Track endpoint p95 and p99 latency.
- [ ] Track worker saturation.
- [ ] Track tenant-level throughput.
- [ ] Track delivery attempts by status code.
- [ ] Add a searchable delivery log.
- [ ] Add a replay UI or replay API.

## P1 - 10M Per Day Readiness

### Throughput

- [ ] Validate average throughput target of about 116 deliveries/sec.
- [ ] Validate 10x burst target of about 1,157 deliveries/sec.
- [ ] Load test the queue, worker pool, and delivery status writes.
- [ ] Confirm worker autoscaling responds to queue depth.
- [ ] Confirm worker autoscaling responds to oldest-message age.
- [ ] Confirm delivery status writes do not saturate the primary OLTP database.

### Isolation

- [ ] Add per-endpoint concurrency limits.
- [ ] Add per-tenant rate limits.
- [ ] Add per-endpoint failure counters.
- [ ] Add automatic endpoint suppression or pausing for sustained failure.
- [ ] Ensure one slow endpoint cannot starve unrelated endpoints.
- [ ] Ensure retry backlog cannot starve fresh deliveries.

### Data Storage

- [ ] Move high-volume immutable attempt logs out of the primary transactional database if needed.
- [ ] Add append-friendly delivery attempt storage.
- [ ] Add retention policy for delivery attempts.
- [ ] Add response body sampling with size limits.
- [ ] Add tenant-scoped delivery log search.

### Operations

- [ ] Add runbook for queue backlog.
- [ ] Add runbook for DLQ replay.
- [ ] Add runbook for endpoint-wide outage.
- [ ] Add runbook for tenant throttling.
- [ ] Add dashboard for fresh deliveries, retries, failures, and DLQ.
- [ ] Add dashboard for top failing endpoints and tenants.

## P2 - 100M Per Day Readiness

### Partitioned Stream

- [ ] Validate average throughput target of about 1,157 deliveries/sec.
- [ ] Validate 10x burst target of about 11,574 deliveries/sec.
- [ ] Select Kafka, Kinesis, Pub/Sub, or equivalent partitioned streaming infrastructure.
- [ ] Define partition key strategy.
- [ ] Prefer `tenant_id`, `endpoint_id`, or another stable routing key.
- [ ] Confirm partition count supports expected burst and retry load.
- [ ] Confirm hot tenants or endpoints cannot overload one partition indefinitely.

### Worker Pool Architecture

- [ ] Split worker pools by priority, tenant class, region, or retry lane where needed.
- [ ] Add dedicated retry workers for delayed or failed deliveries.
- [ ] Add dedicated DLQ replay workers.
- [ ] Add backpressure controls for downstream HTTP saturation.
- [ ] Add circuit breakers for unhealthy destination groups.
- [ ] Confirm containerized worker scaling works under sustained HTTP latency.

### Regional Resilience

- [ ] Decide whether active-active regional delivery is required.
- [ ] Define regional failover behavior.
- [ ] Define event replication behavior.
- [ ] Define endpoint secret replication behavior.
- [ ] Define replay behavior after regional outage.
- [ ] Validate regional outage recovery with a controlled test.

### Control Plane

- [ ] Add central endpoint configuration service.
- [ ] Add quota configuration per tenant and endpoint.
- [ ] Add circuit-breaker state storage.
- [ ] Add endpoint health state storage.
- [ ] Add audit trail for config changes.
- [ ] Add admin controls for endpoint pause, resume, replay, and secret rotation.

### Analytics And Reconciliation

- [ ] Move immutable attempt history to ClickHouse, OpenSearch, S3, or equivalent storage.
- [ ] Add delivery analytics by event type, tenant, endpoint, and status.
- [ ] Add reconciliation job for critical domains.
- [ ] Add reconciliation report for missed, failed, and delayed deliveries.
- [ ] Add customer-visible delivery history if required by product scope.

## Ordering Checklist

- [ ] Confirm global ordering is not required.
- [ ] Identify event types that require scoped ordering.
- [ ] Define scoped ordering key, such as `tenant_id + resource_id`.
- [ ] Constrain concurrency for scoped ordering keys only.
- [ ] Document that unrelated events can be delivered out of order.
- [ ] Add consumer guidance to fetch current source-of-truth state when ordering matters.

## HTTP Delivery Policy

- [ ] Treat `2xx` as delivered.
- [ ] Decide whether redirects are allowed.
- [ ] Treat `3xx` as failure unless redirects are explicitly allowed.
- [ ] Decide whether `400`, `401`, `403`, `404`, and `410` are permanent failures.
- [ ] Retry `408`, `429`, `5xx`, and timeouts.
- [ ] Cap response body logging.
- [ ] Never log endpoint secrets.
- [ ] Never log sensitive payload fields without redaction.

## Acceptance Gates

### 1M Per Day Gate

- [ ] Sustains at least 116 deliveries/sec in a burst test.
- [ ] Duplicate delivery processing is proven safe.
- [ ] Retry scheduling survives worker restart.
- [ ] DLQ receives exhausted failures.
- [ ] Manual replay works.
- [ ] Delivery logs are searchable.

### 10M Per Day Gate

- [ ] Sustains at least 1,157 deliveries/sec in a burst test.
- [ ] Autoscaling keeps oldest-message age within the target SLO.
- [ ] Retry traffic does not starve fresh traffic.
- [ ] Per-endpoint rate limiting is enforced.
- [ ] Top failing endpoints are visible in dashboards.
- [ ] Attempt log writes do not overload the primary database.

### 100M Per Day Gate

- [ ] Sustains at least 11,574 deliveries/sec in a burst test.
- [ ] Partitioning strategy avoids sustained hot partitions.
- [ ] Worker pools recover from large retry backlog.
- [ ] Regional outage behavior is tested if regional resilience is required.
- [ ] Replay tooling works at bulk scale.
- [ ] Reconciliation detects missed or failed critical deliveries.

## Source References

- [Webhook Scaling Architecture](WEBHOOK_SCALING_ARCHITECTURE.md)
- Stripe webhook delivery, retries, and ordering: <https://docs.stripe.com/webhooks>
- Shopify webhook best practices: <https://shopify.dev/docs/apps/build/webhooks/best-practices>
- Svix webhook architecture discussion: <https://www.svix.com/blog/webhook-architecture-design/>
- AWS SQS Standard queue behavior and throughput: <https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html>
- AWS Kinesis shard throughput: <https://aws.amazon.com/kinesis/data-streams/faqs/>
- AWS Lambda event-driven architecture: <https://docs.aws.amazon.com/lambda/latest/dg/concepts-event-driven-architectures.html>
