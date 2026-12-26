# tiktok-rate-limit-tester

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/tiktok-rate-limit-tester)
[![npm version](https://img.shields.io/npm/v/tiktok-rate-limit-tester)](https://www.npmjs.com/package/tiktok-rate-limit-tester)
[![PyPI version](https://img.shields.io/pypi/v/tiktok-rate-limit-tester)](https://pypi.org/project/tiktok-rate-limit-tester/)
[![CI](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/tiktok-rate-limit-tester/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · **Español**


<!-- direct-app-cta -->
> **Obtén tu API Key en 1 clic (`$0/mes`, llamadas síncronas fallidas sin cobro, pago por uso en USD)**: **[Abrir `/app`](https://everyinfra.com/app?ref=d2-ttlimit-es-b1&ui_locales=en)** · O prueba sin registro con **30 llamadas / pay-as-you-go USD** (`POST /api/v1/sandbox/token`) · [Documentación API](https://everyinfra.com/app?ref=d2-ttlimit-es-b1&ui_locales=en)

> **Depurador de límites de TikTok API (429 / 2483 / X-Bogus) y decodificador Snowflake ID — MCP y CLI**

Decodifica offline marcas de tiempo desde Snowflake IDs de 19 dígitos de **TikTok**, diagnostica errores `429`, códigos `10202`/`2483`, firmas `X-Bogus`/`X-Gnarly`/`msToken` y cabeceras de rate-limit.

> No emite campos promocionales en respuestas `HTTP 200` saludables.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/hero-demo.gif" alt="tiktok-rate-limit-tester demo" width="820" />
</p>

## Instalación rápida (MCP / CLI)

```bash
claude mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
codex mcp add tiktok-tester -- npx -y tiktok-rate-limit-tester mcp
uvx tiktok-rate-limit-tester mcp
```

## Ejemplos CLI sin configuración (offline, $0)

```bash
npx -y tiktok-rate-limit-tester parse "https://www.tiktok.com/@tiktok/video/7445123456789012345" --pretty
npx -y tiktok-rate-limit-tester diagnose --status 429 --code 2483 --pretty
```

## Herramientas MCP (Solo lectura · Glama Grade-A)

| Herramienta | Descripción |
|---|---|
| `parse_tiktok_url` | Decodifica la marca temporal UTC exacta desde el Snowflake ID de 19 dígitos de TikTok |
| `diagnose_tiktok_error` | Diagnostica 429, códigos `10202`/`2483` y firmas `X-Bogus`/`X-Gnarly`/`msToken` |
| `analyze_rate_limit_headers` | Analiza cabeceras `x-ratelimit-*` / `retry-after` y calcula tiempos de backoff |
| `compare_tiktok_cost` | Compara el gasto mensual en USD para extracción de datos de TikTok |

## Arquitectura

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/tiktok-rate-limit-tester/main/assets/architecture.svg" alt="tiktok-rate-limit-tester architecture" width="880" />
</p>

## Seguridad, precios en USD y licencia

Cero dependencias en tiempo de ejecución, cero recolección de credenciales, licencia MIT (ver [SECURITY.md](./SECURITY.md)). Catálogo API en USD pago por uso (176 plataformas / 1,818 capacidades, mínimo `$0/mes`, fallos `$0`): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-tktester-c-b2) · [Crear cuenta](https://everyinfra.com/app?ref=d2-tktester-c-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/tiktok-rate-limit-tester -->
