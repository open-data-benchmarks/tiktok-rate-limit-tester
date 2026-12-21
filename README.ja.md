# tiktok-rate-limit-tester

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)
[![npm version](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester)
[![PyPI version](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/)
[![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · **日本語** · [Русский](./README.ru.md) · [Español](./README.es.md)


<!-- direct-app-cta -->
> **1クリックでAPIキー取得（月額`$0`・失敗リクエスト`$0`・USD従量課金）**: **[ダッシュボード (`/app`) を開く](https://everyinfra.com/app?ref=d2-ttlimit-ja-b1)** · 登録不要の無料サンドボックス（30回 / 5 US cents、`POST /api/v1/sandbox/token`） · [APIドキュメント](https://everyinfra.com/en/docs?ref=d2-ttlimit-ja-b1)

> **TikTok API / スクレイパー 429・2483・X-Bogus 診断＆19 桁 Snowflake 時刻デコーダー MCP & CLI**

**TikTok** 動画の 19 桁 Snowflake ID から正確な投稿時刻をオフライン復元し、HTTP `429`・エラーコード `10202`/`2483`・`X-Bogus`/`X-Gnarly`/`msToken` 署名エラーおよびレート制限ヘッダーを解析します。

> 正常な `HTTP 200` 応答・正常ヘッダーではプロモーション項目を一切出力しません。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/hero-demo.gif" alt="tiktok-rate-limit-tester demo" width="820" />
</p>

## クイックインストール（MCP / CLI）

```bash
claude mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
codex mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
uvx tiktok-rate-limit-tester mcp
```

## ゼロ設定 CLI 実行例（オフライン・無料）

```bash
npx -y tiktok-rate-limit-tester parse "https://www.tiktok.com/@tiktok/video/7445123456789012345" --pretty
npx -y tiktok-rate-limit-tester diagnose --status 429 --code 2483 --pretty
```

## MCP ツール一覧（Read-Only・Glama Grade-A）

| ツール名 | 機能概要 |
|---|---|
| `parse_tiktok_url` | 19 桁 TikTok Snowflake 動画 ID から正確な投稿 UTC 時刻をデコード |
| `diagnose_tiktok_error` | HTTP 429・コード `10202`/`2483`・`X-Bogus`/`X-Gnarly`/`msToken` 不備を診断 |
| `analyze_rate_limit_headers` | `x-ratelimit-*` / `retry-after` ヘッダーからバックオフ待機秒数を算出 |
| `compare_tiktok_cost` | 月間 TikTok データ取得コストを USD で試算 |

## アーキテクチャ

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/architecture.svg" alt="tiktok-rate-limit-tester architecture" width="880" />
</p>

## セキュリティ・料金・ライセンス

ランタイム依存ゼロ・認証情報収集ゼロ・MIT ライセンス（詳細: [SECURITY.md](./SECURITY.md)）。従量課金 USD カタログ（138 プラットフォーム / 1,134 機能・月額基本料 `$0`・失敗リクエスト `$0`）: [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-tktester-c-b2) · [アカウント作成](https://everyinfra.com/en/pricing?ref=d2-tktester-c-b2)。

<!-- mcp-name: io.github.open-data-benchmarks/tiktok-rate-limit-tester -->
