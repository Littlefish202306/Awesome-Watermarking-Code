"""Track newly released watermarking papers that come with code, globally and by website module.

Pipeline
  1. Query the arXiv API globally and/or per website module (llm_text, image, generative,
     audio, video, model_data, 3d, other) for recent papers mentioning watermark(ing)/fingerprint(ing).
  2. Find a code link: GitHub URL in abstract / comments, otherwise the
     Hugging Face Papers API (``githubRepo`` field).
  3. Deduplicate against curated papers (data/papers/*.yaml by arXiv ID and GitHub slug)
     and existing tracked entries, classify the module, and merge into data/tracked.yaml.

Usage:
    python scripts/track_arxiv.py --days 14 --by-module
    python scripts/track_arxiv.py --days 14 --by-module --modules 3d,audio,image
    python scripts/track_arxiv.py --days 365 --max-results 3000   # backfill
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timedelta, timezone

import requests

sys.path.insert(0, os.path.dirname(__file__))
from common import (CATEGORIES, DATA_DIR, github_slug, known_arxiv_ids,  # noqa: E402
                    load_config, load_papers, load_tracked, save_tracked)

ATOM = "{http://www.w3.org/2005/Atom}"
ARXIV_NS = "{http://arxiv.org/schemas/atom}"
UA = {"User-Agent": "awesome-watermarking-code-bot"}
URL_RE = re.compile(r"https?://github\.com/[\w.-]+/[\w.-]+", re.I)
CATS = ["cs.CR", "cs.CL", "cs.CV", "cs.LG", "cs.AI", "cs.MM", "cs.SD", "eess.AS", "eess.IV",
        "cs.GR", "eess.SP", "cs.IR"]

# Targeted arXiv queries per website module so niche modalities (3D, audio, video, model_data)
# are never drowned out by high-volume LLM/diffusion submissions.
MODULE_ARXIV_QUERIES: dict[str, str] = {
    "llm_text": '(ti:watermark OR ti:watermarking OR ti:fingerprint) AND '
                '(abs:"language model" OR abs:LLM OR abs:text OR abs:token OR abs:"code generation") AND '
                '(cat:cs.CL OR cat:cs.CR OR cat:cs.LG OR cat:cs.AI)',
    "image": '(ti:watermark OR ti:watermarking) AND '
             '(abs:image OR abs:photo OR abs:deepfake OR abs:tamper OR abs:forensic) AND '
             '(cat:cs.CV OR cat:cs.CR OR cat:cs.MM OR cat:eess.IV)',
    "generative": '(ti:watermark OR ti:watermarking) AND '
                  '(abs:diffusion OR abs:"text-to-image" OR abs:generative OR abs:"autoregressive image" OR abs:"flow matching") AND '
                  '(cat:cs.CV OR cat:cs.CR OR cat:cs.LG)',
    "audio": '(ti:watermark OR ti:watermarking OR abs:watermarking) AND '
             '(ti:audio OR ti:speech OR ti:voice OR ti:music OR abs:"audio watermark" OR abs:"speech watermark") AND '
             '(cat:cs.SD OR cat:eess.AS OR cat:cs.CR OR cat:cs.LG)',
    "video": '(ti:watermark OR ti:watermarking OR abs:watermarking) AND '
             '(ti:video OR abs:"video watermark" OR abs:"video diffusion") AND '
             '(cat:cs.CV OR cat:cs.MM OR cat:cs.CR)',
    "model_data": '(ti:watermark OR ti:watermarking OR ti:fingerprint OR ti:fingerprinting) AND '
                  '(abs:"ownership verification" OR abs:"dataset ownership" OR abs:"model ownership" OR '
                  'abs:backdoor OR abs:"intellectual property" OR abs:federated OR abs:"model stealing") AND '
                  '(cat:cs.CR OR cat:cs.LG OR cat:cs.AI OR cat:cs.CV)',
    "3d": '(ti:watermark OR ti:watermarking OR abs:watermarking) AND '
          '(ti:3D OR ti:NeRF OR ti:mesh OR ti:Gaussian OR abs:"3D Gaussian" OR abs:3DGS OR abs:"radiance field" OR abs:"point cloud") AND '
          '(cat:cs.CV OR cat:cs.GR OR cat:cs.CR OR cat:cs.MM)',
    "other": '(ti:watermark OR ti:watermarking) AND '
             '(abs:DCT OR abs:DWT OR abs:frequency OR abs:tabular OR abs:graph OR abs:steganography) AND '
             '(cat:cs.CR OR cat:eess.SP OR cat:eess.IV OR cat:cs.MM)',
}

# keyword rules -> category (first match wins, evaluated on lower-cased title + abstract)
RULES = [
    ("llm_text", r"diffusion language model|\bdllms?\b|masked diffusion lm"),
    ("3d", r"nerf|radiance field|gaussian splatting|3dgs|\b3d (asset|model|scene|mesh|content)|\bmesh(es)?\b|point cloud"),
    ("video", r"\bvideo"),
    ("audio", r"\baudio|speech|voice|music|\bsound"),
    ("model_data", r"dataset (ownership|copyright|protection)|ownership verification|model (ownership|stealing|extraction|fingerprint)|"
                   r"(llm|model) fingerprint|fingerprinting (of )?(large )?(language )?models?|backdoor[- ]based watermark|"
                   r"intellectual property|federated|embedding[- ]as[- ]a[- ]service|\beaas\b|dataset inference|membership"),
    ("generative", r"diffusion|text-to-image|latent (space|noise)|generative (image|model)|autoregressive image|tree-ring|gan\b|stable diffusion|flow matching"),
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


def _query_arxiv_feed(query: str, days: int, max_results: int, label: str = "global") -> list[dict]:
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    out, start, page = [], 0, min(200, max_results)
    while start < max_results:
        for attempt in range(5):
            try:
                r = requests.get("https://export.arxiv.org/api/query", headers=UA, timeout=90, params={
                    "search_query": query, "sortBy": "submittedDate", "sortOrder": "descending",
                    "start": start, "max_results": min(page, max_results - start)})
                if r.status_code == 200 and "<feed" in r.text:
                    break
            except requests.RequestException:
                pass
            time.sleep(5 * (attempt + 1))
        else:
            print(f"  [{label}] arXiv returned nothing at start={start}; stopping")
            break
        root = ET.fromstring(r.text)
        entries = root.findall(f"{ATOM}entry")
        if not entries:
            break
        stop = False
        for e in entries:
            published = e.findtext(f"{ATOM}published") or ""
            if not published:
                continue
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
        print(f"  [{label}] fetched {start + len(entries)} (kept {len(out)})")
        if stop or len(entries) < page:
            break
        start += page
        time.sleep(3)
    return out


def arxiv_search(days: int, max_results: int) -> list[dict]:
    q_terms = "(ti:watermark OR ti:watermarking OR ti:watermarks OR abs:watermarking OR abs:watermark " \
              "OR ti:fingerprinting OR ti:fingerprint)"
    q_cats = "(" + " OR ".join(f"cat:{c}" for c in CATS) + ")"
    query = f"{q_terms} AND {q_cats}"
    return _query_arxiv_feed(query, days=days, max_results=max_results, label="global")


def arxiv_search_by_module(days: int, modules: list[str], per_module_max: int) -> list[dict]:
    by_id: dict[str, dict] = {}
    for mod in modules:
        q = MODULE_ARXIV_QUERIES.get(mod)
        if not q:
            continue
        print(f"[track:{mod}] querying arXiv for last {days} days ...")
        items = _query_arxiv_feed(q, days=days, max_results=per_module_max, label=mod)
        for it in items:
            if it["arxiv"] not in by_id:
                it["_hint_module"] = mod
                by_id[it["arxiv"]] = it
        time.sleep(3)
    return list(by_id.values())


def find_code(item: dict, use_hf: bool) -> tuple[str | None, str | None]:
    for field in ("abstract", "comment"):
        for u in URL_RE.findall(item.get(field, "")):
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


def update_weekly_report(latest_added: list[dict]) -> None:
    report_path = DATA_DIR / "weekly_report.json"
    report = {}
    if report_path.exists():
        try:
            report = json.loads(report_path.read_text(encoding="utf-8"))
        except ValueError:
            report = {}
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    if report.get("date") != today:
        report = {"date": today, "latest": [], "classics_promoted": [], "classics_tracked": []}
    report["latest"] = latest_added
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main() -> int:
    full_cfg = load_config()
    cfg = full_cfg.get("tracker", {})
    auto_cfg = full_cfg.get("auto_update", {})
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=auto_cfg.get("latest_days", cfg.get("days", 14)))
    ap.add_argument("--max-results", type=int, default=cfg.get("max_results", 1000))
    ap.add_argument("--per-module-max", type=int, default=auto_cfg.get("per_module_latest", 80))
    ap.add_argument("--by-module", action="store_true",
                    help="run targeted arXiv queries per website module in addition to global search")
    ap.add_argument("--modules", default="all",
                    help="comma-separated module keys (default: all)")
    ap.add_argument("--no-hf", action="store_true", help="skip Hugging Face Papers lookup")
    ap.add_argument("--max-entries", type=int, default=cfg.get("max_entries", 1500))
    ap.add_argument("--refilter", action="store_true",
                    help="re-check relevance of existing tracked entries (re-fetches abstracts) and exit")
    args = ap.parse_args()

    if args.refilter:
        return refilter()

    papers = load_papers()
    curated_ids = known_arxiv_ids(papers)
    curated_slugs = {s.lower() for p in papers if (s := github_slug(p.get("code")))}
    tracked = {t["arxiv"]: t for t in load_tracked()}

    all_mods = list(auto_cfg.get("modules") or CATEGORIES.keys())
    selected_mods = all_mods if args.modules.strip().lower() == "all" else [
        m.strip() for m in args.modules.split(",") if m.strip() in CATEGORIES
    ]

    by_id: dict[str, dict] = {}
    if args.by_module:
        for it in arxiv_search_by_module(args.days, selected_mods, args.per_module_max):
            by_id[it["arxiv"]] = it
    # Always run global catch-all when searching all modules (or when --by-module is not set)
    if not args.by_module or args.modules.strip().lower() == "all":
        print(f"[track:global] searching arXiv for the last {args.days} days ...")
        for it in arxiv_search(args.days, args.max_results):
            by_id.setdefault(it["arxiv"], it)

    new_items: list[dict] = []
    by_cat_new: Counter = Counter()
    for it in by_id.values():
        if it["arxiv"] in curated_ids or not is_relevant(it):
            continue
        prev = tracked.get(it["arxiv"])
        if prev and prev.get("code"):
            continue
        code, src = find_code(it, use_hf=not args.no_hf)
        if not code:
            continue
        slug = github_slug(code)
        if slug and slug.lower() in curated_slugs:
            continue
        cat = guess_category(it["title"], it["abstract"])
        if args.modules.strip().lower() != "all" and cat not in selected_mods:
            continue
        n = len(it["authors"])
        entry = {
            "arxiv": it["arxiv"],
            "title": it["title"],
            "authors": ", ".join(it["authors"][:3]) + (" et al." if n > 3 else ""),
            "date": it["date"],
            "code": code,
            "code_source": src,
            "category": cat,
            "primary": it["primary"],
            "discovery": "latest",
        }
        tracked[it["arxiv"]] = entry
        if not prev:
            new_items.append({"arxiv": entry["arxiv"], "title": entry["title"],
                              "category": cat, "code": code, "date": entry["date"]})
            by_cat_new[cat] += 1
            print(f"  + [{cat}] {it['title'][:90]}")

    # drop anything that has since been curated
    entries = [t for a, t in tracked.items() if a not in curated_ids]
    entries.sort(key=lambda t: (t["date"], t["arxiv"]), reverse=True)
    save_tracked(entries[: args.max_entries])
    update_weekly_report(new_items)

    breakdown = ", ".join(f"{k}={v}" for k, v in by_cat_new.items()) or "none"
    print(f"[track] {len(new_items)} new latest paper(s) with code ({breakdown}); {len(entries)} tracked in total")
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a") as f:
            f.write(f"new_papers={len(new_items)}\n")
            f.write(f"latest_breakdown={breakdown}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
