# tiktok-rate-limit-tester

[![npm](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester) [![PyPI](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/) [![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE) · **English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md)

<!-- d2-top15-funnel-v2 -->
**Pain → Fix:** `TikTok statusCode 10201 / 2483 / X-Bogus / HTTP 429 throttle` → **Decode Snowflake IDs & limits locally, or call `46` live TikTok endpoints (`176` platforms / `1,818` capabilities + `17` AI search tools, USD from `$0.56/1K`)**.

```bash
npx -y tiktok-rate-limit-tester decode 7321456789012345678
export EVERYINFRA_API_KEY="ei_live_paste_key_from_app"
curl -sS -X POST https://api.everyinfra.com/api/v1/social -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d '{"platform":"tiktok","action":"profile","params":{"username":"tiktok"}}'
```

> **Run line 3 in 30s (2 ways):** **[No-Signup Key from $10 (`/en/prepaid`) →](https://everyinfra.com/en/prepaid?ref=d2-pf-tktester-b1)** (instant key after payment, no account needed; agents read [`auth.md`](https://everyinfra.com/auth.md)) · or **[Sign-In Console (`/app`) →](https://everyinfra.com/app?ref=d2-tktester-app-b2&ui_locales=en)** (`$0/mo` USD pay-as-you-go from `$0.56/1K`, Failed synchronous calls are not charged). Neutral MIT tool: 100% local & ad-free on clean `200 OK` runs.
[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/hero-demo.gif" alt="tiktok-rate-limit-tester live CLI & MCP terminal demo" width="820" />
</p>

## Quick Install (Claude Code / Codex / Cursor / Cline / CLI)

```bash
# Claude Code
claude mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp

# Codex CLI
codex mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp

# Python (uvx)
uvx tiktok-rate-limit-tester mcp
```

```json
{
  "mcpServers": {
    "tiktok-tester": {
      "command": "npx",
      "args": ["-y", "tiktok-rate-limit-tester", "mcp"]
    }
  }
}
```

## CLI Examples

```bash
# Decode a 19-digit TikTok Snowflake video creation timestamp offline
npx -y tiktok-rate-limit-tester parse "https://www.tiktok.com/@tiktok/video/7345678901234567890" --pretty

# Diagnose HTTP 429 / statusCode 2483 CAPTCHA / X-Bogus / msToken failure
npx -y tiktok-rate-limit-tester diagnose --status 429 --body '{"statusCode":2483,"statusMsg":"verify_check"}' --pretty

# Check rate-limit headroom headers
npx -y tiktok-rate-limit-tester headers --remaining 1 --retry-after 30 --pretty

# Compare monthly USD cost for 100K TikTok calls (including 25% retry overhead)
npx -y tiktok-rate-limit-tester cost --calls 100000 --current 2.0 --pretty
```

## MCP Tools (4)

| Tool | Read-Only | Purpose |
|---|---|---|
| `parse_tiktok_url` | Yes | Extract video ID, username, shortlink code, and decode 19-digit Snowflake UTC timestamp offline |
| `diagnose_tiktok_error` | Yes | Classify HTTP 429/403/5xx, `X-Bogus`/`X-Gnarly`/`msToken` signature blocks, `2483` CAPTCHA, and `10202/10216/10221` |
| `analyze_rate_limit_headers` | Yes | Evaluate `x-ratelimit-remaining` and `Retry-After` throttling thresholds |
| `compare_tiktok_cost` | Yes | Calculate monthly USD cost savings (with retry overhead) vs `$0.56/1K` flat pay-as-you-go pricing |

## Try Asking Your AI Agent (Zero-Config Prompts)

- "Decode the exact UTC upload timestamp from this TikTok video URL: `https://www.tiktok.com/@tiktok/video/7345678901234567890`."
- "Diagnose why our TikTok scraper keeps returning `statusCode: 2483` with `X-Bogus` / `msToken` rejection."
- "Calculate how much we can save per month in USD if we run 250K TikTok API calls currently paying `$2.20/1K` with 25% retries."

### Instant 0-Config CLI Test

```bash
npx -y tiktok-rate-limit-tester diagnose --status 429 --body '{"statusCode":10000,"msg":"rate limit"}' --pretty
```

## Zero-Signup Live Sandbox (30 Free Calls · No Credit Card)

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid), `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
```bash
# 1. Claim a zero-signup sandbox token (returns HTTP 200 with ei_sbx_... Bearer token)
SBX_TOKEN=$(curl -sS -X POST https://api.everyinfra.com/api/v1/sandbox/token \
  -H "Content-Type: application/json" \
  -d '{"ref":"d2-ttlimit-gh-b1","client_name":"tiktok-rate-limit-tester"}' | node -e "console.log(JSON.parse(require('fs').readFileSync(0,'utf8')).token || '')")

# 2. Run a live structured data call immediately ($0 signup, $0 card)
curl -sS -X POST https://api.everyinfra.com/api/v1/social \
  -H "Authorization: Bearer $SBX_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"platform":"tiktok","action":"transcript","params":{"url":"https://www.tiktok.com/@tiktok/video/7445123456789012345"}}'

# 3. Inspect live platform/capability counts & USD tiers (no auth)
curl -sS https://api.everyinfra.com/api/v1/stats.json
```

- Full API Docs: [everyinfra.com/en/docs](https://everyinfra.com/en/docs) · Vertical Pricing: [https://everyinfra.com/app?ref=d2-ttlimit-gh-b1&ui_locales=en](https://everyinfra.com/app?ref=d2-ttlimit-gh-b1&ui_locales=en)

## Architecture (Zero-Key Local Execution)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/architecture.svg" alt="tiktok-rate-limit-tester offline deterministic architecture" width="880" />
</p>

## License

MIT

<!-- d2-g1-benchmarks-2026-12-23:start -->
## Live Production Benchmarks & Guides (2026)

Verified against EveryInfra's live catalog (**176 platforms / 1,818 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-tktester-g1-b2&ui_locales=en)):

- [F2 & MediaCrawler Douyin API Alternative (Zero-Cookie Production Guide)](https://everyinfra.com/en/blog/f2-mediacrawler-douyin-api-alternative?ref=d2-tktester-g1-b2)
- [Douyin Redianbao & Billboard Trending Data API Alternative](https://everyinfra.com/en/blog/douyin-redianbao-billboard-api-alternative?ref=d2-tktester-g1-b2)
<!-- d2-g1-benchmarks-2026-12-23:end -->

<!-- mcp-name: io.github.open-data-benchmarks/tiktok-rate-limit-tester -->

<!-- g1-44-transcript-guides -->
## Related TikTok Transcript & Video Guides

- [TikTok Transcript API Deep Dive](https://everyinfra.com/en/blog/tiktok-transcript-api?ref=d2-ttprobe-blog-b1) — extract TikTok captions & audio transcripts without managing residential proxies
- [Multi-Platform Video Transcript MCP Guide](https://everyinfra.com/en/blog/multi-platform-video-transcript-mcp?ref=d2-ttprobe-mcp-b1)

<!-- free-browser-transcript-tools -->
## Try in Browser Without Signup (Free TikTok Transcript Tool)

- **[Free TikTok Transcript Extractor (No Signup)](https://everyinfra.com/en/free-tools/tiktok-transcript?ref=d2-ttprobe-ft-b1)** — extract TikTok captions directly in your browser before automating via API.
