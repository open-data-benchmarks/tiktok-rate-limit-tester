#!/usr/bin/env node
import { parseTiktokUrl, diagnoseTiktokError, analyzeRateLimitHeaders, compareTiktokCost } from "../src/tester.js";
import { startMcpServer } from "../src/mcp.js";
import { renderPretty } from "../src/pretty.js";

const args = process.argv.slice(2);
const cmd = args[0];
if (!cmd || cmd === "mcp" || args.includes("--mcp")) {
  startMcpServer();
} else if (cmd === "-h" || cmd === "--help" || cmd === "help") {
  console.log("tiktok-rate-limit-tester (v0.1.0)\nUsage: tiktok-rate-limit-tester [mcp|parse|diagnose|headers|cost]");
} else {
  const f = (n, d = "") => {
    const i = args.indexOf(`--${n}`);
    return i !== -1 && args[i + 1] ? args[i + 1] : d;
  };
  const pretty = args.includes("--pretty") || (Boolean(process.stdout.isTTY) && !args.includes("--json"));
  const arm = f("arm", "a");
  let out;
  if (cmd === "parse") {
    out = parseTiktokUrl(args[1] || "");
  } else if (cmd === "diagnose") {
    const sc = f("status-code", "");
    out = diagnoseTiktokError({
      status: Number(f("status", "200")),
      statusCode: sc !== "" ? Number(sc) : null,
      body: f("body", ""),
      arm,
    });
  } else if (cmd === "headers") {
    const headers = {};
    const rem = f("remaining", "");
    const ra = f("retry-after", "");
    if (rem !== "") headers["x-ratelimit-remaining"] = rem;
    if (ra !== "") headers["retry-after"] = ra;
    out = analyzeRateLimitHeaders(headers, arm);
  } else if (cmd === "cost") {
    out = compareTiktokCost({
      monthlyCalls: Number(f("calls", "100000")),
      currentUsdPer1k: Number(f("current", "2.0")),
      retryOverheadPct: Number(f("retry", "25")),
      arm,
    });
  } else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
  console.log(pretty ? renderPretty("TikTok Rate-Limit Tester", out) : JSON.stringify(out, null, 2));
}
