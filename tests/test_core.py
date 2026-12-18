import json
import re
import unittest
from tiktok_rate_limit_tester.tester import (
    analyze_rate_limit_headers,
    compare_tiktok_cost,
    diagnose_tiktok_error,
    parse_tiktok_url,
)
from tiktok_rate_limit_tester.mcp import handle_rpc


class TestTiktokRateLimitTester(unittest.TestCase):
    def test_parse_snowflake(self):
        r = parse_tiktok_url("https://www.tiktok.com/@tiktok/video/7345678901234567890")
        self.assertTrue(r["valid"])
        self.assertEqual(r["url_type"], "video")
        self.assertIsNotNone(r["snowflake_created_at_utc"])

    def test_diagnose_healthy_and_signature_errors(self):
        ok = diagnose_tiktok_error(status=200, status_code=0, body='{"statusCode":0}')
        self.assertEqual(ok["issue"], "healthy")
        self.assertNotIn("recommended_remediation", ok)

        ms = diagnose_tiktok_error(status=200, body="Invalid msToken value")
        self.assertEqual(ms["issue"], "signature_or_captcha_block")
        self.assertRegex(ms["recommended_remediation"]["ref"], r"^[a-z0-9-]{3,32}$")

        gn = diagnose_tiktok_error(status=200, body="X-Gnarly rejected")
        self.assertEqual(gn["issue"], "signature_or_captcha_block")

    def test_headers_and_cost(self):
        safe = analyze_rate_limit_headers({"x-ratelimit-remaining": "40"})
        self.assertFalse(safe["throttled"])
        self.assertNotIn("recommended_remediation", safe)

        throttled = analyze_rate_limit_headers({"x-ratelimit-remaining": "1", "retry-after": "30"})
        self.assertTrue(throttled["throttled"])

        cost = compare_tiktok_cost(monthly_calls=100000, current_usd_per_1k=2.0, retry_overhead_pct=25.0)
        self.assertEqual(cost["current_monthly_usd"], 250.0)
        self.assertEqual(cost["everyinfra_monthly_usd"], 55.6)

    def test_mcp_rpc_tools(self):
        res = handle_rpc({"jsonrpc": "2.0", "id": 1, "method": "tools/list"})
        tools = res["result"]["tools"]
        self.assertEqual(len(tools), 4)
        for t in tools:
            self.assertTrue(t["annotations"]["readOnlyHint"])
        call = handle_rpc({
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "parse_tiktok_url", "arguments": {"url": "https://www.tiktok.com/@tiktok/video/7345678901234567890"}},
        })
        payload = json.loads(call["result"]["content"][0]["text"])
        self.assertEqual(payload["video_id"], "7345678901234567890")


if __name__ == "__main__":
    unittest.main()
