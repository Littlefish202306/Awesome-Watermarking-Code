"""Turn data/conferences.yaml + data/conferences_synced.json into website / README data."""
from __future__ import annotations

import json
import re
from datetime import datetime, timedelta, timezone

import yaml

from common import DATA_DIR, paper_url

AREAS = {
    "ml": {"en": "ML / AI", "zh": "机器学习 / AI"},
    "cv": {"en": "Computer Vision", "zh": "计算机视觉"},
    "nlp": {"en": "NLP", "zh": "自然语言处理"},
    "sec": {"en": "Security", "zh": "安全"},
    "mm": {"en": "Multimedia & Signal", "zh": "多媒体 / 信号"},
}
KEYS = ("abstract_deadline", "deadline", "rebuttal_deadline", "decision_deadline")


def tz_offset(tz: str | None) -> int:
    tz = (tz or "AoE").strip()
    if tz.upper() == "AOE":
        return -12
    m = re.match(r"UTC\s*([+-])\s*(\d{1,2})", tz, re.I)
    if m:
        return int(m.group(2)) * (1 if m.group(1) == "+" else -1)
    return 0


def to_utc(s: str | None, off: int) -> str | None:
    if not s or "TBD" in str(s).upper():
        return None
    try:
        dt = datetime.strptime(str(s).strip(), "%Y-%m-%d %H:%M:%S")
    except ValueError:
        try:
            dt = datetime.strptime(str(s).strip(), "%Y-%m-%d").replace(hour=23, minute=59, second=59)
        except ValueError:
            return None
    return (dt - timedelta(hours=off)).replace(tzinfo=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def norm_confs(confs: list[dict]) -> list[dict]:
    out = []
    for c in confs or []:
        off = tz_offset(c.get("timezone"))
        tl = []
        for item in c.get("timeline") or []:
            e = {k: to_utc(item.get(k), off) for k in KEYS if item.get(k)}
            if item.get("comment"):
                e["comment"] = item["comment"]
            if e.get("deadline") or e.get("abstract_deadline"):
                tl.append(e)
        out.append({"year": c.get("year"), "link": c.get("link"), "date": c.get("date"), "place": c.get("place"),
                    "timezone": c.get("timezone"), "timeline": tl})
    return out


def next_deadline(confs: list[dict], now: datetime) -> dict | None:
    """Earliest future deadline (abstract or full) across cycles."""
    best = None
    for c in confs:
        for e in c["timeline"]:
            for k in ("abstract_deadline", "deadline"):
                if not e.get(k):
                    continue
                t = datetime.strptime(e[k], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
                if t > now and (best is None or t < best["t"]):
                    best = {"t": t, "kind": k, "utc": e[k], "year": c["year"], "link": c["link"],
                            "date": c["date"], "place": c["place"], "full": e.get("deadline")}
    return best


def build_conferences(papers: list[dict], meta: dict) -> dict:
    cfg = yaml.safe_load((DATA_DIR / "conferences.yaml").read_text(encoding="utf-8")) or {}
    synced_f = DATA_DIR / "conferences_synced.json"
    synced = json.loads(synced_f.read_text(encoding="utf-8")) if synced_f.exists() else {"venues": {}}
    now = datetime.now(timezone.utc)
    venues = []

    def wm_stats(names: list[str]) -> tuple[int, list[dict]]:
        ps = [p for p in papers if p.get("venue") in names]
        from common import github_slug
        ps.sort(key=lambda p: -((meta.get("repos", {}).get(github_slug(p["code"]) or "", {}) or {}).get("stars") or 0))
        return len(ps), [{"title": p["title"], "year": p["year"], "url": paper_url(p), "code": p["code"]} for p in ps[:3]]

    banners_f = DATA_DIR / "venue_banners.json"
    banners = json.loads(banners_f.read_text(encoding="utf-8")) if banners_f.exists() else {}

    def slugify(name: str) -> str:
        return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

    def attach_banner(item: dict) -> dict:
        b = banners.get(item["title"])
        item["slug"] = slugify(item["title"])
        if b and b.get("image"):
            item["banner"] = b["image"]
            item["banner_source"] = b.get("page_url") or b.get("source_url") or item.get("link")
            item["banner_origin"] = b.get("origin", "official")
        return item

    for w in cfg.get("watch", []):
        v = synced["venues"].get(w["ccfddl"])
        if not v:
            continue
        vnames = w.get("venues", [])
        n, ex = wm_stats(vnames)
        venues.append(attach_banner({"title": v["title"], "description": v["description"], "ccf": v.get("ccf") or "N",
                       "area": w["area"], "domestic": bool(w.get("domestic")), "dblp": v.get("dblp"),
                       "venues": vnames, "confs": norm_confs(v["confs"]), "wm_count": n, "wm_examples": ex, "source": "ccf-deadlines"}))
    for l in cfg.get("local", []):
        vnames = l.get("venues", [])
        n, ex = wm_stats(vnames)
        venues.append(attach_banner({"title": l["title"], "description": l["description"], "ccf": l.get("ccf", "N"), "area": l["area"],
                       "domestic": bool(l.get("domestic")), "link": l.get("link"), "typical": l.get("typical"),
                       "venues": vnames, "confs": norm_confs(l.get("confs") or []), "wm_count": n, "wm_examples": ex, "source": "local"}))
    for v in venues:
        nd = next_deadline(v["confs"], now)
        v["next"] = {k: nd[k] for k in ("kind", "utc", "year", "link", "date", "place", "full")} if nd else None
        v["estimate"] = None
        if not nd:
            # estimate the next cycle from the latest known deadline (+1 year), clearly marked as an estimate
            last = [e.get("deadline") or e.get("abstract_deadline") for c in v["confs"] for e in c["timeline"]]
            last = sorted(x for x in last if x)
            if last:
                t = datetime.strptime(last[-1], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
                v["last"] = last[-1]
                while t < now:
                    t = t.replace(year=t.year + 1)
                v["estimate"] = t.strftime("%Y-%m")
        if not v.get("link"):
            v["link"] = (v["confs"][-1]["link"] if v["confs"] else None)
    venues.sort(key=lambda v: (v["next"] is None, v["next"]["utc"] if v["next"] else "", -v["wm_count"]))
    return {"synced": synced.get("synced"), "source": synced.get("source"), "areas": AREAS, "venues": venues}


def readme_table(conf: dict, lang: str, limit: int = 12) -> str:
    rows = [v for v in conf["venues"] if v["next"]][:limit]
    if not rows:
        return "_No upcoming deadlines._"
    head = ("| Conference | CCF | Area | Deadline (AoE) | Beijing time | Days left | Conference date | WM papers here |"
            if lang == "en" else "| 会议 | CCF | 领域 | 截止 (AoE) | 北京时间 | 剩余天数 | 会议时间 / 地点 | 本站收录 |")
    out = [head, "|---|:-:|:-:|:-:|:-:|:-:|---|:-:|"]
    now = datetime.now(timezone.utc)
    for v in rows:
        n = v["next"]
        t = datetime.strptime(n["utc"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
        aoe = (t - timedelta(hours=12)).strftime("%Y-%m-%d %H:%M")
        bj = (t + timedelta(hours=8)).strftime("%Y-%m-%d %H:%M")
        days = (t - now).days
        kind = {"abstract_deadline": ("abstract", "摘要"), "deadline": ("paper", "全文")}[n["kind"]][0 if lang == "en" else 1]
        flag = " 🇨🇳" if v["domestic"] else ""
        out.append(f"| [**{v['title']} {n['year']}**]({n['link']}){flag} | {v['ccf'] if v['ccf'] != 'N' else '–'} | "
                   f"{AREAS[v['area']][lang]} | {aoe} ({kind}) | {bj} | **{days}** | {n.get('date') or ''} · {n.get('place') or ''} | "
                   f"{v['wm_count'] or '–'} |")
    return "\n".join(out)
