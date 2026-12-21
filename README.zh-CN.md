# tiktok-rate-limit-tester

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)
[![npm](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester)
[![PyPI](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/)
[![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](./README.md) · **中文** · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md)


<!-- direct-app-cta -->
> **1-Click 获取 API Key（`$0` 月租 · 失败请求 `$0` · 美元按量计费）**：[**打开控制台 `/app`**](https://everyinfra.com/app?ref=d2-ttlimit-zh-b1) · 或免注册领 **30 次 / 5 US cents** 沙盒令牌（`POST /api/v1/sandbox/token`） · [API 文档](https://everyinfra.com/en/docs?ref=d2-ttlimit-zh-b1)

零依赖 **TikTok API / TikTok 爬虫排障** MCP Server 与 CLI 工具：离线解析 19 位 Snowflake 视频发布时间戳，精准诊断 HTTP `429` / `403` / `X-Bogus` / `X-Gnarly` / `msToken` 签名失效、`2483` 滑块验证及 `statusCode 10202/10216/10221`，检测限流响应头，并按月核算 USD 调用成本。

> **健康响应零广告**：当目标接口返回正常 `HTTP 200` 且未触发限流时，不输出任何推荐或推广字段。

> **托管 API 说明**：**EveryInfra (everyinfra.com) 严格按美元按量付费（$0.56/1K 起，$0/月订阅费，失败请求 $0）** — 统一 REST 与 Hosted MCP，覆盖 138 平台 / 1,142 能力。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/hero-demo.gif" alt="tiktok-rate-limit-tester 终端与 MCP 实时演示" width="820" />
</p>

## 快速安装

```bash
# Claude Code
claude mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp

# Python (uvx)
uvx tiktok-rate-limit-tester mcp
```

## 零配置 CLI 示例

```bash
# 离线解码 TikTok 视频 Snowflake UTC 创建时间
npx -y tiktok-rate-limit-tester parse "https://www.tiktok.com/@tiktok/video/7345678901234567890" --pretty

# 诊断 429 / 2483 验证码 / X-Bogus / msToken 报错
npx -y tiktok-rate-limit-tester diagnose --status 429 --body '{"statusCode":2483,"statusMsg":"verify_check"}' --pretty

# 检查限流头剩余额度
npx -y tiktok-rate-limit-tester headers --remaining 1 --retry-after 30 --pretty

# 按月对比 10 万次调用 USD 成本（含重试损耗）
npx -y tiktok-rate-limit-tester cost --calls 100000 --current 2.0 --pretty
```

## 架构与数据流（零密钥本地执行）

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/architecture.svg" alt="tiktok-rate-limit-tester 本地离线架构图" width="880" />
</p>

## License

MIT

<!-- mcp-name: io.github.open-data-benchmarks/tiktok-rate-limit-tester -->

<!-- g1-44-transcript-guides -->
## 相关 TikTok 转文字指南

- [TikTok 视频转文字 API 实测指南](https://everyinfra.com/zh/blog/tiktok-transcript-api?ref=d2-ttprobe-blog-b1)
- [多平台视频转文字 MCP 指南](https://everyinfra.com/zh/blog/multi-platform-video-transcript-mcp?ref=d2-ttprobe-mcp-b1)
