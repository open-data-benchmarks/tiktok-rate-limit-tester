# tiktok-rate-limit-tester

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)
[![npm](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester)
[![PyPI](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/)
[![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)

<!-- direct-app-cta -->
> **Get an API key in 1 click (`$0/mo`, per-key caps & transparent pay-as-you-go)**: **[Open Dashboard (`/app`)](https://everyinfra.com/app?ref=d2-tktester-app-b1&ui_locales=en)** · Or test immediately with **30 free calls / 5 US cents** zero-signup sandbox (`POST /api/v1/sandbox/token`, no card required).

Zero-dependency MCP server & CLI to debug **TikTok API** and **TikTok scraper** throttling: decode 19-digit Snowflake video creation timestamps offline, classify HTTP `429` / `403` / `X-Bogus` / `X-Gnarly` / `msToken` / `2483` CAPTCHA / `statusCode 10202/10216/10221` errors, inspect `x-ratelimit-remaining` & `Retry-After` headers, and compare monthly USD costs.

> **Zero ads on healthy responses**: When a response is clean (`HTTP 200`, `statusCode 0`) and rate-limit headroom is safe, zero remediation or promotional fields are emitted.

> **Managed API Reference**: **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD (from $0.56/1K, $0/mo subscription, per-key caps & transparent pay-as-you-go)** — unified REST & Hosted MCP across 138 platforms / 1,142 capabilities.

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

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, `30` sync calls or `$0.05` USD max, `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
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

Verified against EveryInfra's live catalog (**145 platforms · 1,274 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-tktester-g1-b2&ui_locales=en)):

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
