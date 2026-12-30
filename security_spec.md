# Security Specification — Robo Kids Academy

## 1. Data Invariants
1. Public catalog collections (`courses`, `teachers`, `founders`, `events`, `gallery`, `olympiadConfig`, `contactConfig`) are readable by everyone so visitors can browse without signing in, and writable ONLY by verified administrators (`isAdmin()`).
2. `enquiries` contain personally identifiable contact details (`name`, `contact`, `message`). Any visitor may submit (`create`) a validated enquiry with `status == "new"` and `createdAt == request.time`. Only `isAdmin()` may `get`, `list`, `update`, or `delete` enquiries.
3. Every document ID validated with `isValidId(id)` matching `^[a-zA-Z0-9_-]+$` and `<= 128` chars.
4. No document may carry undeclared shadow fields (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update).
5. All string fields carry explicit `.size()` bounds; all URL fields accept only safe relative asset paths or `http(s)://` URLs (never `javascript:`).
6. Admin privilege checks require `request.auth.token.email_verified == true` and a lowercase match against the strict admin allowlist (`isaba200000@gmail.com`, `robokidsacademy317@gmail.com`). The `/admins/{uid}` collection is fully locked down (`allow read, write: if false;`).

## 2. "Dirty Dozen" Adversarial Payloads
1. Unauthenticated `update` on `/courses/robotics` → PERMISSION_DENIED.
2. Signed-in non-admin `create` on `/teachers/new` → PERMISSION_DENIED.
3. Spoofed admin email with `email_verified: false` writing `/olympiadConfig/main` → PERMISSION_DENIED.
4. Anonymous `get` on `/enquiries/enq1` (PII read attempt) → PERMISSION_DENIED.
5. Signed-in non-admin `list` on `/enquiries` (PII scrape attempt) → PERMISSION_DENIED.
6. Enquiry `create` with shadow field `isAdmin: true` → PERMISSION_DENIED.
7. Enquiry `create` with `status: "resolved"` instead of `"new"` → PERMISSION_DENIED.
8. Enquiry `create` with forged client timestamp `createdAt: "2020-01-01"` instead of `request.time` → PERMISSION_DENIED.
9. Enquiry `create` with 50,000-byte `message` → PERMISSION_DENIED.
10. Course `create` with `feeBasis: "invalid-basis"` → PERMISSION_DENIED.
11. Gallery `create` with `imageUrl: "javascript:alert(1)"` → PERMISSION_DENIED.
12. Path ID poisoning on `/events/invalid$id!with*badchars` → PERMISSION_DENIED.
