"""Download video cover images into docs/assets/videos/<id>.jpg (bilibili covers can't be hot-linked reliably).

    python scripts/fetch_covers.py
"""
from __future__ import annotations

import os
import sys

import requests
import yaml

sys.path.insert(0, os.path.dirname(__file__))
from common import ROOT  # noqa: E402

OUT = ROOT / "docs" / "assets" / "videos"
UA = {"User-Agent": "Mozilla/5.0 (awesome-watermarking-code cover fetcher)"}


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    vids = (yaml.safe_load((ROOT / "data" / "videos.yaml").read_text(encoding="utf-8")) or {}).get("entries") or []
    n = 0
    for v in vids:
        url, dst = v.get("cover"), OUT / f"{v['id']}.jpg"
        if not url or dst.exists():
            continue
        # bilibili image CDN supports on-the-fly resizing
        src = url + "@640w_360h_1c.jpg" if "hdslb.com" in url else url
        try:
            r = requests.get(src, headers=UA, timeout=30)
            r.raise_for_status()
            dst.write_bytes(r.content)
            n += 1
            print(f"  + {dst.name} ({len(r.content) // 1024} KB)")
        except requests.RequestException as e:
            print(f"  ! {v['id']}: {e}")
    print(f"[covers] downloaded {n}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
