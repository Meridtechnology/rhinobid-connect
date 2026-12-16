# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in RhinoBid Connect, the RhinoBid MCP server, webhook verifiers, or automation templates, please report it responsibly by emailing **contact@rhinotenders.com** with `[Security RhinoBid]` in the subject line.

Please do not open public GitHub issues for undisclosed security vulnerabilities. We acknowledge reports within 48 business hours.

## Enterprise Governance & Multi-Entity Security

- **Zero Secrets in Repository:** Never commit `rb_agt_*` agent tokens, webhook signing secrets, or OAuth tokens. Inject credentials strictly via environment variables or a secret manager.
- **Strict Tenant Isolation (`X-Organization-Id`):** Every agent token is scoped to a single legal entity. Any mismatch between the token entity and `X-Organization-Id` is rejected with `HTTP 409`.
- **Human-Only Executive Decisions:** No AI agent or MCP tool can ever approve `pursue_go_nogo`, `pricing`, `signature`, `submission_go`, or `resubmission_replace`, nor override a `submission_uncertain` guard.
- **Role-Based Redaction:** Sourcing agents never receive selling prices, internal margins, bank details (RIB/IBAN), or competitor pricing.
- **Signed Automation Webhooks:** Outbound automation events are signed with `HMAC-SHA256("{timestamp}.{rawBody}", signingSecret)` in `X-Merid-Signature` alongside `X-Merid-Timestamp` for replay protection.
