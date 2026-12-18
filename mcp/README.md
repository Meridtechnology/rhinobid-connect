# RhinoBid MCP Server — Client Configuration Examples

Connect **Claude Code**, **Cursor**, **VS Code Copilot**, **OpenAI Codex**, **Antigravity**, or **Claude Desktop** to the hosted **RhinoBid MCP** server (`Streamable HTTP`, protocol `2025-06-18`).

## Hosted Endpoint & Required Headers

- **Primary Branded Endpoint:** `POST https://mcp.rhinotenders.com/bid`
- **Direct AWS API Gateway Endpoint:** `POST https://dxzl6dbn97.execute-api.eu-west-1.amazonaws.com/v1/mcp`
- **Authorization:** `Bearer rb_agt_<YOUR_AGENT_TOKEN>` (issued per legal entity and per role in RhinoBid Governance Cockpit)
- **Entity Isolation Header:** `X-Organization-Id: <YOUR_ORGANIZATION_UUID>` (any mismatch with the token entity is rejected with `HTTP 409`)

## Included Client Config Templates

- [`claude-code.sh`](./claude-code.sh) — Claude Code CLI (`claude mcp add`)
- [`cursor-mcp.json`](./cursor-mcp.json) — Cursor (`.cursor/mcp.json`)
- [`vscode-mcp.json`](./vscode-mcp.json) — VS Code Copilot (`.vscode/mcp.json`)
- [`codex-config.toml`](./codex-config.toml) — OpenAI Codex (`~/.codex/config.toml`)
- [`antigravity-mcp.json`](./antigravity-mcp.json) — Antigravity (`mcp_config.json`)
- [`claude-desktop.json`](./claude-desktop.json) — Claude Desktop (`claude_desktop_config.json` via `mcp-remote`)

## Non-Negotiable Governance Rules

- **Human-Only Decisions:** No agent can ever approve `pursue_go_nogo`, `pricing`, `signature`, `submission_go`, or `resubmission_replace`, nor override a `submission_uncertain` guard.
- **Role-Based Redaction:** Sourcing agents never see selling prices, internal margins, bank details (RIB/IBAN), or competitor pricing.
- **Optimistic Locking & Task Leases:** `claim_task` and `update_task_progress` use explicit versions and leases so multiple agents never duplicate work.
