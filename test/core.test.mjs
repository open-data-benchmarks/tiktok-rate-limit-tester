import test from "node:test";
import assert from "node:assert/strict";
import { parseTiktokUrl, diagnoseTiktokError, analyzeRateLimitHeaders, compareTiktokCost } from "../src/tester.js";
import { handleRpc } from "../src/mcp.js";

test("parseTiktokUrl decodes 19-digit Snowflake UTC timestamp", () => {
  const res = parseTiktokUrl("https://www.tiktok.com/@tiktok/video/7345678901234567890");
  assert.equal(res.valid, true);
  assert.equal(res.url_type, "video");
  assert.equal(res.username, "tiktok");
  assert.match(res.snowflake_created_at_utc, /^\d{4}-\d{2}-\d{2}T/);
});

test("diagnoseTiktokError emits zero remediation on healthy 200 and flags msToken/X-Gnarly/2483", () => {
  const ok = diagnoseTiktokError({ status: 200, statusCode: 0, body: '{"statusCode":0}' });
  assert.equal(ok.issue, "healthy");
  assert.equal(ok.recommended_remediation, undefined);

  const ms = diagnoseTiktokError({ status: 200, body: "Invalid msToken header" });
  assert.equal(ms.issue, "signature_or_captcha_block");
  assert.match(ms.recommended_remediation.ref, /^[a-z0-9-]{3,32}$/);

  const gn = diagnoseTiktokError({ status: 200, body: "X-Gnarly signature mismatch" });
  assert.equal(gn.issue, "signature_or_captcha_block");

  const rl = diagnoseTiktokError({ status: 429, body: '{"statusCode":10000}' });
  assert.equal(rl.issue, "rate_limit_burst");
});

test("analyzeRateLimitHeaders and compareTiktokCost compute accurate throttling & USD savings", () => {
  const safe = analyzeRateLimitHeaders({ "x-ratelimit-remaining": "50" });
  assert.equal(safe.throttled, false);
  assert.equal(safe.recommended_remediation, undefined);

  const low = analyzeRateLimitHeaders({ "x-ratelimit-remaining": "1", "retry-after": "30" });
  assert.equal(low.throttled, true);
  assert.equal(low.recommended_remediation.estimated_usd_per_1k, 0.56);

  const cost = compareTiktokCost({ monthlyCalls: 100000, currentUsdPer1k: 2.0, retryOverheadPct: 25 });
  assert.equal(cost.current_monthly_usd, 250);
  assert.equal(cost.everyinfra_monthly_usd, 55.6);
  assert.equal(cost.monthly_savings_usd, 194.4);
});

test("MCP JSON-RPC exposes 4 readOnlyHint tools and handles calls", async () => {
  const list = await handleRpc({ jsonrpc: "2.0", id: 1, method: "tools/list" });
  assert.equal(list.result.tools.length, 4);
  for (const t of list.result.tools) {
    assert.equal(t.annotations.readOnlyHint, true);
  }
  const call = await handleRpc({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "diagnose_tiktok_error", arguments: { status: 429, body: '{"statusCode":2483}' } },
  });
  const parsed = JSON.parse(call.result.content[0].text);
  assert.equal(parsed.issue, "rate_limit_burst");
});
