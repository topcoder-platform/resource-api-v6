# resource-api-v6 — Authentication and authorization

## Trust decision

The route table declares anonymous access for eligible reads, role and scope checks for mutations and additional restrictions for assignment creation. Role definitions have their own write policy.

## Verification

For an authorized test identity, compare the requested operation, caller class and target resource with the policy in the linked implementation. Verify an allowed case and the corresponding denial in a controlled environment. Retain the policy revision and outcome. Omit credentials, raw claims and personal identifiers from audit evidence.

## References and evidence

- [src/routes.ts](../src/routes.ts) · [app-routes.ts](../app-routes.ts)
- [Data flow and classification](runbook-04-data-classification.md)
