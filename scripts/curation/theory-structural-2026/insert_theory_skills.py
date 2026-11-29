#!/usr/bin/env python3
"""Idempotent insertion of the 9 curated theory/structural/frontier skills into self-hosted PostgREST (run on server)."""
import json
import os
import sys
import time
import hmac
import hashlib
import base64
import urllib.request
import urllib.parse

REPO_ROOT = "/var/www/EconAgora"
env_text = open(os.path.join(REPO_ROOT, ".env.production"), encoding="utf-8").read()
secret = ""
for line in env_text.splitlines():
    if line.startswith("JWT_SECRET="):
        secret = line.split("=", 1)[1].strip()
        break

if not secret:
    print("Missing JWT_SECRET in .env.production", file=sys.stderr)
    sys.exit(1)


def b64(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).decode().rstrip("=")


now = int(time.time())
header = b64(json.dumps({"alg": "HS256", "typ": "JWT"}, separators=(",", ":")).encode())
claims = b64(
    json.dumps(
        {"role": "authenticated", "sub": "server", "svc": "server", "iat": now, "exp": now + 7200},
        separators=(",", ":"),
    ).encode()
)
sig = b64(hmac.new(secret.encode(), f"{header}.{claims}".encode(), hashlib.sha256).digest())
token = f"{header}.{claims}.{sig}"

payload_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "payload.json")
rows = json.load(open(payload_path, encoding="utf-8"))

ok, skipped, fail = [], [], []
for row in rows:
    pid = row["_id"]
    check_url = f"http://localhost:3100/skill?_id=eq.{urllib.parse.quote(pid, safe='')}&select=_id&limit=1"
    try:
        req_get = urllib.request.Request(
            check_url,
            headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
        )
        with urllib.request.urlopen(req_get, timeout=15) as resp:
            existing = json.loads(resp.read().decode("utf-8", "replace"))
            if isinstance(existing, list) and len(existing) > 0:
                skipped.append(pid)
                print(f"SKIP {pid}")
                continue
    except Exception as e:
        print(f"WARN check {pid}: {e}")

    data = json.dumps(row, ensure_ascii=False).encode("utf-8")
    req_post = urllib.request.Request(
        "http://localhost:3100/skill",
        data=data,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Prefer": "return=representation",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req_post, timeout=30) as resp:
            ok.append(pid)
            print(f"OK   {resp.status}  {pid}")
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", "replace")[:250]
        fail.append((pid, e.code, err))
        print(f"FAIL {e.code}  {pid}  {err}")
    except Exception as e:
        fail.append((pid, 0, str(e)[:200]))
        print(f"FAIL net  {pid}  {e}")

print(f"inserted={len(ok)} skipped={len(skipped)} failed={len(fail)}")
sys.exit(0 if not fail else 1)
