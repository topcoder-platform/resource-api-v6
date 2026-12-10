# resource-api-v6 — Data flow and classification

## Personally identifiable information (PII)

**Assignments.** A resource row links a member ID or handle to a challenge, resource role and notification preference. An assignment can disclose private participation or reviewer identity before any result is published. [schema.prisma](../prisma/schema.prisma) · [ResourceService.ts](../src/services/ResourceService.ts)

**Email enrichment.** The service looks up member email for registration notifications. A challenge-scoped resource response can also include `memberEmail` for eligible callers. Apply the same field restriction to exports, event samples and diagnostic responses. [ResourceService.ts](../src/services/ResourceService.ts)

## Data in motion

Resolve the challenge, member and requested resource role. Apply the route's access rules before creating or deleting an assignment. Publish the resource change to downstream consumers. For a visibility incident, compare the stored assignment and effective role with the consumer's view.

| Boundary | Data or operation | Handling |
| --- | --- | --- |
| Business data | Challenge-member links, reviewer or copilot assignments and notification preferences | Restricted entitlement and participation data. |
| Resource PostgreSQL | Member-to-challenge assignments, roles and phase dependencies | Restrict entitlement-changing operations and preserve their relationships during restore. |
| Resource consumers | Assignment changes and authorized visibility projections | Member association and challenge visibility determine appropriate downstream disclosure. |
| Diagnostic record | Time, operation, status and redacted correlation reference | Internal operational data. Restrict access to any identifier that can be joined back to a person. |
| Authentication boundary | Credentials, tokens and signed capabilities used by this workload | Restricted. Keep values out of URLs shared for support, exports and scan evidence. |

## Persistence and disclosure

The route table declares anonymous access for eligible reads, role and scope checks for mutations and additional restrictions for assignment creation. Role definitions have their own write policy.

Use the classifications above as engineering handling guidance. The data owner supplies the applicable retention period and deletion schedule for each production store and export.

## References and evidence

- [prisma/schema.prisma](../prisma/schema.prisma) · [src/services/ResourceService.ts](../src/services/ResourceService.ts) · [src/services/ResourceRolePhaseDependencyService.ts](../src/services/ResourceRolePhaseDependencyService.ts)
- [Architecture diagram](runbook-02-architecture.md)
- [Backup, recovery and disaster recovery](runbook-11-backup-recovery-dr.md)
