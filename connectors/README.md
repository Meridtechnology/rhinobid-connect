# RhinoBid Ecosystem Integrations Catalog (25 Connectors)

Full reference matrix of all **25 native integrations** supported by **RhinoBid** (`https://bid.rhinotenders.com/integrations`) across Waves 1, 2, and 3, covering Algeria (`DZ`), France / EU (`FR_EU`), and International (`INTL`) tender teams.

Query live status programmatically via `GET /v1/integrations/catalog` or MCP tool `list_ecosystem_integrations`.

---

## Wave 1 — Universal Quick Wins (8 Connectors)

| Provider ID | Name | Category | Markets | Auth Mode | Capabilities |
| --- | --- | --- | --- | --- | --- |
| `odoo` | **Odoo (CRM, Catalog, Projects & Invoices)** | ERP & CRM | DZ, FR_EU, INTL | JSON-RPC 2.0 (`apiKey`) | `crm_push_bid`, `catalog_pull_prices`, `contract_handover_project`, `contract_push_invoices` |
| `google_drive` | **Google Drive** | Cloud Storage & GED | DZ, FR_EU, INTL | OAuth2 Token | `vault_pull_index`, `bid_archive_export` |
| `microsoft_sharepoint` | **Microsoft OneDrive / SharePoint** | Cloud Storage & GED | DZ, FR_EU, INTL | OAuth2 Token (Graph) | `vault_pull_index` |
| `nextcloud` | **Nextcloud (Sovereign GED)** | Cloud Storage & GED | DZ, FR_EU | Basic / App Password | `vault_pull_index` |
| `pappers_insee` | **Official France Registry (INSEE / Pappers)** | Official Data | FR_EU | Zero-Config Public (+ optional Pappers key) | `fr_company_lookup`, `fr_profile_autofill` |
| `boamp_ted` | **BOAMP & TED Europe Portals** | Public Tender Portals | FR_EU, INTL | Zero-Config Public | `portal_search_boamp`, `portal_search_ted`, `portal_import_bid` |
| `dume_espd` | **DUME / ESPD European XML Generator** | Official Data | FR_EU | Zero-Config Public (UBL 2.2) | `dume_generate_xml` |
| `n8n_make_zapier` | **n8n, Make & Zapier Automation** | No-Code Automation | DZ, FR_EU, INTL | Signed HTTPS Webhook | `automation_templates`, `automation_webhook_push`, `automation_test_ping` |

---

## Wave 2 — Mid-Market, ESN & Executive Approvals (9 Connectors)

| Provider ID | Name | Category | Markets | Auth Mode | Capabilities |
| --- | --- | --- | --- | --- | --- |
| `hubspot` | **HubSpot CRM** | Commercial CRM | DZ, FR_EU, INTL | Private App Token | `crm_push_bid` |
| `zoho_crm` | **Zoho CRM** | Commercial CRM | DZ, FR_EU, INTL | OAuth2 Token | `crm_push_bid` |
| `pipedrive` | **Pipedrive** | Commercial CRM | DZ, FR_EU, INTL | API Token | `crm_push_bid` |
| `microsoft_teams` | **Microsoft Teams (1-Click Approvals)** | Collaboration | DZ, FR_EU, INTL | Signed Webhook | `collab_push_approval_card`, `collab_decision_callback` |
| `slack` | **Slack (Alerts & 1-Click Approvals)** | Collaboration | DZ, FR_EU, INTL | Signed Webhook | `collab_push_approval_card`, `collab_decision_callback` |
| `yousign` | **Yousign (eIDAS Electronic Signature)** | eSignature | FR_EU, INTL | API Key v3 | `esign_create_envelope`, `esign_send_envelope`, `esign_webhook_status` |
| `docusign` | **DocuSign** | eSignature | DZ, FR_EU, INTL | OAuth2 Token | `esign_create_envelope`, `esign_send_envelope`, `esign_webhook_status` |
| `boondmanager` | **BoondManager (ESN & Staffing)** | HRIS / ATS | FR_EU | JWT Token | `sirh_pull_resources`, `sirh_pull_candidates` |
| `lucca` | **Lucca (HRIS & Headcount)** | HRIS / ATS | FR_EU | API Key | `sirh_pull_resources` |

---

## Wave 3 — Enterprise ERP, Delivery & Treasury (8 Connectors)

| Provider ID | Name | Category | Markets | Auth Mode | Capabilities |
| --- | --- | --- | --- | --- | --- |
| `salesforce` | **Salesforce CRM** | Enterprise CRM | DZ, FR_EU, INTL | OAuth2 Token | `crm_push_bid` |
| `sap_b1` | **SAP Business One (Service Layer)** | ERP & Billing | DZ, FR_EU, INTL | Service Layer Auth | `contract_push_invoices` |
| `sage_x3` | **Sage X3 / Sage 100** | ERP & Billing | DZ, FR_EU | API Key | `contract_push_invoices` |
| `pennylane` | **Pennylane (FR Billing & Accounting)** | ERP & Billing | FR_EU | API Key | `contract_push_invoices` |
| `jira` | **Jira Cloud** | Project Delivery | DZ, FR_EU, INTL | Basic / API Token | `delivery_push_tasks`, `delivery_handover_contract` |
| `asana` | **Asana** | Project Delivery | DZ, FR_EU, INTL | Personal Access Token | `delivery_push_tasks`, `delivery_handover_contract` |
| `monday` | **Monday.com** | Project Delivery | DZ, FR_EU, INTL | API Token | `delivery_push_tasks`, `delivery_handover_contract` |
| `agicap` | **Agicap & Bank Guarantees Treasury** | Treasury & Guarantees | DZ, FR_EU, INTL | API Key (optional for local 12-mo forecast) | `treasury_forecast_compute`, `treasury_push_cashflow` |

---

## Security & Secret Handling

- All connector credentials are encrypted at rest inside RhinoBid and **never** returned via REST or MCP responses (`list_ecosystem_integrations` returns connection status only).
- All outbound calls enforce strict HTTPS and SSRF IP-range filtering.
