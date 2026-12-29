"""Track newly released watermarking papers that come with code.

Pipeline
  1. Query the arXiv API for recent papers mentioning watermark(ing)/fingerprint(ing)
     in title/abstract within relevant CS/EESS categories.
  2. Find a code link: GitHub URL in abstract / comments, otherwise the
     Hugging Face Papers API (``githubRepo`` field).
  3. Drop papers already curated in data/papers/*.yaml, guess the category,
     and merge into data/tracked.yaml (newest first).

Usage:
    python scripts/track_arxiv.py --days 14
    python scripts/track_arxiv.py --days 365 --max-results 3000   # backfill
"""
from __future__ import annotations

import argparse
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone

import requests

sys.path.insert(0, os.path.dirname(__file__))
from common import (github_slug, known_arxiv_ids, load_config, load_papers,  # noqa: E402
                    load_tracked, save_tracked)

ATOM = "{http://www.w3.org/2005/Atom}"
ARXIV_NS = "{http://arxiv.org/schemas/atom}"
UA = {"User-Agent": "awesome-watermarking-code-bot"}
URL_RE = re.compile(r"https?://github\.com/[\w.-]+/[\w.-]+", re.I)
CATS = ["cs.CR", "cs.CL", "cs.CV", "cs.LG", "cs.AI", "cs.MM", "cs.SD", "eess.AS", "eess.IV",
        "cs.GR", "eess.SP", "cs.IR"]

# keyword rules -> category (first match wins, evaluated on lower-cased title + abstract)
RULES = [
    ("llm_text", r"diffusion language model|\bdllms?\b|masked diffusion lm"),
    ("3d", r"nerf|radiance field|gaussian splatting|3dgs|\b3d (asset|model|scene|mesh|content)|\bmesh(es)?\b|point cloud"),
    ("video", r"\bvideo"),
    ("audio", r"\baudio|speech|voice|music|\bsound"),
    ("model_data", r"dataset (ownership|copyright|protection)|ownership verification|model (ownership|stealing|extraction|fingerprint)|"
                   r"(llm|model) fingerprint|fingerprinting (of )?(large )?(language )?models?|backdoor[- ]based watermark|"
                   r"intellectual property|federated|embedding[- ]as[- ]a[- ]service|\beaas\b|dataset inference|membership"),
    ("generative", r"diffusion|text-to-image|latent (space|noise)|generative (image|model)|autoregressive image|tree-ring|gan\b|stable diffusion"),
    ("llm_text", r"language model|\bllms?\b|\btext\b|token|code generation|coding agent|llm agent|machine-generated text|ai-generated text|\bnlp\b"),
    ("image", r"\bimage|photo|visual|picture"),
    ("other", r"."),
]
EXCLUDE = re.compile(r"watermark(ed)? (region|removal network for document)|visible watermark removal", re.I)


def guess_category(title: str, abstract: str) -> str:
    text = f"{title} {title} {abstract}".lower()
    # title has priority
    for cat, pat in RULES[:-1]:
        if re.search(pat, title.lower()):
            return cat
    for cat, pat in RULES:
        if re.search(pat, text):
            return cat
    return "other"


def arxiv_search(days: int, max_results: int) -> list[dict]:
    q_terms = "(ti:watermark OR ti:watermarking OR ti:watermarks OR abs:watermarking OR abs:watermark " \
              "OR ti:fingerprinting OR ti:fingerprint)"
    q_cats = "(" + " OR ".join(f"cat:{c}" for c in CATS) + ")"
    query = f"{q_terms} AND {q_cats}"
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    out, start, page = [], 0, 200
    while start < max_results:
        for attempt in range(5):
            try:
                r = requests.get("https://export.arxiv.org/api/query", headers=UA, timeout=90, params={
                    "search_query": query, "sortBy": "submittedDate", "sortOrder": "descending",
                    "start": start, "max_results": page})
                if r.status_code == 200 and "<entry>" in r.text:
                    break
            except requests.RequestException:
                pass
            time.sleep(5 * (attempt + 1))
        else:
            print(f"  arXiv returned nothing at start={start}; stopping")
            break
        root = ET.fromstring(r.text)
        entries = root.findall(f"{ATOM}entry")
        stop = False
        for e in entries:
            published = e.findtext(f"{ATOM}published") or ""
            dt = datetime.fromisoformat(published.replace("Z", "+00:00"))
            if dt < cutoff:
                stop = True
                break
            aid = re.sub(r"v\d+$", "", (e.findtext(f"{ATOM}id") or "").rsplit("/abs/", 1)[-1])
            out.append({
                "arxiv": aid,
                "title": " ".join((e.findtext(f"{ATOM}title") or "").split()),
                "abstract": " ".join((e.findtext(f"{ATOM}summary") or "").split()),
                "comment": " ".join((e.findtext(f"{ARXIV_NS}comment") or "").split()),
                "authors": [a.findtext(f"{ATOM}name") for a in e.findall(f"{ATOM}author")],
                "date": published[:10],
                "primary": (e.find(f"{ARXIV_NS}primary_category").get("term")
                            if e.find(f"{ARXIV_NS}primary_category") is not None else ""),
            })
        print(f"  fetched {start + len(entries)} (kept {len(out)})")
        if stop or len(entries) < page:
            break
        start += page
        time.sleep(3)
    return out


def find_code(item: dict, use_hf: bool) -> tuple[str | None, str | None]:
    for field in ("abstract", "comment"):
        for u in URL_RE.findall(item[field]):
            u = u.rstrip(".,;)")
            if s := github_slug(u):
                return f"https://github.com/{s}", field
    if use_hf:
        try:
            r = requests.get(f"https://huggingface.co/api/papers/{item['arxiv']}", headers=UA, timeout=20)
            if r.status_code == 200:
                gh = r.json().get("githubRepo")
                if gh and (s := github_slug(gh)):
                    return f"https://github.com/{s}", "huggingface"
        except (requests.RequestException, ValueError):
            pass
        time.sleep(0.3)
    return None, None


def is_relevant(item: dict) -> bool:
    """Watermarking must be a main topic, not a passing mention."""
    title, abstract = item["title"].lower(), item["abstract"].lower()
    text = title + " " + abstract
    if EXCLUDE.search(text):
        return False
    if "watermark" in title or abstract.count("watermark") >= 2:
        return True
    # fingerprinting only counts when it is about model / content ownership
    return bool(re.search(r"fingerprint", title) and
                re.search(r"ownership|copyright|provenance|attribution|intellectual property|stolen|theft|"
                          r"unauthori[sz]ed|model reuse|lineage|protect", text))


def fetch_abstracts(ids: list[str]) -> dict[str, dict]:
    out = {}
    for i in range(0, len(ids), 100):
        chunk = ids[i:i + 100]
        for attempt in range(5):
            try:
                r = requests.get("https://export.arxiv.org/api/query", headers=UA, timeout=90,
                                 params={"id_list": ",".join(chunk), "max_results": len(chunk)})
                if r.status_code == 200:
                    break
            except requests.RequestException:
                pass
            time.sleep(5 * (attempt + 1))
        for e in ET.fromstring(r.text).findall(f"{ATOM}entry"):
            aid = re.sub(r"v\d+$", "", (e.findtext(f"{ATOM}id") or "").rsplit("/abs/", 1)[-1])
            out[aid] = {"title": " ".join((e.findtext(f"{ATOM}title") or "").split()),
                        "abstract": " ".join((e.findtext(f"{ATOM}summary") or "").split())}
        time.sleep(3)
    return out


def refilter() -> int:
    tracked = load_tracked()
    info = fetch_abstracts([t["arxiv"] for t in tracked])
    keep, dropped = [], []
    for t in tracked:
        it = info.get(t["arxiv"])
        if it is None or is_relevant(it):
            if it is not None:
                t["category"] = guess_category(it["title"], it["abstract"])
            keep.append(t)
        else:
            dropped.append(t["title"])
    save_tracked(keep)
    print(f"[refilter] kept {len(keep)}, dropped {len(dropped)}")
    for d in dropped:
        print("  -", d[:100])
    return 0


def main() -> int:
    cfg = load_config().get("tracker", {})
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=cfg.get("days", 14))
    ap.add_argument("--max-results", type=int, default=cfg.get("max_results", 1000))
    ap.add_argument("--no-hf", action="store_true", help="skip Hugging Face Papers lookup")
    ap.add_argument("--max-entries", type=int, default=cfg.get("max_entries", 1000))
    ap.add_argument("--refilter", action="store_true",
                    help="re-check relevance of existing tracked entries (re-fetches abstracts) and exit")
    args = ap.parse_args()

    if args.refilter:
        return refilter()

    curated = known_arxiv_ids(load_papers())
    tracked = {t["arxiv"]: t for t in load_tracked()}
    print(f"[track] searching arXiv for the last {args.days} days ...")
    items = arxiv_search(args.days, args.max_results)

    new = 0
    for it in items:
        if it["arxiv"] in curated or not is_relevant(it):
            continue
        prev = tracked.get(it["arxiv"])
        if prev and prev.get("code"):
            continue
        code, src = find_code(it, use_hf=not args.no_hf)
        if not code:
            continue
        n = len(it["authors"])
        tracked[it["arxiv"]] = {
            "arxiv": it["arxiv"],
            "title": it["title"],
            "authors": ", ".join(it["authors"][:3]) + (" et al." if n > 3 else ""),
            "date": it["date"],
            "code": code,
            "code_source": src,
            "category": guess_category(it["title"], it["abstract"]),
            "primary": it["primary"],
        }
        if not prev:
            new += 1
            print(f"  + [{tracked[it['arxiv']]['category']}] {it['title'][:90]}")

    # drop anything that has since been curated
    entries = [t for a, t in tracked.items() if a not in curated]
    entries.sort(key=lambda t: (t["date"], t["arxiv"]), reverse=True)
    save_tracked(entries[: args.max_entries])
    print(f"[track] {new} new paper(s) with code; {len(entries)} tracked in total")
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a") as f:
            f.write(f"new_papers={new}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
