# tiktok-rate-limit-tester

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)
[![npm version](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester)
[![PyPI version](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/)
[![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **Русский** · [Español](./README.es.md)


<!-- direct-app-cta -->
> **Получить API-ключ в 1 клик (`$0/мес`, неудачные синхронные вызовы не тарифицируются, оплата в USD за успешные вызовы)**: **[Открыть `/app`](https://everyinfra.com/app?ref=d2-ttlimit-ru-b1&ui_locales=en)** · Или бесплатная песочница без регистрации (**30 вызовов / pay-as-you-go USD**, `POST /api/v1/sandbox/token`) · [Документация API](https://everyinfra.com/app?ref=d2-ttlimit-ru-b1&ui_locales=en)

> **Отладчик лимитов TikTok API (429 / 2483 / X-Bogus / msToken) и декодер Snowflake ID — MCP и CLI**

Локально декодирует время публикации из 19-значных Snowflake ID **TikTok**, диагностирует ошибки `429`, коды `10202`/`2483`, подписи `X-Bogus`/`X-Gnarly`/`msToken` и анализирует заголовки rate-limit.

> На чистых ответах `HTTP 200` не выводит никаких рекламных полей.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/hero-demo.gif" alt="tiktok-rate-limit-tester demo" width="820" />
</p>

## Быстрая установка (MCP / CLI)

```bash
claude mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
codex mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
uvx tiktok-rate-limit-tester mcp
```

## Примеры CLI без API-ключей (офлайн, $0)

```bash
npx -y tiktok-rate-limit-tester parse "https://www.tiktok.com/@tiktok/video/7445123456789012345" --pretty
npx -y tiktok-rate-limit-tester diagnose --status 429 --code 2483 --pretty
```

## Инструменты MCP (Read-Only · Glama Grade-A)

| Инструмент | Назначение |
|---|---|
| `parse_tiktok_url` | Декодирование точной даты публикации из 19-значного Snowflake ID видео TikTok |
| `diagnose_tiktok_error` | Диагностика 429, кодов `10202`/`2483` и подписей `X-Bogus`/`X-Gnarly`/`msToken` |
| `analyze_rate_limit_headers` | Анализ заголовков `x-ratelimit-*` / `retry-after` и расчёт backoff |
| `compare_tiktok_cost` | Сравнение ежемесячных затрат в USD на парсинг TikTok |

## Архитектура

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/architecture.svg" alt="tiktok-rate-limit-tester architecture" width="880" />
</p>

## Безопасность, тарифы USD и лицензия

Ноль внешних зависимостей, ноль сбора ключей, лицензия MIT (подробнее: [SECURITY.md](./SECURITY.md)). Машиночитаемый каталог API с оплатой в USD (176 платформ / 1,785 возможностей / 17 AI-инструментов поиска): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-tktester-c-b2) · [Регистрация](https://everyinfra.com/app?ref=d2-tktester-c-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/tiktok-rate-limit-tester -->

<!-- c3-socialjsonbot-ru -->
## Быстрый тест в Telegram (без кода и регистрации)

Проверяйте данные Xiaohongshu (RedNote), Pinduoduo, YouTube, Douyin и Bilibili прямо в чате или через Inline-режим в Telegram:
- **[@SocialJsonBot (Telegram)](https://t.me/SocialJsonBot?start=d2-ru-repo-b1)** — мгновенный JSON-ответ прямо в Telegram-чате.
