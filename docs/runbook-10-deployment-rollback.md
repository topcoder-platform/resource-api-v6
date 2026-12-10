# resource-api-v6 — Deployment and rollback

## Production promotion

1. Review the code and configuration promoted to master. Record the currently healthy task revision and image digest before promotion. Release approval in CircleCI occurs at approve-prod before deploy-prod.
2. The production workflow builds the candidate and the deployment identity uses repository-bound OIDC. The deployer evaluates the candidate image and promotes the approved digest to ECS. The development workflow also defines approve-qa and the downstream QA job.
3. Follow service events to steady state. Compare the running image digest with the approved candidate, verify the task probe and exercise a representative read or worker outcome.

## Rollback decision and verification

If the rollout fails, inspect ECS deployment events and circuit-breaker status. Confirm which revision is actually serving. If operator action is required, the release owner can restore the last healthy compatible task revision through the approved ECS release process. Recheck task health, digest and the affected business operation.

A task rollback changes executable code. Evaluate schema compatibility, secret versions and external side effects before rolling back a release that has already processed writes or events.

## References and evidence

- [Production workflow](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/.circleci/config.yml) · [Production target selection](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/deploy/prod.json) · [Production deployment job](https://app.circleci.com/workflow/bf2b78be-027c-4915-be11-899349902a4b/job/b2d09d26-de64-48ce-bd3e-0356570a984a) · [Merged production PR](https://github.com/topcoder-platform/resource-api-v6/pull/61)
- [deploy/release.py](../deploy/release.py) · [deploy/MIGRATION.md](../deploy/MIGRATION.md)
- [Production task probe](https://github.com/topcoder-platform/resource-api-v6/blob/e86e1b9bb44d8a98c8a01eb10930efd3fdbd64b6/deploy/prod-healthcheck.json)
