import json, sys
from .tester import parse_tiktok_url, diagnose_tiktok_error, analyze_rate_limit_headers, compare_tiktok_cost
TOOLS = [
    {"name": "parse_tiktok_url", "description": "Parse TikTok URLs and decode 19-digit Snowflake creation timestamps.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"url": {"type": "string"}}, "required": ["url"]}},
    {"name": "diagnose_tiktok_error", "description": "Diagnose TikTok HTTP 429/403, X-Bogus/msToken blocks, and statusCode 2483/10202.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"status": {"type": "integer"}, "status_code": {"type": "integer"}, "body": {"type": "string"}, "arm": {"type": "string"}}}},
    {"name": "analyze_rate_limit_headers", "description": "Inspect TikTok x-ratelimit-remaining and Retry-After headers.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"headers": {"type": "object"}, "arm": {"type": "string"}}}},
    {"name": "compare_tiktok_cost", "description": "Compare monthly USD TikTok scraping costs vs $0.56/1K API pricing.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"monthly_calls": {"type": "integer"}, "current_usd_per_1k": {"type": "number"}, "retry_overhead_pct": {"type": "number"}, "arm": {"type": "string"}}}},
]
def handle_rpc(msg: dict):
    mid, method, params = msg.get("id"), msg.get("method"), msg.get("params") or {}
    if method == "initialize": return {"jsonrpc": "2.0", "id": mid, "result": {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": "tiktok-rate-limit-tester", "version": "0.1.0"}}}
    if method == "notifications/initialized": return None
    if method == "tools/list": return {"jsonrpc": "2.0", "id": mid, "result": {"tools": TOOLS}}
    if method == "tools/call":
        name, a = params.get("name"), params.get("arguments") or {}
        if name == "parse_tiktok_url": data = parse_tiktok_url(a.get("url", ""))
        elif name == "diagnose_tiktok_error": data = diagnose_tiktok_error(a.get("status", 200), a.get("status_code"), a.get("body", ""), a.get("arm", "a"))
        elif name == "analyze_rate_limit_headers": data = analyze_rate_limit_headers(a.get("headers"), a.get("arm", "a"))
        elif name == "compare_tiktok_cost": data = compare_tiktok_cost(a.get("monthly_calls", 100000), a.get("current_usd_per_1k", 2.0), a.get("retry_overhead_pct", 25.0), a.get("arm", "a"))
        else: return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Unknown tool: {name}"}}
        return {"jsonrpc": "2.0", "id": mid, "result": {"content": [{"type": "text", "text": json.dumps(data, indent=2)}]}}
    return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Method not found: {method}"}}
def start_mcp_server():
    for line in sys.stdin:
        s = line.strip()
        if not s: continue
        try:
            r = handle_rpc(json.loads(s))
            if r is not None: sys.stdout.write(json.dumps(r) + "\n"); sys.stdout.flush()
        except Exception as e:
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(e)}}) + "\n"); sys.stdout.flush()
