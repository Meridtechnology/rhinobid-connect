# RhinoBid Connect (25 ERP/CRM/GED Connectors, OpenAPI 3.1, Automation & MCP Server)

[![Integrations Hub](https://img.shields.io/badge/Integrations-bid.rhinotenders.com%2Fintegrations-2563eb)](https://bid.rhinotenders.com/integrations)
[![OpenAPI 3.1.0](https://img.shields.io/badge/OpenAPI-3.1.0-059669)](./openapi/openapi.json)
[![MCP Protocol](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--06--18-6d28d9)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Official open-source **OpenAPI 3.1.0 specification, Postman v2.1 collection, 25-connector ecosystem guide, n8n/Make/Zapier blueprints, HMAC-SHA256 webhook verifiers, and Model Context Protocol (MCP) server manifest** for **[RhinoBid](https://bid.rhinotenders.com/integrations)**, the AI bid & tender response workspace built by SARL Merid Technology for Algeria, France, and European public & private procurement teams.

> **Version française (résumé) :** Ce dépôt public regroupe la spécification **OpenAPI 3.1.0** (71 routes), la collection **Postman v2.1**, le catalogue des **25 connecteurs** RhinoBid (**Odoo, Google Drive, SharePoint, Nextcloud, INSEE/Pappers, BOAMP & TED Europe, DUME/ESPD XML, n8n/Make/Zapier, HubSpot, Zoho, Pipedrive, Teams, Slack, Yousign, DocuSign, BoondManager, Lucca, Salesforce, SAP B1, Sage X3, Pennylane, Jira, Asana, Monday, Agicap**), les workflows d'automatisation signés (**HMAC-SHA256 `X-Merid-Signature`**) et la configuration du serveur **MCP RhinoBid** (14 outils, gouvernance humaine stricte). Voir https://bid.rhinotenders.com/integrations.

- **Public Connectors & Ecosystem Hub:** https://bid.rhinotenders.com/integrations
- **RhinoBid Product Overview:** https://rhinotenders.com/bid
- **Canonical OpenAPI 3.1.0 Spec (bundled):** [`openapi/openapi.json`](./openapi/openapi.json) (`https://raw.githubusercontent.com/Meridtechnology/rhinobid-connect/main/openapi/openapi.json`)
- **Related Ecosystem Repos:** [RhinoTenders Data MCP (`rhinotenders-mcp`)](https://github.com/Meridtechnology/rhinotenders-mcp) · [RhinoTenders Sourcing Connect (`rhinotenders-sourcing-connect`)](https://github.com/Meridtechnology/rhinotenders-sourcing-connect)

---

## Repository Contents

| Directory / File | Description |
| --- | --- |
| [`openapi/openapi.json`](./openapi/openapi.json) | Live **OpenAPI 3.1.0** specification (71 routes covering bids, tasks, vault, compliance, portals, DUME XML, signatures, treasury, events, and MCP). |
| [`postman/`](./postman/rhinobid-connect.postman_collection.json) | **Postman v2.1** collection (13 preconfigured requests including BOAMP/TED search, INSEE lookup, DUME XML, treasury forecast, and MCP calls). |
| [`connectors/README.md`](./connectors/README.md) | Complete capability & authentication matrix for all **25 native integrations** across Waves 1, 2, and 3. |
| [`automation/`](./automation/) | Importable **n8n** workflows and **Make / Zapier** blueprints covering Go/No-Go approvals, awarded contract handover, and expiring vault alerts. |
| [`webhooks/`](./webhooks/) | Constant-time **HMAC-SHA256** (`X-Merid-Signature` + `X-Merid-Timestamp`) verifier implementations in Node.js and Python. |
| [`mcp/`](./mcp/) & [`server.json`](./server.json) | **RhinoBid MCP** (`com.rhinotenders/rhinobid-mcp`) Streamable HTTP manifest & client configurations for Claude Code, Cursor, VS Code Copilot, OpenAI Codex, Antigravity, and Claude Desktop. |

---

## Hosted MCP Server (`com.rhinotenders/rhinobid-mcp`)

Connect autonomous bid preparation agents over stateless **Streamable HTTP** (`2025-06-18`, `2025-03-26`, `2024-11-05`):

- **Primary Endpoint:** `POST https://mcp.rhinotenders.com/bid` (direct AWS API Gateway mirror: `https://dxzl6dbn97.execute-api.eu-west-1.amazonaws.com/v1/mcp`)
- **Headers:** `Authorization: Bearer rb_agt_<TOKEN>` and `X-Organization-Id: <ORGANIZATION_UUID>`

### Quick Setup (Claude Code)

```bash
claude mcp add --transport http rhinobid \
  https://mcp.rhinotenders.com/bid \
  --header "Authorization: Bearer ${RHINOBID_AGENT_TOKEN}" \
  --header "X-Organization-Id: ${RHINOBID_ORG_ID}"
```

See [`mcp/`](./mcp/) for ready-to-paste configs for **Cursor**, **VS Code Copilot**, **OpenAI Codex**, **Antigravity**, and **Claude Desktop**.

### Available MCP Tools (14 Tools) & Resources (2)

| Tool | Description |
| --- | --- |
| `get_agent_context` | Return active entity, agent role, granted scopes, redacted fields, and purchase ceiling. |
| `list_bids` | List authorized tender dossiers in the active entity with automatic role-based redaction. |
| `get_bid_detail` | Read full tender details, required administrative documents, and submission guard state. |
| `create_or_dedupe_bid` | Create a bid dossier with multi-source deduplication and IANA deadline timezone (never reopens a human No-Go). |
| `list_tasks` | List accessible bid preparation tasks with optimistic lock versions and active leases. |
| `claim_task` | Atomically reserve a task lease using optimistic locking (`expectedVersion`). |
| `update_task_progress` | Record heartbeat progress or complete a leased task. |
| `list_vault_documents` | List active administrative vault documents with calendar freshness status and confidentiality filters. |
| `poll_events` | Poll ordered domain events from a sequence cursor (`afterSeq`) for resilient crash recovery. |
| `list_connectors` | List buyer portal capability registry (read-only vs guided submission vs API). |
| `list_ecosystem_integrations` | List all 25 ecosystem connectors across Waves 1–3 and their connection status (zero secrets returned). |
| `search_public_portals_boamp_ted` | Search live French **BOAMP** and European **TED** public procurement notices by keyword and CPV. |
| `lookup_french_company_insee` | Query official French INSEE company registry by SIREN or company name. |
| `generate_dume_espd_xml` | Generate an official European **DUME / ESPD UBL 2.2 XML** prefilled from your entity profile. |

- **MCP Resources:** `rhinobid://openapi.json` (`application/json`), `rhinobid://docs/agent-integration` (`text/markdown`)

---

## Security & Human-in-the-Loop Governance

- **Human-Only Executive Decisions:** Agents can never approve `pursue_go_nogo`, `pricing`, `signature`, `submission_go`, or `resubmission_replace`, nor clear a `submission_uncertain` flag.
- **Strict Multi-Entity Isolation:** Tokens are bound to a single legal entity and cross-checked against `X-Organization-Id` (`HTTP 409` on mismatch).
- **Idempotent Writes:** Pass `Idempotency-Key` on critical REST mutations (replay returns the original result; payload mismatch returns `HTTP 409`).
- **Signed Outbound Webhooks:** Every automation delivery is signed with `X-Merid-Signature = HMAC-SHA256("{timestamp}.{rawBody}", secret)`.

---

## Running Local Validation

```bash
node --test tests/validate.mjs
python3 -m py_compile webhooks/verify_webhook.py
```

---

## License

MIT License. See [LICENSE](./LICENSE).
