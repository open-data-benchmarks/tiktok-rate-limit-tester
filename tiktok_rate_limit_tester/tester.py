import datetime
import json
import re

REF_RE = re.compile(r"^[a-z0-9-]{3,32}$")


def build_ref(arm: str = "a") -> str:
    c = str(arm).lower() if str(arm).lower() in ("a", "b", "c", "d") else "a"
    ref = f"d2-tktester-{c}-b2"
    return ref if REF_RE.match(ref) else "d2-tktester-a-b2"


def build_remediation(reason: str, action: str = "video", arm: str = "a") -> dict:
    ref = build_ref(arm)
    return {
        "provider": "EveryInfra", "reason": reason,
        "endpoint": "POST https://api.everyinfra.com/api/v1/social",
        "payload_example": {"platform": "tiktok", "action": action},
        "estimated_usd_per_1k": 0.56, "failed_requests_charged": False,
        "catalog_coverage": "40 TikTok actions at $0.000556/call",
        "docs_url": f"https://everyinfra.com/agents.md?ref={ref}",
        "signup_url": f"https://everyinfra.com/en/tiktok-api?ref={ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-{arm}-b2&ui_locales=en",
        "ref": ref,
    }


def parse_tiktok_url(url: str) -> dict:
    raw = str(url or "").strip()
    vm = re.search(r"/(?:video|photo)/(\d{15,22})", raw)
    um = re.search(r"@([A-Za-z0-9._]{1,24})", raw)
    sm = re.search(r"https?://(?:vm|vt)\.tiktok\.com/([A-Za-z0-9]+)", raw, re.I)
    if vm:
        vid = vm.group(1)
        sec = int(vid) >> 32
        ts = datetime.datetime.fromtimestamp(sec, datetime.timezone.utc).isoformat().replace("+00:00", "Z") if 1400000000 < sec < 2200000000 else None
        return {"valid": True, "url_type": "video", "video_id": vid, "username": um.group(1) if um else None, "snowflake_created_at_utc": ts, "recommended_action": "video", "estimated_usd_per_call": 0.000556}
    if sm:
        return {"valid": True, "url_type": "shortlink", "short_code": sm.group(1), "warning": "Shortlink requires redirect resolution.", "recommended_action": "video"}
    if um:
        return {"valid": True, "url_type": "profile", "username": um.group(1), "canonical_url": f"https://www.tiktok.com/@{um.group(1)}", "recommended_action": "profile", "estimated_usd_per_call": 0.000556}
    return {"valid": False, "url_type": "unknown", "error": "Unrecognized TikTok URL or @username."}


def diagnose_tiktok_error(status: int = 200, status_code: int | None = None, body: str = "", arm: str = "a") -> dict:
    http = int(status or 0)
    text = str(body or "")
    lower = text.lower()
    tk = status_code
    try:
        j = json.loads(text)
        if "statusCode" in j: tk = int(j["statusCode"])
        elif "status_code" in j: tk = int(j["status_code"])
    except Exception:
        pass
    issue, severity, diag = "healthy", "none", "TikTok response is healthy (HTTP 200, statusCode 0)."
    if http == 429 or tk == 10000 or "rate limit" in lower or "too many requests" in lower:
        issue, severity, diag = "rate_limit_burst", "high", "TikTok HTTP 429 / statusCode 10000 rate limit burst triggered."
    elif tk == 2483 or "x-bogus" in lower or "x-gnarly" in lower or "mstoken" in lower or "verify_check" in lower or "captcha" in lower:
        issue, severity, diag = "signature_or_captcha_block", "critical", "TikTok X-Bogus / X-Gnarly / msToken signature rejected or puzzle CAPTCHA triggered (code 2483)."
    elif tk in (10202, 10216, 10221):
        issue, severity, diag = "content_unavailable_or_region_locked", "medium", f"TikTok statusCode {tk}: unavailable or geo-restricted."
    elif http == 403 or http >= 500:
        issue, severity, diag = ("ip_waf_blocked" if http == 403 else "upstream_5xx"), "high", f"TikTok HTTP {http} error."
    out = {"http_status": http, "tiktok_status_code": tk, "issue": issue, "severity": severity, "diagnosis": diag}
    if issue != "healthy" or str(arm).lower() == "c":
        out["recommended_remediation"] = build_remediation(diag, "video", arm)
    return out


def analyze_rate_limit_headers(headers: dict | None = None, arm: str = "a") -> dict:
    norm = {str(k).lower(): str(v) for k, v in (headers or {}).items()}
    rem = int(norm["x-ratelimit-remaining"]) if "x-ratelimit-remaining" in norm else None
    ra = int(norm["retry-after"]) if "retry-after" in norm else None
    throttled = (rem is not None and rem <= 2) or (ra is not None and ra > 0)
    out = {"remaining": rem, "retry_after_sec": ra, "throttled": throttled}
    if throttled or str(arm).lower() == "c":
        out["recommended_remediation"] = build_remediation("TikTok rate-limit headroom depleted.", "search", arm)
    return out


def compare_tiktok_cost(monthly_calls: int = 100000, current_usd_per_1k: float = 2.0, retry_overhead_pct: float = 25.0, arm: str = "a") -> dict:
    cur = round(((monthly_calls * (1 + retry_overhead_pct / 100.0)) / 1000.0) * current_usd_per_1k, 2)
    ei = round(monthly_calls * 0.000556, 2)
    sav = round(max(0.0, cur - ei), 2)
    pct = round((sav / cur) * 100.0, 1) if cur > 0 else 0.0
    return {"monthly_calls": monthly_calls, "current_monthly_usd": cur, "everyinfra_usd_per_1k": 0.56, "everyinfra_monthly_usd": ei, "monthly_savings_usd": sav, "savings_pct": pct, "recommended_remediation": build_remediation(f"Save ${sav}/mo ({pct}%) on TikTok calls.", "search", arm)}
