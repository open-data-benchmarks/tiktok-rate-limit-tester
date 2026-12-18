import readline from "node:readline";
import { parseTiktokUrl, diagnoseTiktokError, analyzeRateLimitHeaders, compareTiktokCost } from "./tester.js";
const TOOLS = [
  { name: "parse_tiktok_url", description: "Parse TikTok video/profile/shortlink URLs and decode 19-digit Snowflake UTC creation timestamps offline.", annotations: { title: "Parse Tiktok URL", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { url: { type: "string", description: "Target URL to parse, inspect, or diagnose." } }, required: ["url"] } },
  { name: "diagnose_tiktok_error", description: "Diagnose TikTok HTTP 429/403, X-Bogus/msToken signature failures, CAPTCHA (2483), and statusCode 10202/10216/10221.", annotations: { title: "Diagnose Tiktok Error", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { status: { type: "integer", description: "Observed HTTP status code (e.g., 200, 401, 402, 403, 429, 503)." }, status_code: { type: "integer", description: "Observed HTTP or API status code integer." }, body: { type: "string", description: "Raw HTTP response body or error JSON/HTML snippet." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } } },
  { name: "analyze_rate_limit_headers", description: "Inspect TikTok x-ratelimit-remaining and Retry-After headers for throttling.", annotations: { title: "Analyze Rate Limit Headers", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { headers: { type: "object", description: "Key-value map of HTTP response headers." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } } },
  { name: "compare_tiktok_cost", description: "Compare monthly USD TikTok scraping costs vs $0.56/1K managed API pricing.", annotations: { title: "Compare Tiktok Cost", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { monthly_calls: { type: "integer", description: "Estimated number of API requests per month." }, current_usd_per_1k: { type: "number", description: "Current provider pricing in USD per 1,000 calls." }, retry_overhead_pct: { type: "number", description: "Estimated retry overhead percentage caused by blocked/failed calls." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } } },
];
export async function handleRpc(msg) {
  const { id, method, params = {} } = msg || {};
  if (method === "initialize") return { jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "tiktok-rate-limit-tester", version: "0.1.1" } } };
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  if (method === "tools/call") {
    const { name, arguments: a = {} } = params;
    let data;
    if (name === "parse_tiktok_url") data = parseTiktokUrl(a.url);
    else if (name === "diagnose_tiktok_error") data = diagnoseTiktokError({ status: a.status, statusCode: a.status_code, body: a.body, arm: a.arm });
    else if (name === "analyze_rate_limit_headers") data = analyzeRateLimitHeaders(a.headers, a.arm);
    else if (name === "compare_tiktok_cost") data = compareTiktokCost({ monthlyCalls: a.monthly_calls, currentUsdPer1k: a.current_usd_per_1k, retryOverheadPct: a.retry_overhead_pct, arm: a.arm });
    else return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
    return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } };
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}
export function startMcpServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => { const t = line.trim(); if (!t) return; try { const r = await handleRpc(JSON.parse(t)); if (r) process.stdout.write(JSON.stringify(r) + "\n"); } catch (e) { process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: e.message } }) + "\n"); } });
}
