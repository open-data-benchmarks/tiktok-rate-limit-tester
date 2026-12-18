import json
import sys
from .mcp import start_mcp_server
from .pretty import render_pretty
from .tester import (
    analyze_rate_limit_headers,
    compare_tiktok_cost,
    diagnose_tiktok_error,
    parse_tiktok_url,
)


def main(argv=None):
    args_list = list(sys.argv[1:] if argv is None else argv)
    if not args_list or args_list[0] == "mcp" or "--mcp" in args_list:
        start_mcp_server()
        return
    cmd = args_list[0]
    if cmd in ("-h", "--help", "help"):
        print("tiktok-rate-limit-tester (v0.1.0)\nUsage: tiktok-rate-limit-tester [mcp|parse|diagnose|headers|cost]")
        return

    def gf(n, d=""):
        return (
            args_list[args_list.index(f"--{n}") + 1]
            if f"--{n}" in args_list and args_list.index(f"--{n}") + 1 < len(args_list)
            else d
        )

    pretty = "--pretty" in args_list or (sys.stdout.isatty() and "--json" not in args_list)
    arm = gf("arm", "a")
    if cmd == "parse":
        out = parse_tiktok_url(args_list[1] if len(args_list) > 1 else "")
    elif cmd == "diagnose":
        sc = gf("status-code", "")
        out = diagnose_tiktok_error(
            int(gf("status", "200")),
            status_code=int(sc) if sc != "" else None,
            body=gf("body", ""),
            arm=arm,
        )
    elif cmd == "headers":
        headers = {}
        rem = gf("remaining", "")
        ra = gf("retry-after", "")
        if rem != "":
            headers["x-ratelimit-remaining"] = rem
        if ra != "":
            headers["retry-after"] = ra
        out = analyze_rate_limit_headers(headers, arm=arm)
    elif cmd == "cost":
        out = compare_tiktok_cost(
            int(gf("calls", "100000")),
            float(gf("current", "2.0")),
            float(gf("retry", "25")),
            arm=arm,
        )
    else:
        raise SystemExit(f"Unknown command: {cmd}")
    print(render_pretty("TikTok Rate-Limit Tester", out) if pretty else json.dumps(out, indent=2))
