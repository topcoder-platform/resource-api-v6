# resource-api-v6 — Service flow

## Processing sequence

1. Resolve the challenge, member and requested resource role. Apply the route's access rules before creating or deleting an assignment.
2. Publish the resource change to downstream consumers. For a visibility incident, compare the stored assignment and effective role with the consumer's view.

## Failure at the boundary

A role definition existing in the catalog does not grant that role on a challenge. Compare the assignment row, role ID and phase dependency before changing permissions.

Trace resource ID, challenge ID, role and publication time across the mutation and the consuming service. Limit evidence to pseudonymous references.

## References and evidence

- [src/services/ResourceService.ts](../src/services/ResourceService.ts) · [src/services/ResourceRolePhaseDependencyService.ts](../src/services/ResourceRolePhaseDependencyService.ts) · [prisma/schema.prisma](../prisma/schema.prisma)
- [L1 troubleshooting guide](runbook-09-l1-troubleshooting.md)
