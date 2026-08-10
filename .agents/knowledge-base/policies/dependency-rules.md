# Dependency Rules

- Apps may import packages and domain contracts.
- Apps may not import services directly.
- Sub-apps may not import other sub-apps.
- Services may import domain contracts and platform libraries.
- Domains must stay pure and cannot import apps, services, or infra.
- Platform may not depend on product apps.
