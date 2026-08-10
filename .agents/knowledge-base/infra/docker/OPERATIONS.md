# Docker Operations

Use these commands for the current WA-AAS local Docker runtime.

## Full frontend container runtime

Start the app-shell container and rebuild if needed:

```bash
bun run docker:dev
```

Stop and remove the Compose stack:

```bash
bun run docker:down
```

## Stateful services only

Start local Postgres:

```bash
bun run cold:up
```

Back up local cold-data state:

```bash
bun run cold:backup
```

Stop local Postgres:

```bash
bun run cold:down
```

Start local Redis:

```bash
bun run hot:up
```

Stop local Redis:

```bash
bun run hot:down
```

## Backend-assisted local runtime

When frontend containers need backend dependencies and service startup, use:

```bash
bun run dev:backend
```

That remains the repo entrypoint for backend dependencies plus the chat backend service. It is separate from the app-shell Docker workflow.

## Quick checks

- Frontend shell health: open `http://localhost:3000`
- Cold Postgres host: `127.0.0.1:5435` by default
- Redis host: `127.0.0.1:6379` by default
- Redpanda Kafka host: `127.0.0.1:9092` by default

## Troubleshooting

- If frontend containers cannot reach the backend, verify anything expected on `host.docker.internal:8080` is actually running.
- If dependency installs are slow or repetitive, inspect the Bun cache volume and `wa_aas_node_modules` volume instead of reinstalling blindly.
- If ports are busy, override the relevant env variable before starting the specific service.
- If stateful services behave inconsistently, stop the relevant service before deeper debugging so logs and health checks are not racing against restart loops.
