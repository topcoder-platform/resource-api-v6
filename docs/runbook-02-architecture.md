# resource-api-v6 — Architecture diagram

Owns challenge resource assignments, resource roles and phase dependencies. Other services use assignments to resolve eligibility and notification preferences.

```mermaid
flowchart LR
    inputNode["Challenge and member clients"] -->|"HTTPS"| serviceNode["resource-api-v6 on ECS"]
    serviceNode -->|"store assignments and role dependencies"| dep0["PostgreSQL"]
    serviceNode -.->|"publish resource changes"| dep1["Bus API"]
```

CircleCI promotes an image digest to ECS. The production manifest identifies the service, task family and container-to-image mapping.

## References and evidence

- [src/services/ResourceService.ts](../src/services/ResourceService.ts) · [src/services/ResourceRolePhaseDependencyService.ts](../src/services/ResourceRolePhaseDependencyService.ts) · [prisma/schema.prisma](../prisma/schema.prisma)
- [Production target selection](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/deploy/prod.json)
- [Restricted infrastructure evidence](https://github.com/topcoder-platform/v6-services-iac/blob/dee28e8a34b08f5c049c863f49560f96f01b7ae7/services/resource-api-v6/deploy/prod-baseline.json)
