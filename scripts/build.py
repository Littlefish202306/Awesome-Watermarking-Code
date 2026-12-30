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


PALETTE = {"llm_text": "#22d3ee", "image": "#818cf8", "generative": "#e879f9", "audio": "#34d399",
           "video": "#fbbf24", "3d": "#fb7185", "model_data": "#60a5fa", "other": "#94a3b8"}
ASSETS = ROOT / "docs" / "assets"


def xml(s: str) -> str:
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def trend_svg(papers: list[dict], tracked: list[dict]) -> str:
    """Stacked bar chart: papers with code per year and modality (curated + tracked)."""
    rows = [(int(p["year"]), p["category"]) for p in papers] + [(int(t["date"][:4]), t.get("category", "other")) for t in tracked]
    years = list(range(2017, max(y for y, _ in rows) + 1))
    cats = list(CATEGORIES)
    tab = {y: Counter(c for yy, c in rows if yy == y) for y in years}
    vmax = max(sum(tab[y].values()) for y in years) or 1
    W, H, L, B, T = 1000, 330, 50, 270, 40
    bw = (W - L - 20) / len(years) * 0.68
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H + 40}" width="{W}" height="{H + 40}">',
           '<rect width="100%" height="100%" rx="16" fill="#0b1120"/>',
           '<style>text{font-family:Inter,-apple-system,Segoe UI,Arial,sans-serif}</style>',
           f'<text x="{L}" y="28" fill="#e8edf7" font-size="17" font-weight="700">Watermarking papers with code per year</text>',
           f'<text x="{W - 20}" y="28" fill="#8b96ad" font-size="12" text-anchor="end">curated + auto-tracked · {today()}</text>']
    for g in range(5):
        y = B - (B - T - 10) * g / 4
        out.append(f'<line x1="{L}" x2="{W - 20}" y1="{y:.1f}" y2="{y:.1f}" stroke="#ffffff12"/>'
                   f'<text x="{L - 8}" y="{y + 4:.1f}" fill="#5d6880" font-size="11" text-anchor="end">{round(vmax * g / 4)}</text>')
    for i, y in enumerate(years):
        x = L + (W - L - 20) / len(years) * (i + 0.16)
        acc = 0.0
        for c in cats:
            v = tab[y][c]
            if not v:
                continue
            h = (B - T - 10) * v / vmax
            out.append(f'<rect x="{x:.1f}" y="{B - acc - h:.1f}" width="{bw:.1f}" height="{h + 0.6:.1f}" fill="{PALETTE[c]}"/>')
            acc += h
        total = sum(tab[y].values())
        if total:
            out.append(f'<text x="{x + bw / 2:.1f}" y="{B - acc - 6:.1f}" fill="#cbd5e1" font-size="11" text-anchor="middle">{total}</text>')
        out.append(f'<text x="{x + bw / 2:.1f}" y="{B + 18}" fill="#8b96ad" font-size="12" text-anchor="middle">{y}</text>')
    lx, ly = L, H + 2
    for c in cats:
        name = CATEGORIES[c]["en"].split(" (")[0].replace(" Watermarking", "")
        wdt = 16 + len(name) * 7.2 + 18
        if lx + wdt > W - 10:
            lx, ly = L, ly + 18
        out.append(f'<rect x="{lx}" y="{ly}" width="11" height="11" rx="3" fill="{PALETTE[c]}"/>'
                   f'<text x="{lx + 16}" y="{ly + 10}" fill="#a5b0c7" font-size="12">{xml(name)}</text>')
        lx += wdt
    out.append("</svg>")
    return "\n".join(out)


def video_card_svg(v: dict) -> str:
    """Thumbnail card for videos without an embeddable thumbnail (e.g. bilibili)."""
    title = v["title"]
    lines, cur = [], ""
    for ch in title:
        cur += ch
        width = sum(2 if ord(c) > 0x2e80 else 1 for c in cur)
        if width >= 26:
            lines.append(cur)
            cur = ""
    if cur:
        lines.append(cur)
    lines = lines[:3]
    tx = "".join(f'<text x="28" y="{92 + i * 34}" fill="#f1f5f9" font-size="25" font-weight="700">{xml(l)}</text>'
                 for i, l in enumerate(lines))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="480" height="270">'
            '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b4b"/>'
            '<stop offset="1" stop-color="#0e7490"/></linearGradient></defs>'
            '<style>text{font-family:"PingFang SC","Microsoft YaHei",Inter,Arial,sans-serif}</style>'
            '<rect width="480" height="270" rx="14" fill="url(#g)"/>'
            '<rect x="20" y="20" width="74" height="26" rx="6" fill="#fb7299"/>'
            '<text x="57" y="38" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">bilibili</text>'
            f'{tx}<text x="28" y="242" fill="#c7d2fe" font-size="16">{xml(v.get("channel", ""))}</text>'
            '<circle cx="420" cy="222" r="26" fill="#00000066" stroke="#ffffff66"/>'
            '<path d="M412 208 L436 222 L412 236 Z" fill="#fff"/></svg>')


def video_url(v: dict) -> str:
    return (f"https://www.youtube.com/watch?v={v['id']}" if v["platform"] == "youtube"
            else f"https://www.bilibili.com/video/{v['id']}")


def video_thumb(v: dict) -> str:
    if v["platform"] == "youtube":
        return f"https://i.ytimg.com/vi/{v['id']}/mqdefault.jpg"
    if (ASSETS / "videos" / f"{v['id']}.jpg").exists():
        return f"docs/assets/videos/{v['id']}.jpg"
    return f"docs/assets/videos/{v['id']}.svg"


def render_videos(videos: list[dict], lang: str) -> str:
    vs = sorted(videos, key=lambda v: (not v.get("featured"), v["lang"] != lang))
    feat = [v for v in vs if v.get("featured")][:6]
    cells = [f'<td width="33%" valign="top"><a href="{video_url(v)}"><img src="{video_thumb(v)}" width="100%" alt="{xml(v["title"])}"></a>'
             f'<br><sub><b>{xml(v["title"][:60])}</b><br>{xml(v["channel"])}</sub></td>' for v in feat]
    grid = "<table>\n" + "".join("<tr>" + "".join(cells[i:i + 3]) + "</tr>\n" for i in range(0, len(cells), 3)) + "</table>\n"
    kind = {"en": {"talk": "Talk", "explainer": "Explainer", "short": "Short", "podcast": "Podcast", "paper": "Paper reading"},
            "zh": {"talk": "学术报告", "explainer": "科普", "short": "短视频", "podcast": "播客", "paper": "论文解读"}}[lang]
    head = ("| | Video | Channel | Type | Notes |" if lang == "en" else "| | 视频 | 作者/频道 | 类型 | 说明 |") + "\n|:-:|---|---|:-:|---|"
    rows = [head]
    for v in vs:
        icon = "📺" if v["platform"] == "bilibili" else "▶️"
        lg = "🇨🇳" if v["lang"] == "zh" else "🇬🇧"
        rows.append(f"| {icon}{lg} | [{esc(v['title'])}]({video_url(v)}) | {esc(v['channel'])} | {kind.get(v['kind'], v['kind'])} | "
                    f"{esc(v.get('note_' + lang, ''))} |")
    return grid + "\n<details><summary>" + ("All videos" if lang == "en" else "全部视频") + f" ({len(vs)})</summary>\n\n" + "\n".join(rows) + "\n\n</details>"


def load_videos() -> list[dict]:
    f = ROOT / "data" / "videos.yaml"
    if not f.exists():
        return []
    import yaml
    vs = (yaml.safe_load(f.read_text(encoding="utf-8")) or {}).get("entries") or []
    seen, out = set(), []
    for v in vs:
        k = (v["platform"], v["id"])
        if k in seen:
            raise SystemExit(f"duplicate video: {k}")
        seen.add(k)
        for r in ("title", "platform", "id", "channel", "lang", "kind", "topic"):
            if not v.get(r):
                raise SystemExit(f"video {v.get('title')} missing '{r}'")
        out.append(v)
    return out


def build_roadmap(papers: list[dict], meta: dict) -> dict:
    import yaml
    f = ROOT / "data" / "roadmap.yaml"
    if not f.exists():
        return {"tracks": []}
    doc = yaml.safe_load(f.read_text(encoding="utf-8")) or {}
    by_arxiv = {p["arxiv"]: p for p in papers if p.get("arxiv")}
    by_title = {p["title"].lower(): p for p in papers}
    tracks = []
    for tr in doc.get("tracks", []):
        steps = []
        for s in tr.get("steps", []):
            p = by_arxiv.get(str(s.get("arxiv", ""))) or by_title.get(str(s.get("title", "")).lower())
            if not p:
                raise SystemExit(f"roadmap: unresolved step {s} (must reference a curated paper)")
            slug = github_slug(p["code"])
            steps.append({"title": p["title"], "venue": p.get("venue", ""), "year": p["year"], "url": paper_url(p),
                          "code": p["code"], "repo": slug, "category": p["category"], "stage": s.get("stage", "core"),
                          "stars": (meta.get("repos", {}).get(slug or "", {}) or {}).get("stars"),
                          "zh": s.get("zh", ""), "en": s.get("en", "")})
        tracks.append({"key": tr["key"], "title": tr["title"], "prereq": tr.get("prereq", {}), "steps": steps})
    return {"tracks": tracks}


STAGES = {"foundation": ("Foundation", "基础"), "core": ("Core", "核心"), "advanced": ("Advanced", "进阶"),
          "attack": ("Attack", "攻击"), "benchmark": ("Benchmark", "评测"), "toolkit": ("Toolkit", "工具")}


def render_roadmap(rm: dict, lang: str) -> str:
    i = 0 if lang == "en" else 1
    out = []
    for tr in rm["tracks"]:
        pre = " · ".join(tr["prereq"].get(lang, []))
        out.append(f"<details><summary><b>{tr['title'][lang]}</b> — {len(tr['steps'])} "
                   + ("papers" if lang == "en" else "篇") + "</summary>\n")
        if pre:
            out.append(("> Prerequisites: " if lang == "en" else "> 前置知识：") + pre + "\n")
        for n, s in enumerate(tr["steps"], 1):
            out.append(f"{n}. `{STAGES[s['stage']][i]}` **[{esc(s['title'])}]({s['url']})** · {esc(s['venue'])} {s['year']} · "
                       f"[code]({s['code']}) — {esc(s[lang])}")
        out.append("\n</details>\n")
    return "\n".join(out)


def load_labs(papers: list[dict], meta: dict) -> tuple[list[dict], list[dict]]:
    f = ROOT / "data" / "labs.yaml"
    if not f.exists():
        return [], []
    import yaml
    doc = yaml.safe_load(f.read_text(encoding="utf-8")) or {}
    entries = doc.get("entries") or []
    raw_scholars = doc.get("scholars") or []
    seen, out = set(), []
    haystacks = []
    for p in papers:
        slug = github_slug(p["code"]) or ""
        authors = meta.get("arxiv", {}).get(p.get("arxiv") or "", {}).get("authors", [])
        haystacks.append(" ".join([p["title"], slug, *authors]).lower())
    for lab in entries:
        lid = lab.get("id")
        if not lid or lid in seen:
            raise SystemExit(f"invalid or duplicate lab id: {lid}")
        seen.add(lid)
        for r in ("region", "kind", "org_zh", "org_en", "name_zh", "name_en", "leaders_zh", "leaders_en"):
            if not lab.get(r):
                raise SystemExit(f"lab {lid} missing '{r}'")
        kws = [k.lower() for k in (lab.get("keywords") or [])]
        matched = sum(1 for h in haystacks if any(k in h for k in kws)) if kws else 0
        best_kw = ""
        if kws:
            best_kw = max((lab.get("keywords") or []), key=lambda k: sum(1 for h in haystacks if k.lower() in h))
            if sum(1 for h in haystacks if best_kw.lower() in h) == 0:
                best_kw = ""
        out.append({**lab, "paper_count": matched, "match_query": best_kw})
    scholars = []
    seen_s = set()
    for sc in raw_scholars:
        sid = sc.get("id")
        if not sid or sid in seen_s:
            raise SystemExit(f"invalid or duplicate scholar id: {sid}")
        seen_s.add(sid)
        kws = [k.lower() for k in (sc.get("keywords") or [])]
        matched = sum(1 for h in haystacks if any(k in h for k in kws)) if kws else 0
        best_kw = ""
        if kws:
            best_kw = max((sc.get("keywords") or []), key=lambda k: sum(1 for h in haystacks if k.lower() in h))
            if sum(1 for h in haystacks if best_kw.lower() in h) == 0:
                best_kw = ""
        scholars.append({**sc, "paper_count": matched, "match_query": best_kw})
    return out, scholars


def load_reports() -> list[dict]:
    f = ROOT / "data" / "reports.yaml"
    if not f.exists():
        return []
    import yaml
    entries = (yaml.safe_load(f.read_text(encoding="utf-8")) or {}).get("entries") or []
    seen, out = set(), []
    for r in entries:
        rid = r.get("id")
        if not rid or rid in seen:
            raise SystemExit(f"invalid or duplicate report id: {rid}")
        seen.add(rid)
        for req in ("region", "kind", "binding", "date", "issuer_zh", "issuer_en", "title_zh", "title_en", "url"):
            if not r.get(req):
                raise SystemExit(f"report {rid} missing '{req}'")
        out.append(r)
    return sorted(out, key=lambda x: str(x.get("effective") or x.get("date") or ""), reverse=True)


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
    videos = load_videos()
    labs, scholars = load_labs(papers, meta)
    reports = load_reports()

    # ---- generated images for README ----
    (ASSETS / "videos").mkdir(parents=True, exist_ok=True)
    (ASSETS / "trend.svg").write_text(trend_svg(papers, tracked), encoding="utf-8")
    for v in videos:
        if v["platform"] != "youtube":
            (ASSETS / "videos" / f"{v['id']}.svg").write_text(video_card_svg(v), encoding="utf-8")
        v["thumb"] = video_thumb(v).replace("docs/", "", 1)  # path relative to the website root
    n_repos = len({github_slug(p["code"]) for p in papers})
    from conferences import build_conferences, readme_table
    conf = build_conferences(papers, meta)
    roadmap = build_roadmap(papers, meta)
    n_stars = sum((meta.get("repos", {}).get(s, {}).get("stars") or 0) for s in {github_slug(p["code"]) for p in papers})

    for lang, tpl, out in [("en", "README.en.md", "README.md"), ("zh", "README.zh.md", "README_zh.md")]:
        toc, tables = render_tables(papers, meta, lang)
        text = fill((TEMPLATES / tpl).read_text(encoding="utf-8"), {
            "REPO": repo, "SITE": site, "STATS": stats_line(papers, tracked, lang),
            "TOC": toc, "TABLES": tables, "LATEST": render_tracked(tracked, lang, latest_n),
            "N_TRACKED": str(len(tracked)), "VIDEOS": render_videos(videos, lang), "N_VIDEOS": str(len(videos)),
            "N_PAPERS": str(len(papers)), "N_REPOS": str(n_repos), "N_STARS": f"{n_stars / 1000:.0f}k",
            "N_3D": str(sum(p["category"] == "3d" for p in papers)),
            "DEADLINES": readme_table(conf, lang), "CONF_SYNCED": conf.get("synced") or "–",
            "ROADMAP": render_roadmap(roadmap, lang),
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
            "weights": p.get("weights"), "weights_cn": p.get("weights_cn"), "demo": p.get("demo"), "repro": p.get("repro"),
            "authors": am.get("authors", []), "date": am.get("published", ""),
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
    (DOCS_DATA / "videos.json").write_text(json.dumps({
        "updated": today(), "videos": videos}, ensure_ascii=False, indent=0), encoding="utf-8")
    (DOCS_DATA / "conferences.json").write_text(json.dumps(conf, ensure_ascii=False, indent=0), encoding="utf-8")
    (DOCS_DATA / "roadmap.json").write_text(json.dumps(roadmap, ensure_ascii=False, indent=0), encoding="utf-8")
    (DOCS_DATA / "labs.json").write_text(json.dumps({
        "updated": today(), "labs": labs, "scholars": scholars}, ensure_ascii=False, indent=0), encoding="utf-8")
    (DOCS_DATA / "reports.json").write_text(json.dumps({
        "updated": today(), "reports": reports}, ensure_ascii=False, indent=0), encoding="utf-8")

    by_cat = Counter(p["category"] for p in papers)
    print(f"built: {len(papers)} curated papers, {len(tracked)} tracked, {len(labs)} labs, {len(scholars)} scholars, {len(reports)} reports | " +
          ", ".join(f"{k}={v}" for k, v in by_cat.items()))


if __name__ == "__main__":
    main()
