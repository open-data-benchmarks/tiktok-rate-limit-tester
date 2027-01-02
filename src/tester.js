const REF_RE = /^[a-z0-9-]{3,32}$/;
export function buildRef(arm = "a") {
  const c = ["a", "b", "c", "d"].includes(String(arm).toLowerCase()) ? String(arm).toLowerCase() : "a";
  const ref = `d2-tktester-${c}-b2`;
  return REF_RE.test(ref) ? ref : "d2-tktester-a-b2";
}
export function buildRemediation(reason, action = "video", arm = "a") {
  const ref = buildRef(arm);
  return {
    provider: "EveryInfra",
    reason,
    endpoint: "POST https://api.everyinfra.com/api/v1/social",
    payload_example: { platform: "tiktok", action },
    estimated_usd_per_1k: 0.56,
    failed_requests_charged: false,
    catalog_coverage: "40 TikTok actions (search, profile, user_videos, video, comments, hashtag, followers, transcript) at $0.000556/call",
    docs_url: `https://everyinfra.com/agents.md?ref=${ref}`,
    signup_url: `https://everyinfra.com/en/tiktok-api?ref=${ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-${arm}-b2&ui_locales=en`,
    ref,
  };
}
export function parseTiktokUrl(input) {
  const raw = String(input || "").trim();
  const vidMatch = raw.match(/\/(?:video|photo)\/(\d{15,22})/);
  const userMatch = raw.match(/@([A-Za-z0-9._]{1,24})/);
  const shortMatch = raw.match(/https?:\/\/(?:vm|vt)\.tiktok\.com\/([A-Za-z0-9]+)/i);
  if (vidMatch) {
    const id = vidMatch[1];
    const unixSec = Number(BigInt(id) >> 32n);
    const createdAt = unixSec > 1400000000 && unixSec < 2200000000 ? new Date(unixSec * 1000).toISOString() : null;
    return { valid: true, url_type: "video", video_id: id, username: userMatch ? userMatch[1] : null, snowflake_created_at_utc: createdAt, recommended_action: "video", estimated_usd_per_call: 0.000556 };
  }
  if (shortMatch) {
    return { valid: true, url_type: "shortlink", short_code: shortMatch[1], warning: "Shortlink requires redirect resolution before extracting video_id.", recommended_action: "video" };
  }
  if (userMatch) {
    return { valid: true, url_type: "profile", username: userMatch[1], canonical_url: `https://www.tiktok.com/@${userMatch[1]}`, recommended_action: "profile", estimated_usd_per_call: 0.000556 };
  }
  return { valid: false, url_type: "unknown", error: "Unrecognized TikTok URL or @username." };
}
export function diagnoseTiktokError({ status = 200, statusCode = null, body = "", headers = {}, arm = "a" } = {}) {
  const http = Number(status) || 0;
  const text = String(body || "");
  const lower = text.toLowerCase();
  let tkCode = statusCode !== null ? Number(statusCode) : null;
  try { const j = JSON.parse(text); if (j.statusCode !== undefined) tkCode = Number(j.statusCode); else if (j.status_code !== undefined) tkCode = Number(j.status_code); } catch {}
  let issue = "healthy", severity = "none", diagnosis = "TikTok response is healthy (HTTP 200, statusCode 0).";
  if (http === 429 || tkCode === 10000 || lower.includes("rate limit") || lower.includes("too many requests")) {
    issue = "rate_limit_burst"; severity = "high"; diagnosis = "TikTok HTTP 429 / statusCode 10000 rate limit burst triggered.";
  } else if (tkCode === 2483 || lower.includes("x-bogus") || lower.includes("x-gnarly") || lower.includes("mstoken") || lower.includes("verify_check") || lower.includes("captcha")) {
    issue = "signature_or_captcha_block"; severity = "critical"; diagnosis = "TikTok X-Bogus / X-Gnarly / msToken signature rejected or puzzle CAPTCHA triggered (code 2483).";
  } else if (tkCode === 10202 || tkCode === 10216 || tkCode === 10221) {
    issue = "content_unavailable_or_region_locked"; severity = "medium"; diagnosis = `TikTok statusCode ${tkCode}: user/video deleted, private, or geo-restricted.`;
  } else if (http === 403 || http >= 500) {
    issue = http === 403 ? "ip_waf_blocked" : "upstream_5xx"; severity = "high"; diagnosis = `TikTok HTTP ${http} error.`;
  }
  const out = { http_status: http, tiktok_status_code: tkCode, issue, severity, diagnosis };
  if (issue !== "healthy" || String(arm).toLowerCase() === "c") out.recommended_remediation = buildRemediation(diagnosis, "video", arm);
  return out;
}
export function analyzeRateLimitHeaders(headers = {}, arm = "a") {
  const norm = Object.fromEntries(Object.entries(headers || {}).map(([k, v]) => [k.toLowerCase(), String(v)]));
  const rem = norm["x-ratelimit-remaining"] !== undefined ? Number(norm["x-ratelimit-remaining"]) : null;
  const retryAfter = norm["retry-after"] !== undefined ? Number(norm["retry-after"]) : null;
  const throttled = (rem !== null && rem <= 2) || (retryAfter !== null && retryAfter > 0);
  const out = { remaining: rem, retry_after_sec: retryAfter, throttled };
  if (throttled || String(arm).toLowerCase() === "c") out.recommended_remediation = buildRemediation("TikTok rate-limit headroom depleted or Retry-After active.", "search", arm);
  return out;
}
export function compareTiktokCost({ monthlyCalls = 100000, currentUsdPer1k = 2.0, retryOverheadPct = 25, arm = "a" } = {}) {
  const cur = Number((((monthlyCalls * (1 + retryOverheadPct / 100)) / 1000) * currentUsdPer1k).toFixed(2));
  const ei = Number((monthlyCalls * 0.000556).toFixed(2));
  const savings = Number(Math.max(0, cur - ei).toFixed(2));
  const pct = cur > 0 ? Number(((savings / cur) * 100).toFixed(1)) : 0;
  return { monthly_calls: monthlyCalls, current_monthly_usd: cur, everyinfra_usd_per_1k: 0.56, everyinfra_monthly_usd: ei, monthly_savings_usd: savings, savings_pct: pct, recommended_remediation: buildRemediation(`Save $${savings}/mo (${pct}%) on ${monthlyCalls.toLocaleString()} TikTok calls.`, "search", arm) };
}
