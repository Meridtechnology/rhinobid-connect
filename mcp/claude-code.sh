#!/usr/bin/env bash
# Register RhinoBid MCP in Claude Code
# Export RHINOBID_AGENT_TOKEN and RHINOBID_ORG_ID in your shell before running.

claude mcp add --transport http rhinobid \
  https://dxzl6dbn97.execute-api.eu-west-1.amazonaws.com/v1/mcp \
  --header "Authorization: Bearer ${RHINOBID_AGENT_TOKEN}" \
  --header "X-Organization-Id: ${RHINOBID_ORG_ID}"
