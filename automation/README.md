# n8n, Make & Zapier Automation Blueprints

Connect **RhinoBid** to 1,000+ CRM, ERP, GED, messaging, and accounting tools using signed outbound webhooks (`X-Merid-Signature` + `X-Merid-Timestamp` + `X-RhinoBid-Event`).

## Supported Outbound Events (7)

- `bid.created` — New tender dossier created or imported (BOAMP, TED, RhinoTenders, manual).
- `bid.stage_changed` — Bid moved across qualification, preparation, review, submission, or award stages.
- `approval.requested` — Executive decision requested (`pursue_go_nogo`, `pricing`, `signature`, `submission_go`).
- `approval.decided` — Human executive recorded an approval or rejection.
- `contract.awarded` — Contract won; ready to provision delivery project, Drive archive, and billing milestones.
- `signature.completed` — Electronic signature envelope completed (Yousign eIDAS / DocuSign).
- `vault.document_expiring` — Administrative compliance document nearing expiration (tax/social/KBIS/CNAS/CASNOS).

## Included n8n Workflows (`Workflows > Import from File`)

1. [`n8n/01-go-nogo-crm-slack.json`](./n8n/01-go-nogo-crm-slack.json) — Route `approval.requested` / `approval.decided` events to Slack / Teams and CRM updates.
2. [`n8n/02-contract-awarded-drive-billing.json`](./n8n/02-contract-awarded-drive-billing.json) — Trigger project folder creation & billing milestone draft on `contract.awarded`.
3. [`n8n/03-vault-expiring-alerts.json`](./n8n/03-vault-expiring-alerts.json) — Escalate `vault.document_expiring` compliance reminders to operations.

## Make & Zapier Quick Setup

1. Create a **Custom Webhook** trigger in Make or **Webhooks by Zapier (Catch Hook)**.
2. Paste the HTTPS webhook URL in **RhinoBid > Connectors > n8n, Make & Zapier** (`https://bid.rhinotenders.com/integrations`).
3. Click **Test** to send a signed sample payload and auto-map fields.
4. Always verify `X-Merid-Signature` before acting on sensitive workflows (see [`../webhooks/`](../webhooks/)).
