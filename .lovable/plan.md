# Focused rate-limit bypass fix

## Investigation findings

| Finding | Evidence | Status |
|---|---|---|
| Forged address bypass | The submission function enables `getRequestIP({ xForwardedFor: true })`. The installed request library uses the first caller-supplied `X-Forwarded-For` value before checking request context. | Confirmed cause of the previously verified HIGH finding. |
| Trusted visitor address | Published response headers confirm Cloudflare at the public edge. Neither the project configuration nor Lovable documentation establishes which address reaches the application unchanged and protected from forgery. The library has `request.context.clientAddress` / `request.ip` fallbacks, but their provenance on published hosting is not established. | Blocker: do not substitute an unverified header or assume the fallback is the visitor. |
| Lookup failure | A failed attempt lookup is logged, then treated as an empty attempt list. | Confirmed fail-open code path. |
| Insert failure | The attempt insert result is ignored; a booking can proceed without a recorded attempt. | Confirmed fail-open code path. |
| Simultaneous requests | Counting and inserting are separate calls without a shared lock or transaction. Multiple requests can read the same count and all be admitted. | Confirmed race in code; no live burst test performed. |
| Existing protection | Both relevant tables still have RLS and FORCE RLS enabled. The unique submission-token index remains present. | Verified with read-only database inspection. |

Simply changing to `CF-Connecting-IP` is not yet a verified fix: Cloudflare documents different address handling for internal request hops. Hosting must establish the protected source and its trust boundary first. [Cloudflare header documentation](https://developers.cloudflare.com/fundamentals/reference/http-headers/)

## Proposed changes

1. **Use only a verified hosting-controlled visitor address.** Remove trust in `X-Forwarded-For` and other caller-controlled address headers. Validate and consistently normalize the verified address before hashing it. Reject submission with a generic temporary-unavailability response if the trusted address is missing or invalid; never fall back to a shared `unknown` identity.
2. **Make admission atomic in the existing database.** Introduce a narrowly scoped server-only database function that locks by hashed address, counts attempts and records an allowed attempt in one transaction. Keep the existing rolling limits: **3 attempts per 10 minutes and 10 per 24 hours**. Calculate time in the database after acquiring the lock. All requests for an address must use this single admission path.
3. **Fail closed.** If the admission operation fails, times out, or returns an unexpected result, do not save an enquiry. Show a generic retry/WhatsApp message; keep diagnostic details server-side without personal data or raw addresses. Check duplicate-lookup failures rather than continuing as if no match existed.
4. **Preserve existing protections.** Keep validation, privacy consent, hidden field, minimum 3 seconds, unique one-time token, recent-duplicate prevention, and identical privacy-safe success responses. Keep privileged access inside the server function. Do not grant visitors access to records or to the new admission function. Do not alter existing RLS policies, design, listings, or prices.
5. **Do not delete attempt records during a submission.** Retain the bounded time-window query; any future retention/cleanup work requires separate approval. This avoids the current submission-time cleanup deleting database records.

## Genuine visitors and availability

The form and normal success response will stay unchanged. A valid visitor below both limits should still be able to submit. During an address-verification or limiter outage, submission will be refused temporarily rather than silently bypassing protection. Successful end-to-end submission cannot be certified until the trusted address is established and the approved fix is tested.

## Services and costs

The proposed transactional limiter uses the existing Lovable Cloud database; **no new external service, subscription, or API key is proposed**. Existing database usage and normal hosting charges still apply. A verified address source may require a hosting-side capability; its availability and any cost cannot be confirmed yet. Do not purchase or connect a fallback service without separate approval.

## Approval and implementation boundaries

- First establish a reliable hosting trust contract; the visible Cloudflare header alone is insufficient proof.
- Prepare application changes and tests only after this proposal is reviewed and the address blocker is resolved.
- The atomic limiter requires a database-function/schema change, not customer-record edits. Obtain explicit approval before applying that database change.
- No inserts, updates, deletes, cleanup, live submission tests, or publication under the current investigation.
- Keep genuine enquiries and existing QA records untouched.

## Focused verification

Use mocked failures and an isolated local database, not the shared live database, for admission/concurrency tests. Test forged forwarded headers not changing identity; missing trusted metadata blocking safely; third allowed/fourth blocked within 10 minutes; tenth allowed/eleventh blocked within 24 hours; exact window boundaries; simultaneous distinct requests admitting no more than the remaining allowance; lookup/insert failures producing no enquiry write; and existing bot/token/privacy guards remaining intact.

A later approved published-site check must confirm the actual hosting-controlled address and real end-to-end behaviour. Any live QA enquiry or attempt record requires approval and clear labelling. Local tests alone cannot establish the published proxy trust boundary.

## Current result

Investigation completed; **the HIGH bypass is not fixed yet**. No application/security controls, database records, or published deployment were changed. Implementation is blocked on the verified hosting address source and approval for the database-function change. This is a focused investigation, not a repeat security audit.
