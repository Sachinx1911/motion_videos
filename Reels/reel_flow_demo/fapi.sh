#!/bin/bash
# usage: ./fapi.sh <method> '<json>'   -> calls the local flow-mcp panel API (same functions as the MCP tools)
B="$2"; [ -z "$B" ] && B='{}'
curl -s -m 170 -X POST -H "x-flow-token: $(cat ~/.flow-mcp/token)" -H "content-type: application/json" -d "$B" "http://127.0.0.1:8787/api/$1"
