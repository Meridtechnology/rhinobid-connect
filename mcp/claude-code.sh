#!/usr/bin/env bash
# Register RhinoBid MCP in Claude Code
# Export RHINOBID_AGENT_TOKEN and RHINOBID_ORG_ID in your shell before running.

claude mcp add --transport http rhinobid \
  https://mcp.rhinotenders.com/bid \
  --header "Authorization: Bearer ${RHINOBID_AGENT_TOKEN}" \
  --header "X-Organization-Id: ${RHINOBID_ORG_ID}"
