# WNATA Firestore Security Specification (Phase 0)

## Data Invariants
1. **Default Deny**: All unmatched paths are denied (`allow read, write: if false`).
2. **Admin-Only Governance**: Only verified admins (`request.auth.token.email_verified == true` and either bootstrapped `ihsanfadhila00@gmail.com` or existing `/admins/{uid}`) may read, list, create, update, or delete `/schools`, `/students`, and `/admins`, and read/list/update/delete `/demoRequests`.
3. **Referential Integrity**: Creating a `/students/{studentId}` record requires an existing `/schools/{schoolId}` parent document via `exists()`.
4. **PII Isolation**: `/demoRequests/{requestId}` stores PIC email and phone; public `create` is strictly constrained to `status == 'Baru'`, valid field types/sizes, and `createdAt == request.time`, while `get`/`list`/`update`/`delete` are strictly restricted to `isAdmin()`.
5. **Immutability & Server Timestamps**: `ownerId` and `createdAt` cannot be modified after creation (`incoming().createdAt == existing().createdAt`, `incoming().ownerId == existing().ownerId`), and `createdAt`/`updatedAt` must equal `request.time`.

## Dirty Dozen Adversarial Payloads
1. Unauthenticated read/list on `/schools` -> `PERMISSION_DENIED`.
2. Unauthenticated read/list on `/demoRequests` (PII scraping) -> `PERMISSION_DENIED`.
3. Authenticated non-admin user trying to write `/admins/{uid}` (self-privilege escalation) -> `PERMISSION_DENIED`.
4. Unverified email matching admin email (`email_verified: false`) -> `PERMISSION_DENIED`.
5. Shadow field injection (`isVerified: true`) on `/schools` create -> rejected by `keys().hasOnly(...)`.
6. Ghost field injection on `/students` update -> rejected by `affectedKeys().hasOnly(...)`.
7. Creating `/students` with non-existent `schoolId` -> rejected by `exists(/schools/$(incoming().schoolId))`.
8. Oversized 10KB `name` string on `/schools` -> rejected by `size() <= 120`.
9. Spoofed `createdAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
10. Overwriting `createdAt` or `ownerId` on `/schools` update -> `PERMISSION_DENIED`.
11. Public `/demoRequests` create attempting to pre-set `status: "Selesai"` -> `PERMISSION_DENIED`.
12. Path ID injection (`schoolId` > 128 chars or containing invalid symbols) -> rejected by `isValidId(schoolId)`.
