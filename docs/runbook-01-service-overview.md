# resource-api-v6 — Service overview

Owns challenge resource assignments, resource roles and phase dependencies. Other services use assignments to resolve eligibility and notification preferences.

CircleCI promotes an image digest to ECS. The production manifest identifies the service, task family and container-to-image mapping.

Reviewed against [`develop@3012d0cc`](https://github.com/topcoder-platform/resource-api-v6/tree/3012d0cc2853ec89c5277443f4813cbcc8ed2224) and [`master@e86e1b9b`](https://github.com/topcoder-platform/resource-api-v6/tree/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6) on 10 December 2026. The release job identifies the artifact deployed for a particular run.

## Runbook

- [Architecture diagram](runbook-02-architecture.md)
- [Service flow](runbook-03-service-flow.md)
- [Data flow and classification](runbook-04-data-classification.md)
- [API and Swagger reference](runbook-05-api-reference.md)
- [Authentication and authorization](runbook-06-authentication-authorization.md)
- [Secrets and certificate management](runbook-07-secrets-certificates.md)
- [Logging and monitoring](runbook-08-logging-monitoring.md)
- [L1 troubleshooting guide](runbook-09-l1-troubleshooting.md)
- [Deployment and rollback](runbook-10-deployment-rollback.md)
- [Backup, recovery and disaster recovery](runbook-11-backup-recovery-dr.md)
- [Vulnerability and patch management](runbook-12-vulnerability-patch-management.md)
- [Known risks and security exceptions](runbook-13-risks-exceptions.md)

## References and evidence

- [README.md](../README.md) · [.nvmrc](../.nvmrc)
- [Production workflow](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/.circleci/config.yml) · [Production target selection](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/deploy/prod.json) · [Production deployment job](https://app.circleci.com/workflow/bf2b78be-027c-4915-be11-899349902a4b/job/b2d09d26-de64-48ce-bd3e-0356570a984a) · [Merged production PR](https://github.com/topcoder-platform/resource-api-v6/pull/61)
