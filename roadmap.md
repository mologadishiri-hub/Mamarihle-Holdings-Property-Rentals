# Rate-limit bypass fix

- [x] Inspect address selection and hosting evidence without database writes.
- [x] Review failure handling and simultaneous-request race.
- [x] Explain proposed changes, costs, and preservation of existing protections.
- [ ] Establish verified hosting-controlled visitor address — blocked: no documented hosting trust contract or verified runtime source.
- [x] Stop trusting forwarded headers and fail closed on limiter errors (code only, unpublished).
- [x] Atomic database admission (applied, unpublished).
- [ ] Run focused isolated regression/concurrency tests — blocked: implementation prerequisites.
- [ ] Verify published fix — blocked: separate publication and live-test approval; no deployment requested.
