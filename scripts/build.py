"""Generate README.md, README_zh.md, TRACKED.md and website data from data/.

    python scripts/build.py
"""
from __future__ import annotations

import json
import os
import re
import sys
from collections import Counter, OrderedDict
from datetime import datetime, timezone

sys.path.insert(0, os.path.dirname(__file__))
from common import (CATEGORIES, ROOT, github_slug, load_config, load_meta,  # noqa: E402
                    load_papers, load_tracked, paper_url)

TEMPLATES = ROOT / "templates"
DOCS_DATA = ROOT / "docs" / "data"
LATE_TYPES = ["Attack", "Toolkit / benchmark"]  # shown last within a category

I18N = {
    "en": {"year": "Year", "venue": "Venue", "paper": "Paper", "code": "Code", "fw": "Framework",
           "stars": "Stars", "note": "Notes", "unofficial": "unofficial", "date": "Date",
           "cat": "Category", "authors": "Authors", "more": "Full list"},
    "zh": {"year": "年份", "venue": "会议/期刊", "paper": "论文", "code": "代码", "fw": "框架",
           "stars": "Stars", "note": "备注", "unofficial": "非官方", "date": "日期",
           "cat": "类别", "authors": "作者", "more": "完整列表"},
}


def esc(s: str) -> str:
    return str(s).replace("|", "\\|").replace("\n", " ")


def anchor(text: str) -> str:
    """GitHub-style heading anchor."""
    a = text.strip().lower()
    a = re.sub(r"[^\w\- \u4e00-\u9fff]", "", a)
    return a.replace(" ", "-")


def first_author(p: dict, meta: dict) -> str:
    m = meta.get("arxiv", {}).get(p.get("arxiv") or "")
    if not m or not m.get("authors"):
        return ""
    last = m["authors"][0].split()[-1]
    return f"{last} et al." if m.get("n_authors", 1) > 1 else last


def stars_badge(slug: str | None) -> str:
    if not slug:
        return ""
    return (f"![stars](https://img.shields.io/github/stars/{slug}?style=social&label=)")


def group_by_type(items: list[dict]) -> "OrderedDict[str, list[dict]]":
    groups: OrderedDict[str, list[dict]] = OrderedDict()
    for p in items:
        groups.setdefault(p["type"], []).append(p)
    keys = [k for k in groups if k not in LATE_TYPES] + [k for k in LATE_TYPES if k in groups]
    return OrderedDict((k, sorted(groups[k], key=lambda p: (-int(p["year"]), p["title"].lower())))
                       for k in keys)


def render_tables(papers: list[dict], meta: dict, lang: str) -> tuple[str, str]:
    t = I18N[lang]
    toc, out = [], []
    for key, info in CATEGORIES.items():
        items = [p for p in papers if p["category"] == key]
        if not items:
            continue
        title = f"{info['icon']} {info[lang]}"
        toc.append(f"- [{info[lang]}](#{anchor(title)}) ({len(items)})")
        out.append(f"## {title}\n")
        for typ, group in group_by_type(items).items():
            out.append(f"### {typ}\n")
            out.append(f"| {t['year']} | {t['venue']} | {t['paper']} | {t['code']} | {t['stars']} | {t['fw']} | {t['note']} |")
            out.append("|:---:|:---:|---|---|:---:|:---:|---|")
            for p in group:
                url = paper_url(p)
                fa = first_author(p, meta)
                ptxt = f"[{esc(p['title'])}]({url})" if url else esc(p["title"])
                if fa:
                    ptxt += f"<br><sub>{esc(fa)}</sub>"
                slug = github_slug(p["code"])
                ctxt = f"[{slug or 'code'}]({p['code']})"
                if not p.get("official", True):
                    ctxt += f" <sub>({t['unofficial']})</sub>"
                if p.get("weights"):
                    ctxt += f"<br><sub>[weights]({p['weights']})</sub>"
                notes = ", ".join(p.get("tags", [])[:4])
                if p.get("note"):
                    notes = (notes + ". " if notes else "") + p["note"]
                out.append(f"| {p['year']} | {esc(p.get('venue', ''))} | {ptxt} | {ctxt} | "
                           f"{stars_badge(slug)} | {esc(p.get('framework', ''))} | {esc(notes)} |")
            out.append("")
    return "\n".join(toc), "\n".join(out)


def render_tracked(tracked: list[dict], lang: str, limit: int | None) -> str:
    t = I18N[lang]
    rows = tracked[:limit] if limit else tracked
    if not rows:
        return "_No newly tracked papers yet._" if lang == "en" else "_暂无新追踪的论文。_"
    lines = [f"| {t['date']} | {t['paper']} | {t['code']} | {t['cat']} |", "|:---:|---|---|:---:|"]
    for x in rows:
        slug = github_slug(x["code"]) or "code"
        cat = CATEGORIES.get(x.get("category", "other"), CATEGORIES["other"])
        lines.append(f"| {x['date']} | [{esc(x['title'])}](https://arxiv.org/abs/{x['arxiv']})<br>"
                     f"<sub>{esc(x.get('authors', ''))}</sub> | [{slug}]({x['code']}) | {cat['icon']} {cat[lang]} |")
    return "\n".join(lines)


def stats_line(papers: list[dict], tracked: list[dict], lang: str) -> str:
    repos = {github_slug(p["code"]) for p in papers}
    if lang == "zh":
        return (f"**{len(papers)}** 篇精选论文（均附代码，**{len(repos)}** 个代码仓库）· "
                f"**{len(tracked)}** 篇自动追踪的最新论文 · 更新于 {today()}")
    return (f"**{len(papers)}** curated papers with code (**{len(repos)}** repositories) · "
            f"**{len(tracked)}** auto-tracked recent papers · last updated {today()}")


def today() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def fill(template: str, mapping: dict) -> str:
    for k, v in mapping.items():
        template = template.replace("{{" + k + "}}", v)
    return template


def main() -> None:
    cfg = load_config()
    papers = load_papers()
    meta = load_meta()
    tracked = load_tracked()
    # hide tracked papers whose repo was verified dead (empty placeholder links etc.)
    tracked = [x for x in tracked
               if meta.get("repos", {}).get(github_slug(x["code"]) or "", {}).get("ok", True)]
    repo = cfg.get("repo", "YOUR_GITHUB_ID/Awesome-Watermarking-Code")
    site = cfg.get("site_url") or f"https://{repo.split('/')[0].lower()}.github.io/{repo.split('/')[1]}/"
    latest_n = int(cfg.get("readme_latest", 30))

    for lang, tpl, out in [("en", "README.en.md", "README.md"), ("zh", "README.zh.md", "README_zh.md")]:
        toc, tables = render_tables(papers, meta, lang)
        text = fill((TEMPLATES / tpl).read_text(encoding="utf-8"), {
            "REPO": repo, "SITE": site, "STATS": stats_line(papers, tracked, lang),
            "TOC": toc, "TABLES": tables, "LATEST": render_tracked(tracked, lang, latest_n),
            "N_TRACKED": str(len(tracked)),
        })
        (ROOT / out).write_text(text, encoding="utf-8")

    (ROOT / "TRACKED.md").write_text(
        "# Auto-tracked Watermarking Papers with Code / 自动追踪的最新水印论文\n\n"
        "> Generated by `scripts/track_arxiv.py` from arXiv + Hugging Face Papers. Not yet manually curated; "
        "categories are guessed by keywords. 由脚本自动发现，尚未人工审核，类别为关键词自动推断。\n\n"
        f"{len(tracked)} papers · updated {today()}\n\n" + render_tracked(tracked, "en", None) + "\n",
        encoding="utf-8")

    # ---- website data ----
    DOCS_DATA.mkdir(parents=True, exist_ok=True)
    web = []
    for p in papers:
        slug = github_slug(p["code"])
        am = meta.get("arxiv", {}).get(p.get("arxiv") or "", {})
        rm = meta.get("repos", {}).get(slug or "", {})
        web.append({
            "title": p["title"], "year": p["year"], "venue": p.get("venue", ""),
            "category": p["category"], "type": p["type"], "paper": paper_url(p), "arxiv": p.get("arxiv"),
            "code": p["code"], "repo": slug, "official": p.get("official", True),
            "framework": p.get("framework", ""), "tags": p.get("tags", []), "note": p.get("note", ""),
            "weights": p.get("weights"), "authors": am.get("authors", []), "date": am.get("published", ""),
            "stars": rm.get("stars"), "pushed_at": rm.get("pushed_at"), "license": rm.get("license"),
            "archived": rm.get("archived"),
        })
    tracked_web = []
    for x in tracked:
        rm = meta.get("repos", {}).get(github_slug(x["code"]) or "", {})
        tracked_web.append({**x, "repo": github_slug(x["code"]), "stars": rm.get("stars")})
    (DOCS_DATA / "papers.json").write_text(json.dumps({
        "updated": today(), "repo": repo, "categories": CATEGORIES, "papers": web}, ensure_ascii=False, indent=0),
        encoding="utf-8")
    (DOCS_DATA / "tracked.json").write_text(json.dumps({
        "updated": today(), "papers": tracked_web}, ensure_ascii=False, indent=0), encoding="utf-8")

    by_cat = Counter(p["category"] for p in papers)
    print(f"built: {len(papers)} curated papers, {len(tracked)} tracked | " +
          ", ".join(f"{k}={v}" for k, v in by_cat.items()))


if __name__ == "__main__":
    main()
