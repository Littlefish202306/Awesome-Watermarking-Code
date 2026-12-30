"""Sync conference deadlines from ccf-deadlines (https://github.com/ccfddl/ccf-deadlines, MIT).

Downloads the repository tarball, extracts the venues listed in data/conferences.yaml (`watch`)
and stores the latest cycles in data/conferences_synced.json. The website / README are built from
that file by scripts/build.py, so the build itself never needs network access.

    python scripts/sync_conferences.py
"""
from __future__ import annotations

import io
import json
import os
import sys
import tarfile
from datetime import datetime, timezone

import requests
import yaml

sys.path.insert(0, os.path.dirname(__file__))
from common import DATA_DIR  # noqa: E402

TARBALL = "https://codeload.github.com/ccfddl/ccf-deadlines/tar.gz/refs/heads/main"
OUT = DATA_DIR / "conferences_synced.json"
KEEP = 3  # most recent cycles kept per venue


def main() -> int:
    cfg = yaml.safe_load((DATA_DIR / "conferences.yaml").read_text(encoding="utf-8"))
    wanted = {w["ccfddl"] for w in cfg.get("watch", [])}
    print(f"[conf] downloading ccf-deadlines ({len(wanted)} venues) ...")
    r = requests.get(TARBALL, timeout=120)
    r.raise_for_status()
    found: dict[str, dict] = {}
    with tarfile.open(fileobj=io.BytesIO(r.content), mode="r:gz") as tar:
        for m in tar.getmembers():
            parts = m.name.split("/", 1)  # ccf-deadlines-main/conference/AI/iclr.yml
            if len(parts) < 2 or not parts[1].startswith("conference/"):
                continue
            rel = parts[1][len("conference/"):]
            if rel not in wanted:
                continue
            doc = yaml.safe_load(tar.extractfile(m).read().decode("utf-8")) or []
            v = doc[0] if isinstance(doc, list) else doc
            confs = sorted(v.get("confs") or [], key=lambda c: int(c.get("year", 0)))[-KEEP:]
            found[rel] = {"title": v.get("title"), "description": v.get("description"), "sub": v.get("sub"),
                          "ccf": (v.get("rank") or {}).get("ccf", "N"), "dblp": v.get("dblp"), "confs": confs}
    missing = sorted(wanted - set(found))
    if missing:
        print("  ! not found in ccf-deadlines:", ", ".join(missing))
    OUT.write_text(json.dumps({"synced": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                               "source": "https://github.com/ccfddl/ccf-deadlines", "venues": found},
                              ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    print(f"[conf] synced {len(found)} venues -> {OUT.relative_to(DATA_DIR.parent)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
