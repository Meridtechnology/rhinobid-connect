# RhinoBid Outbound Webhook Signature Verification

Every outbound automation webhook dispatched by **RhinoBid** (to n8n, Make, Zapier, or custom endpoints) carries these headers:

| Header | Description |
| --- | --- |
| `X-RhinoBid-Event` | One of 7 domain events: `bid.created`, `bid.stage_changed`, `approval.requested`, `approval.decided`, `contract.awarded`, `signature.completed`, `vault.document_expiring` |
| `X-Merid-Timestamp` | UTC Unix timestamp in seconds |
| `X-Merid-Signature` | Lowercase hex `HMAC-SHA256("{timestamp}.{rawBody}", signingSecret)` (or `{timestamp}.{requestId}.{rawBody}` if `X-Merid-Request-Id` is present) |

## Verification Rules

1. Compute the HMAC over the **raw HTTP request body** combined with `X-Merid-Timestamp` (`"{timestamp}.{rawBody}"`).
2. Compare digests using a constant-time function (`crypto.timingSafeEqual` in Node.js, `hmac.compare_digest` in Python).
3. Enforce a replay window on `X-Merid-Timestamp` (recommended: `300` seconds).

## Reference Modules

- [`verify-webhook.mjs`](./verify-webhook.mjs) — Zero-dependency Node.js 20+ verifier.
- [`verify_webhook.py`](./verify_webhook.py) — Zero-dependency Python 3 verifier.
