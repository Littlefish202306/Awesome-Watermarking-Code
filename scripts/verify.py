"""Verify curated entries and refresh cached metadata (data/meta.json).

* arXiv: fetches title / authors / date and warns when the YAML title differs.
* GitHub: checks the code repo exists; with GITHUB_TOKEN also caches stars,
  last push, archived flag, license and language.

Usage:
    python scripts/verify.py            # verify everything, update meta.json
    python scripts/verify.py --strict   # non-zero exit on dead links / mismatches
"""
from __future__ import annotations

import argparse
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

import requests

sys.path.insert(0, os.path.dirname(__file__))
from common import github_slug, load_meta, load_papers, load_tracked, save_meta  # noqa: E402

ATOM = "{http://www.w3.org/2005/Atom}"
UA = {"User-Agent": "awesome-watermarking-code-bot (+https://github.com)"}


def norm(s: str) -> str:
    s = re.sub(r"[\[(]\s*extended version\s*[\])]", "", s, flags=re.I)
    return re.sub(r"[^a-z0-9]", "", s.lower())


def fetch_arxiv(ids: list[str]) -> dict:
    out = {}
    for i in range(0, len(ids), 50):
        chunk = ids[i:i + 50]
        for attempt in range(4):
            r = requests.get("https://export.arxiv.org/api/query",
                             params={"id_list": ",".join(chunk), "max_results": len(chunk)},
                             headers=UA, timeout=60)
            if r.status_code == 200:
                break
            time.sleep(5 * (attempt + 1))
        r.raise_for_status()
        root = ET.fromstring(r.text)
        for e in root.findall(f"{ATOM}entry"):
            aid = e.findtext(f"{ATOM}id", "").rsplit("/", 1)[-1]
            aid = re.sub(r"v\d+$", "", aid)
            title = " ".join((e.findtext(f"{ATOM}title") or "").split())
            if not title or title == "Error":
                continue
            authors = [a.findtext(f"{ATOM}name") for a in e.findall(f"{ATOM}author")]
            out[aid] = {"title": title, "authors": authors[:6], "n_authors": len(authors),
                        "published": (e.findtext(f"{ATOM}published") or "")[:10]}
        time.sleep(3)  # arXiv API etiquette
    return out


def check_repo(slug: str, token: str | None) -> dict:
    if token:
        r = requests.get(f"https://api.github.com/repos/{slug}",
                         headers={**UA, "Authorization": f"Bearer {token}",
                                  "Accept": "application/vnd.github+json"}, timeout=30)
        if r.status_code == 200:
            j = r.json()
            return {"ok": True, "stars": j.get("stargazers_count"), "pushed_at": (j.get("pushed_at") or "")[:10],
                    "archived": j.get("archived"), "license": (j.get("license") or {}).get("spdx_id"),
                    "language": j.get("language"), "full_name": j.get("full_name")}
        return {"ok": False, "status": r.status_code}
    r = requests.head(f"https://github.com/{slug}", headers=UA, timeout=30, allow_redirects=True)
    if r.status_code == 429:
        time.sleep(10)
        r = requests.head(f"https://github.com/{slug}", headers=UA, timeout=30, allow_redirects=True)
    res = {"ok": r.status_code == 200, "status": r.status_code}
    moved = github_slug(r.url)
    if res["ok"] and moved and moved.lower() != slug.lower():
        res["full_name"] = moved
    return res


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--skip-github", action="store_true")
    ap.add_argument("--skip-arxiv", action="store_true")
    ap.add_argument("--include-tracked", action="store_true", help="also refresh stars of tracked repos")
    args = ap.parse_args()

    papers = load_papers()
    meta = load_meta()
    problems: list[str] = []
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")

    if not args.skip_arxiv:
        ids = sorted({p["arxiv"] for p in papers if p.get("arxiv")})
        print(f"[arXiv] fetching {len(ids)} records ...")
        got = fetch_arxiv(ids)
        meta.setdefault("arxiv", {}).update(got)
        for p in papers:
            a = p.get("arxiv")
            if not a:
                continue
            if a not in got:
                problems.append(f"arXiv id not found: {a} ({p['title']})")
            elif norm(got[a]["title"]) != norm(p["title"]):
                problems.append(f"title mismatch {a}:\n      yaml : {p['title']}\n      arXiv: {got[a]['title']}")

    if not args.skip_github:
        slugs = sorted({s for p in papers if (s := github_slug(p["code"]))})
        if args.include_tracked:
            slugs = sorted(set(slugs) | {s for t in load_tracked() if (s := github_slug(t.get("code")))})
        print(f"[GitHub] checking {len(slugs)} repos (token={'yes' if token else 'no'}) ...")
        repos = meta.setdefault("repos", {})
        for s in slugs:
            try:
                res = check_repo(s, token)
            except requests.RequestException as e:
                # transient network error: keep the previous record instead of marking the repo dead
                print(f"  network error for {s}: {str(e)[:60]}")
                continue
            res["checked"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
            prev = repos.get(s, {})
            if not token:  # keep previously cached stars when checking without token
                for k in ("stars", "pushed_at", "archived", "license", "language"):
                    if k in prev:
                        res.setdefault(k, prev[k])
            repos[s] = res
            if not res["ok"]:
                problems.append(f"dead repo: https://github.com/{s} (status {res.get('status')})")
            elif res.get("full_name") and res["full_name"].lower() != s.lower():
                problems.append(f"repo moved: {s} -> {res['full_name']}")
            time.sleep(0.2 if token else 0.7)

    save_meta(meta)
    print(f"\n{len(problems)} problem(s)")
    for pr in problems:
        print("  -", pr)
    return 1 if (args.strict and problems) else 0


if __name__ == "__main__":
    sys.exit(main())
