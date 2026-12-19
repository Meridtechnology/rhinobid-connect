# ChatGPT Custom GPT & OpenAI Actions Kit (RhinoBid Workspace)

Connect **ChatGPT** (Custom GPTs / OpenAI Actions) directly to your **RhinoBid** multi-entity tender preparation workspace in under 2 minutes.

> **Alternative (Remote MCP)**: Connect directly via **Streamable HTTP MCP** at `https://mcp.rhinotenders.com/bid` (or try the free 24h Sandbox at `https://mcp.rhinotenders.com/bid/sandbox`).

## Included Files

| File | Purpose |
| --- | --- |
| [`openapi-actions.json`](./openapi-actions.json) | Curated **OpenAPI 3.1.0** Actions schema (**19 high-impact operations**, trimmed from 80 to stay cleanly under OpenAI's 30-operation ceiling and excluding all human-only executive approval routes). |
| [`instructions.md`](./instructions.md) | Ready-to-paste Custom GPT system prompt enforcing RhinoBid human-only executive governance and task lease concurrency. |

## Setup in ChatGPT (2 Minutes)

1. Open [ChatGPT Explore GPTs -> Create](https://chatgpt.com/gpts/editor).
2. Name your GPT **RhinoBid AI Tender Copilot** and paste the contents of [`instructions.md`](./instructions.md) into **Instructions**.
3. Add **Conversation starters**:
   - *"Which active bids have deadlines in the next 14 days and missing vault documents?"*
   - *"Search BOAMP and TED for cybersecurity cloud tenders and check our submission readiness."*
   - *"Generate a pre-filled DUME/ESPD XML for our upcoming French public tender."*
   - *"Forecast our 12-month bank guarantees ceiling and upcoming releases."*
4. Click **Create new action** -> **Import from URL**:
   ```text
   https://raw.githubusercontent.com/Meridtechnology/rhinobid-connect/main/chatgpt-gpt/openapi-actions.json
   ```
5. Under **Authentication**, choose **API Key** -> **Bearer** and paste a scoped revocable agent token (`rb_agt_...`) generated from **RhinoBid > Integrations > Agents** (`https://bid.rhinotenders.com/integrations`).
6. Set **Privacy Policy URL** to `https://rhinotenders.com/en/privacy-policy` and save.
