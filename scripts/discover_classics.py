"""Weekly discovery of past high-quality watermarking papers with code, by website module.

Pipeline (per website module: llm_text, image, generative, audio, video, model_data, 3d, other)
  1. GitHub Repository Search API: searches high-star watermarking repositories per module,
     inspects repo metadata & README for an arXiv ID, venue, and framework, then verifies
     the paper via the arXiv API and relevance filter.
  2. OpenAlex High-Citation API: searches highly cited historical watermarking papers
     (2018-2026) per module, resolves arXiv IDs, and locates official GitHub code links
     via arXiv abstract/comments or Hugging Face Papers API.
  3. Quality & Deduplication Gate: drops already-curated / already-tracked papers (by arXiv
     ID, GitHub repo slug, or normalized title), verifies the GitHub repo is live and
     non-archived, and selects up to ``--per-module`` top-ranked papers per module.
  4. Smart Routing:
     - High-confidence classics (high stars, or detected top venue + solid stars) can be
       auto-promoted directly into ``data/papers/<module>.yaml`` (validated via schema check).
     - Other quality historical papers are merged into ``data/tracked.yaml`` with
       ``discovery: classic`` so they appear immediately on the site & TRACKED.md.
  5. Writes ``data/weekly_report.json`` and optional Markdown summary for GitHub Issues /
     Job Summary.

Usage:
    python scripts/discover_classics.py --per-module 3
    python scripts/discover_classics.py --modules 3d,audio --per-module 2 --dry-run
    python scripts/discover_classics.py --per-module 3 --no-promote
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timezone

import requests
import yaml

sys.path.insert(0, os.path.dirname(__file__))
from common import (CATEGORIES, DATA_DIR, PAPER_DIR, github_slug,  # noqa: E402
                    known_arxiv_ids, load_config, load_meta, load_papers,
                    load_tracked, save_meta, save_tracked)
from track_arxiv import MODULE_ARXIV_QUERIES, find_code, guess_category, is_relevant  # noqa: E402

ATOM = "{http://www.w3.org/2005/Atom}"
ARXIV_NS = "{http://arxiv.org/schemas/atom}"
UA = {"User-Agent": "awesome-watermarking-code-bot (+https://github.com)"}

ARXIV_URL_RE = re.compile(r"arxiv\.org/(?:abs|pdf|html)/(\d{4}\.\d{4,5})(?:v\d+)?", re.I)
ARXIV_ID_RE = re.compile(r"\barXiv[:\s]+(\d{4}\.\d{4,5})(?:v\d+)?", re.I)

NICHE_MODULES = {"audio", "video", "3d", "other"}

# Per-module GitHub Search queries (stars filter appended dynamically)
GITHUB_MODULE_QUERIES: dict[str, list[str]] = {
    "llm_text": [
        'watermark llm OR "language model" in:name,description,readme',
        'watermark text generation OR token in:name,description,readme',
    ],
    "image": [
        'image watermark deep learning OR robust OR forensics in:name,description,readme',
        'watermarking image pytorch OR tensorflow in:name,description,readme',
    ],
    "generative": [
        'watermark diffusion OR "stable diffusion" OR generative in:name,description,readme',
        'watermarking "text-to-image" OR autoregressive in:name,description,readme',
    ],
    "audio": [
        'audio watermark OR "speech watermark" in:name,description,readme',
        'watermarking voice OR music OR neural audio in:name,description,readme',
    ],
    "video": [
        'video watermark OR "video watermarking" in:name,description,readme',
    ],
    "model_data": [
        'model watermark OR "dataset watermark" OR "ownership verification" in:name,description,readme',
        'fingerprinting "language model" OR "deep neural" ownership in:name,description,readme',
    ],
    "3d": [
        'watermark 3d OR nerf OR "gaussian splatting" OR 3dgs OR mesh in:name,description,readme',
    ],
    "other": [
        'digital watermark OR steganography dct OR dwt OR graph OR tabular in:name,description,readme',
    ],
}

# Per-module OpenAlex keyword queries for highly cited historical papers
OPENALEX_MODULE_QUERIES: dict[str, str] = {
    "llm_text": "watermark large language model text",
    "image": "robust deep image watermarking",
    "generative": "diffusion model watermarking generative image",
    "audio": "neural audio speech watermarking",
    "video": "deep video watermarking",
    "model_data": "neural network model ownership watermarking dataset fingerprinting",
    "3d": "3D watermarking NeRF gaussian splatting mesh",
    "other": "digital watermarking frequency domain graph tabular",
}

# Canonical top venue detection patterns (checked against arXiv comment + README)
VENUE_PATTERNS: list[tuple[str, str]] = [
    (r"\bCVPR\b", "CVPR"),
    (r"\bICCV\b", "ICCV"),
    (r"\bECCV\b", "ECCV"),
    (r"\bNeurIPS\b|\bNIPS\b", "NeurIPS"),
    (r"\bICLR\b", "ICLR"),
    (r"\bICML\b", "ICML"),
    (r"\bACL\b(?!\s*Anthology)", "ACL"),
    (r"\bEMNLP\b", "EMNLP"),
    (r"\bNAACL\b", "NAACL"),
    (r"\bAAAI\b", "AAAI"),
    (r"\bIJCAI\b", "IJCAI"),
    (r"\bACM\s*MM\b|\bMM['’]?\s*20\d\d\b", "ACM MM"),
    (r"\bIEEE\s*S&P\b|\bOakland\b", "IEEE S&P"),
    (r"\bACM\s*CCS\b|\bCCS\s*20\d\d\b", "CCS"),
    (r"\bUSENIX\s*Security\b", "USENIX Security"),
    (r"\bNDSS\b", "NDSS"),
    (r"\bICASSP\b", "ICASSP"),
    (r"\bInterSpeech\b", "InterSpeech"),
    (r"\bWACV\b", "WACV"),
    (r"\bICIP\b", "ICIP"),
    (r"\bICME\b", "ICME"),
    (r"\bTIFS\b|Information Forensics and Security", "IEEE TIFS"),
    (r"\bTPAMI\b", "IEEE TPAMI"),
    (r"\bSIGGRAPH\b", "SIGGRAPH"),
    (r"\bSaTML\b", "SaTML"),
]

DEFAULT_TYPE_BY_CAT = {
    "llm_text": "Decoding-time",
    "image": "Encoder-decoder (post-hoc)",
    "generative": "Diffusion / generative",
    "audio": "Audio watermarking",
    "video": "Video watermarking",
    "model_data": "Model / dataset ownership",
    "3d": "3D watermarking",
    "other": "Other",
}


def norm_title(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", (s or "").lower())


def detect_venue(text: str) -> str:
    for pat, label in VENUE_PATTERNS:
        if re.search(pat, text, re.I):
            return label
    return ""


def detect_framework(text: str, language: str = "") -> str:
    low = (text or "").lower()
    if "pytorch" in low or "torch" in low:
        return "PyTorch"
    if "tensorflow" in low or "keras" in low:
        return "TensorFlow"
    if "jax" in low or "flax" in low:
        return "JAX"
    if (language or "").lower() == "python":
        return "PyTorch"
    return language or ""


def infer_method_type(cat: str, title: str, abstract: str) -> str:
    txt = f"{title} {abstract}".lower()
    if re.search(r"\bbenchmark\b|\btoolkit\b|\blibrary\b|\bframework\b|\bsurvey\b", title.lower()):
        return "Toolkit / benchmark"
    if re.search(r"\battack\b|\bremov(al|ing|able)\b|\bspoof(ing)?\b|\bforg(ery|ing)\b|\bevasion\b|\bstealing\b|\bbreak(s|ing)?\b", title.lower()):
        return "Attack"
    if cat == "3d":
        if re.search(r"gaussian|3dgs", txt):
            return "3D Gaussian Splatting"
        if re.search(r"nerf|radiance field", txt):
            return "NeRF"
        if re.search(r"mesh|point cloud", txt):
            return "Mesh / point cloud"
    if cat == "image" and re.search(r"deepfake|tamper|forensic|localization", txt):
        return "Proactive forensics"
    if cat == "generative":
        if re.search(r"initial noise|tree-ring|gaussian shading|inversion", txt):
            return "Initial-noise / latent"
        if re.search(r"fine-tun|lora|adapter|weight", txt):
            return "Fine-tuning / in-generation"
    return DEFAULT_TYPE_BY_CAT.get(cat, "Other")


def gh_headers(token: str | None) -> dict[str, str]:
    h = {**UA, "Accept": "application/vnd.github+json"}
    if token:
        h["Authorization"] = f"Bearer {token}"
    return h


def fetch_arxiv_batch(ids: list[str]) -> dict[str, dict]:
    out: dict[str, dict] = {}
    ids = [i for i in dict.fromkeys(ids) if i]
    for i in range(0, len(ids), 40):
        chunk = ids[i:i + 40]
        for attempt in range(4):
            try:
                r = requests.get("https://export.arxiv.org/api/query", headers=UA, timeout=60,
                                 params={"id_list": ",".join(chunk), "max_results": len(chunk)})
                if r.status_code == 200 and "<feed" in r.text:
                    break
            except requests.RequestException:
                pass
            time.sleep(4 * (attempt + 1))
        else:
            continue
        root = ET.fromstring(r.text)
        for e in root.findall(f"{ATOM}entry"):
            aid = re.sub(r"v\d+$", "", (e.findtext(f"{ATOM}id") or "").rsplit("/abs/", 1)[-1])
            title = " ".join((e.findtext(f"{ATOM}title") or "").split())
            if not title or title == "Error":
                continue
            authors = [a.findtext(f"{ATOM}name") for a in e.findall(f"{ATOM}author")]
            out[aid] = {
                "arxiv": aid,
                "title": title,
                "abstract": " ".join((e.findtext(f"{ATOM}summary") or "").split()),
                "comment": " ".join((e.findtext(f"{ARXIV_NS}comment") or "").split()),
                "authors": authors,
                "date": (e.findtext(f"{ATOM}published") or "")[:10],
                "primary": (e.find(f"{ARXIV_NS}primary_category").get("term")
                            if e.find(f"{ARXIV_NS}primary_category") is not None else ""),
            }
        time.sleep(3)
    return out


def fetch_repo_readme(slug: str, token: str | None) -> str:
    try:
        r = requests.get(f"https://api.github.com/repos/{slug}/readme", headers=gh_headers(token), timeout=20)
        if r.status_code == 200:
            content = r.json().get("content", "")
            if content:
                return base64.b64decode(content).decode("utf-8", errors="ignore")[:12000]
    except (requests.RequestException, ValueError):
        pass
    return ""


def fetch_repo_info(slug: str, token: str | None) -> dict | None:
    try:
        r = requests.get(f"https://api.github.com/repos/{slug}", headers=gh_headers(token), timeout=20)
        if r.status_code == 200:
            j = r.json()
            return {
                "ok": True,
                "stars": j.get("stargazers_count", 0),
                "pushed_at": (j.get("pushed_at") or "")[:10],
                "archived": bool(j.get("archived")),
                "license": (j.get("license") or {}).get("spdx_id"),
                "language": j.get("language") or "",
                "full_name": j.get("full_name") or slug,
                "description": j.get("description") or "",
            }
    except (requests.RequestException, ValueError):
        pass
    return None


def extract_arxiv_id(text: str) -> str | None:
    if not text:
        return None
    for rx in (ARXIV_URL_RE, ARXIV_ID_RE):
        m = rx.search(text)
        if m:
            return m.group(1)
    return None


def search_github_classics(mod: str, min_stars: int, seen_slugs: set[str],
                           token: str | None, max_repos: int = 20) -> list[dict]:
    """Find high-star GitHub repos for a module that link to an arXiv paper."""
    candidates: list[dict] = []
    local_seen: set[str] = set()
    for q_base in GITHUB_MODULE_QUERIES.get(mod, []):
        q = f"{q_base} stars:>={min_stars} archived:false"
        try:
            r = requests.get("https://api.github.com/search/repositories",
                             headers=gh_headers(token), timeout=30,
                             params={"q": q, "sort": "stars", "order": "desc", "per_page": min(30, max_repos)})
            if r.status_code == 403:
                print(f"  [gh:{mod}] rate-limited (403); pausing/skipping")
                break
            if r.status_code != 200:
                continue
            items = r.json().get("items") or []
        except (requests.RequestException, ValueError):
            continue

        for repo in items:
            slug = (repo.get("full_name") or "").strip()
            if not slug or slug.lower() in seen_slugs or slug.lower() in local_seen:
                continue
            if repo.get("archived") or repo.get("fork"):
                continue
            desc = repo.get("description") or ""
            # Skip awesome-lists or pure collection repos
            if re.search(r"\bawesome\b|paper[- ]?list|reading[- ]?list|curated list",
                         f"{slug} {desc}", re.I):
                continue
            local_seen.add(slug.lower())
            readme = fetch_repo_readme(slug, token)
            aid = extract_arxiv_id(desc + "\n" + readme)
            if not aid:
                time.sleep(0.25 if token else 0.8)
                continue
            candidates.append({
                "arxiv": aid,
                "code": f"https://github.com/{slug}",
                "slug": slug,
                "stars": int(repo.get("stargazers_count") or 0),
                "pushed_at": (repo.get("pushed_at") or "")[:10],
                "archived": False,
                "license": (repo.get("license") or {}).get("spdx_id"),
                "language": repo.get("language") or "",
                "readme_snippet": (desc + "\n" + readme[:3000]),
                "citations": 0,
                "source": "github_search",
                "hint_module": mod,
            })
            time.sleep(0.25 if token else 0.8)
            if len(candidates) >= max_repos:
                break
        time.sleep(1.5 if token else 3.0)
    return candidates


def search_openalex_classics(mod: str, min_citations: int, seen_ids: set[str],
                             use_hf: bool, max_works: int = 25) -> list[dict]:
    """Find highly cited historical watermarking papers on OpenAlex with arXiv IDs."""
    q = OPENALEX_MODULE_QUERIES.get(mod)
    if not q:
        return []
    candidates: list[dict] = []
    try:
        r = requests.get("https://api.openalex.org/works", headers=UA, timeout=30, params={
            "search": q,
            "filter": f"publication_year:2018-2026,cited_by_count:>{max(5, min_citations - 1)}",
            "sort": "cited_by_count:desc",
            "per-page": max_works,
        })
        if r.status_code != 200:
            return []
        works = r.json().get("results") or []
    except (requests.RequestException, ValueError):
        return []

    arxiv_ids: dict[str, dict] = {}
    for w in works:
        cites = int(w.get("cited_by_count") or 0)
        aid = None
        for loc in [w.get("primary_location") or {}] + (w.get("locations") or []):
            for field in ("landing_page_url", "pdf_url"):
                aid = extract_arxiv_id(loc.get(field) or "")
                if aid:
                    break
            if aid:
                break
        if not aid:
            doi = (w.get("doi") or "")
            m = re.search(r"10\.48550/arxiv\.(\d{4}\.\d{4,5})", doi, re.I)
            if m:
                aid = m.group(1)
        if not aid or aid in seen_ids or aid in arxiv_ids:
            continue
        venue = ""
        src = ((w.get("primary_location") or {}).get("source") or {}).get("display_name") or ""
        venue = detect_venue(src)
        arxiv_ids[aid] = {"citations": cites, "openalex_venue": venue}

    if not arxiv_ids:
        return []

    meta_map = fetch_arxiv_batch(list(arxiv_ids.keys()))
    for aid, info in meta_map.items():
        if not is_relevant(info):
            continue
        code, src = find_code(info, use_hf=use_hf)
        if not code:
            continue
        slug = github_slug(code)
        if not slug:
            continue
        oa = arxiv_ids[aid]
        candidates.append({
            "arxiv": aid,
            "code": code,
            "slug": slug,
            "stars": None,
            "citations": oa["citations"],
            "openalex_venue": oa["openalex_venue"],
            "source": f"openalex+{src}",
            "hint_module": mod,
            "arxiv_info": info,
        })
    return candidates


def search_arxiv_historical_classics(mod: str, seen_ids: set[str], use_hf: bool,
                                     max_results: int = 40) -> list[dict]:
    """Fallback/supplement: query arXiv by relevance for classic papers with code in this module."""
    q = MODULE_ARXIV_QUERIES.get(mod)
    if not q:
        return []
    candidates: list[dict] = []
    try:
        r = requests.get("https://export.arxiv.org/api/query", headers=UA, timeout=60, params={
            "search_query": q, "sortBy": "relevance", "sortOrder": "descending",
            "start": 0, "max_results": max_results,
        })
        if r.status_code != 200 or "<feed" not in r.text:
            return []
    except requests.RequestException:
        return []
    root = ET.fromstring(r.text)
    for e in root.findall(f"{ATOM}entry"):
        aid = re.sub(r"v\d+$", "", (e.findtext(f"{ATOM}id") or "").rsplit("/abs/", 1)[-1])
        if not aid or aid in seen_ids:
            continue
        info = {
            "arxiv": aid,
            "title": " ".join((e.findtext(f"{ATOM}title") or "").split()),
            "abstract": " ".join((e.findtext(f"{ATOM}summary") or "").split()),
            "comment": " ".join((e.findtext(f"{ARXIV_NS}comment") or "").split()),
            "authors": [a.findtext(f"{ATOM}name") for a in e.findall(f"{ATOM}author")],
            "date": (e.findtext(f"{ATOM}published") or "")[:10],
            "primary": (e.find(f"{ARXIV_NS}primary_category").get("term")
                        if e.find(f"{ARXIV_NS}primary_category") is not None else ""),
        }
        if not is_relevant(info):
            continue
        code, src = find_code(info, use_hf=use_hf)
        if not code:
            continue
        slug = github_slug(code)
        if not slug:
            continue
        candidates.append({
            "arxiv": aid,
            "code": code,
            "slug": slug,
            "stars": None,
            "citations": 0,
            "source": f"arxiv_hist+{src}",
            "hint_module": mod,
            "arxiv_info": info,
        })
    time.sleep(3)
    return candidates


def append_to_curated_yaml(mod: str, entry: dict) -> bool:
    """Safely append a validated entry to data/papers/<mod>.yaml, rolling back on schema error."""
    path = PAPER_DIR / f"{mod}.yaml"
    if not path.exists():
        return False
    original = path.read_text(encoding="utf-8")
    doc = yaml.safe_load(original) or {"category": mod, "entries": []}
    doc.setdefault("entries", []).append(entry)
    path.write_text(yaml.safe_dump(doc, allow_unicode=True, sort_keys=False, width=1000), encoding="utf-8")
    try:
        load_papers(validate=True)
        return True
    except SystemExit as e:
        print(f"  ! rollback {mod}.yaml due to validation error: {e}")
        path.write_text(original, encoding="utf-8")
        return False


def update_weekly_report(promoted: list[dict], tracked_classics: list[dict],
                         summary_md_path: str | None) -> None:
    report_path = DATA_DIR / "weekly_report.json"
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    report = {"date": today, "latest": [], "classics_promoted": [], "classics_tracked": []}
    if report_path.exists():
        try:
            prev = json.loads(report_path.read_text(encoding="utf-8"))
            if prev.get("date") == today:
                report = prev
        except ValueError:
            pass
    report["classics_promoted"] = promoted
    report["classics_tracked"] = tracked_classics
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Render concise Markdown report grouped by website module
    lines = [f"## 📅 Weekly Module Auto-Update ({today})", ""]
    latest = report.get("latest") or []
    lines.append(
        f"- **最新论文（arXiv + HF）**: `{len(latest)}` 篇\n"
        f"- **往期高星/高引精选自动入库**: `{len(promoted)}` 篇\n"
        f"- **往期有代码候选（进入追踪池）**: `{len(tracked_classics)}` 篇\n"
    )
    for mod, info in CATEGORIES.items():
        m_lat = [x for x in latest if x.get("category") == mod]
        m_pro = [x for x in promoted if x.get("category") == mod]
        m_trk = [x for x in tracked_classics if x.get("category") == mod]
        if not (m_lat or m_pro or m_trk):
            continue
        lines.append(f"### {info['icon']} {info['zh']} (`{mod}`)")
        for x in m_pro:
            v = f" · {x['venue']}" if x.get("venue") else ""
            lines.append(f"- ⭐ **[精选自动入库]** [{x['title']}](https://arxiv.org/abs/{x['arxiv']}) "
                         f"({x.get('year', '')}{v}, ★{x.get('stars', 0)}) — [code]({x['code']})")
        for x in m_lat:
            lines.append(f"- 🆕 **[最新论文]** [{x['title']}](https://arxiv.org/abs/{x['arxiv']}) "
                         f"({x.get('date', '')}) — [code]({x['code']})")
        for x in m_trk:
            v = f" · {x['venue']}" if x.get("venue") else ""
            lines.append(f"- 🏛️ **[往期补录]** [{x['title']}](https://arxiv.org/abs/{x['arxiv']}) "
                         f"({x.get('date', '')[:4]}{v}, ★{x.get('stars', 0)}) — [code]({x['code']})")
        lines.append("")

    md = "\n".join(lines).strip() + "\n"
    if summary_md_path:
        with open(summary_md_path, "w", encoding="utf-8") as f:
            f.write(md)
    step_sum = os.environ.get("GITHUB_STEP_SUMMARY")
    if step_sum:
        with open(step_sum, "a", encoding="utf-8") as f:
            f.write("\n" + md)


def main() -> int:
    full_cfg = load_config()
    auto_cfg = full_cfg.get("auto_update", {})
    ap = argparse.ArgumentParser()
    ap.add_argument("--per-module", type=int, default=auto_cfg.get("per_module_classics", 3),
                    help="max historical papers with code to add per module in one weekly run")
    ap.add_argument("--modules", default="all", help="comma-separated module keys or 'all'")
    ap.add_argument("--min-stars", type=int, default=auto_cfg.get("min_stars_default", 20))
    ap.add_argument("--min-stars-niche", type=int, default=auto_cfg.get("min_stars_niche", 10))
    ap.add_argument("--min-citations", type=int, default=auto_cfg.get("min_citations", 20))
    ap.add_argument("--no-promote", action="store_true",
                    help="keep all discovered classics in data/tracked.yaml instead of promoting to data/papers/")
    ap.add_argument("--no-openalex", action="store_true", help="skip OpenAlex citation search")
    ap.add_argument("--no-hf", action="store_true", help="skip Hugging Face Papers lookup")
    ap.add_argument("--dry-run", action="store_true", help="print discoveries without writing files")
    ap.add_argument("--summary-md", default="", help="optional path to write Markdown weekly summary")
    args = ap.parse_args()

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    auto_promote = bool(auto_cfg.get("auto_promote", True)) and not args.no_promote
    promote_min_stars = int(auto_cfg.get("promote_min_stars", 35))
    promote_venue_stars = int(auto_cfg.get("promote_venue_stars", 15))
    max_entries = int(full_cfg.get("tracker", {}).get("max_entries", 1500))

    papers = load_papers()
    tracked_list = load_tracked()
    meta = load_meta()

    seen_ids = known_arxiv_ids(papers) | {t["arxiv"] for t in tracked_list if t.get("arxiv")}
    seen_slugs = ({s.lower() for p in papers if (s := github_slug(p.get("code")))} |
                  {s.lower() for t in tracked_list if (s := github_slug(t.get("code")))})
    seen_titles = {norm_title(p["title"]) for p in papers} | {norm_title(t["title"]) for t in tracked_list}

    all_mods = list(auto_cfg.get("modules") or CATEGORIES.keys())
    selected_mods = all_mods if args.modules.strip().lower() == "all" else [
        m.strip() for m in args.modules.split(",") if m.strip() in CATEGORIES
    ]

    tracked_map = {t["arxiv"]: t for t in tracked_list}
    promoted_report: list[dict] = []
    tracked_report: list[dict] = []
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    for mod in selected_mods:
        min_st = args.min_stars_niche if mod in NICHE_MODULES else args.min_stars
        print(f"\n[classics:{mod}] searching (min_stars={min_st}, quota={args.per_module}) ...")

        raw_cands = search_github_classics(mod, min_st, seen_slugs, token, max_repos=18)
        if not args.no_openalex:
            raw_cands.extend(search_openalex_classics(mod, args.min_citations, seen_ids, use_hf=not args.no_hf))
        if len(raw_cands) < args.per_module * 2:
            raw_cands.extend(search_arxiv_historical_classics(mod, seen_ids, use_hf=not args.no_hf))

        # Deduplicate raw candidates by arXiv ID, keeping the richer record
        by_aid: dict[str, dict] = {}
        for c in raw_cands:
            aid = c["arxiv"]
            if aid in seen_ids or c["slug"].lower() in seen_slugs:
                continue
            prev = by_aid.get(aid)
            if not prev or (c.get("stars") or 0) > (prev.get("stars") or 0):
                by_aid[aid] = c

        need_arxiv = [aid for aid, c in by_aid.items() if "arxiv_info" not in c]
        arxiv_map = fetch_arxiv_batch(need_arxiv) if need_arxiv else {}

        verified: list[dict] = []
        for aid, c in by_aid.items():
            info = c.get("arxiv_info") or arxiv_map.get(aid)
            if not info or not is_relevant(info):
                continue
            if norm_title(info["title"]) in seen_titles:
                continue
            cat = guess_category(info["title"], info["abstract"])
            # Keep candidates that belong to this module (or to a selected module if hint matched)
            if cat != mod:
                continue

            # Ensure GitHub repo stats are populated and live
            if c.get("stars") is None:
                rinfo = fetch_repo_info(c["slug"], token)
                if not rinfo or not rinfo.get("ok") or rinfo.get("archived"):
                    continue
                c.update({k: rinfo[k] for k in ("stars", "pushed_at", "archived", "license", "language")})
                c["readme_snippet"] = (rinfo.get("description") or "") + "\n" + fetch_repo_readme(c["slug"], token)[:3000]
                time.sleep(0.25 if token else 0.7)

            stars = int(c.get("stars") or 0)
            cites = int(c.get("citations") or 0)
            venue = detect_venue(info.get("comment", "")) or c.get("openalex_venue") or detect_venue(c.get("readme_snippet", ""))
            if stars < min_st and cites < args.min_citations and not (venue and stars >= max(5, min_st // 2)):
                continue

            score = stars * 2 + cites + (40 if venue else 0)
            verified.append({
                **c,
                "info": info,
                "category": cat,
                "venue": venue,
                "framework": detect_framework(c.get("readme_snippet", ""), c.get("language", "")),
                "score": score,
            })

        verified.sort(key=lambda x: x["score"], reverse=True)
        picked = verified[: args.per_module]
        print(f"  [{mod}] verified {len(verified)} candidate(s), selecting top {len(picked)}")

        for item in picked:
            info = item["info"]
            aid = item["arxiv"]
            slug = item["slug"]
            stars = int(item.get("stars") or 0)
            venue = item.get("venue") or ""
            year = int(info["date"][:4]) if info.get("date") else datetime.now(timezone.utc).year

            # Update local metadata cache so build.py immediately renders stars & authors
            meta.setdefault("arxiv", {})[aid] = {
                "title": info["title"],
                "authors": info["authors"][:6],
                "n_authors": len(info["authors"]),
                "published": info["date"],
            }
            meta.setdefault("repos", {})[slug] = {
                "ok": True,
                "stars": stars,
                "pushed_at": item.get("pushed_at", ""),
                "archived": False,
                "license": item.get("license"),
                "language": item.get("language"),
                "full_name": slug,
                "checked": today,
            }

            should_promote = auto_promote and (
                stars >= promote_min_stars or (bool(venue) and stars >= promote_venue_stars)
            )
            if should_promote:
                curated_entry = {
                    "title": info["title"],
                    "arxiv": aid,
                    "venue": venue or "arXiv",
                    "year": year,
                    "code": item["code"],
                    "type": infer_method_type(mod, info["title"], info["abstract"]),
                    "tags": ["auto-curated"],
                    "added": today,
                }
                if item.get("framework"):
                    curated_entry["framework"] = item["framework"]
                if args.dry_run:
                    print(f"  [DRY-RUN PROMOTE:{mod}] ★{stars} {venue or 'arXiv'} {year} | {info['title'][:75]} ({slug})")
                    ok = True
                else:
                    ok = append_to_curated_yaml(mod, curated_entry)
                if ok:
                    seen_ids.add(aid)
                    seen_slugs.add(slug.lower())
                    seen_titles.add(norm_title(info["title"]))
                    promoted_report.append({
                        "arxiv": aid, "title": info["title"], "category": mod,
                        "venue": venue or "arXiv", "year": year, "stars": stars, "code": item["code"],
                    })
                    print(f"  ★ [PROMOTED:{mod}] ★{stars} {venue or 'arXiv'} {year} | {info['title'][:75]}")
                    continue

            n_auth = len(info["authors"])
            tracked_entry = {
                "arxiv": aid,
                "title": info["title"],
                "authors": ", ".join(info["authors"][:3]) + (" et al." if n_auth > 3 else ""),
                "date": info["date"],
                "code": item["code"],
                "code_source": item["source"],
                "category": mod,
                "primary": info.get("primary", ""),
                "discovery": "classic",
            }
            if venue:
                tracked_entry["venue"] = venue
            if item.get("citations"):
                tracked_entry["citations"] = int(item["citations"])
            if args.dry_run:
                print(f"  [DRY-RUN TRACK:{mod}] ★{stars} {venue or 'arXiv'} {year} | {info['title'][:75]} ({slug})")
            else:
                tracked_map[aid] = tracked_entry
            seen_ids.add(aid)
            seen_slugs.add(slug.lower())
            seen_titles.add(norm_title(info["title"]))
            tracked_report.append({
                "arxiv": aid, "title": info["title"], "category": mod,
                "venue": venue, "date": info["date"], "stars": stars, "code": item["code"],
            })
            print(f"  + [CLASSIC:{mod}] ★{stars} {venue or 'arXiv'} {year} | {info['title'][:75]}")

    if not args.dry_run:
        curated_now = known_arxiv_ids(load_papers())
        entries = [t for a, t in tracked_map.items() if a not in curated_now]
        entries.sort(key=lambda t: (t["date"], t["arxiv"]), reverse=True)
        save_tracked(entries[:max_entries])
        save_meta(meta)
        update_weekly_report(promoted_report, tracked_report, args.summary_md or None)

    by_mod_pro = Counter(x["category"] for x in promoted_report)
    by_mod_trk = Counter(x["category"] for x in tracked_report)
    print(f"\n[classics] promoted={len(promoted_report)} ({dict(by_mod_pro)}), "
          f"tracked_classics={len(tracked_report)} ({dict(by_mod_trk)})")

    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a") as f:
            f.write(f"promoted_classics={len(promoted_report)}\n")
            f.write(f"tracked_classics={len(tracked_report)}\n")
            f.write(f"total_classics={len(promoted_report) + len(tracked_report)}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
