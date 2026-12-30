"""Fetch scenic banner images from official conference websites (with Wikimedia host-city fallback).

Saves optimized JPEG banners under docs/assets/venues/ and writes data/venue_banners.json.
"""
from __future__ import annotations

import io
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CONF_JSON = ROOT / "docs" / "data" / "conferences.json"
OUT_DIR = ROOT / "docs" / "assets" / "venues"
MANIFEST = ROOT / "data" / "venue_banners.json"

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

HOST_CITY_FALLBACK = {
    "ACL": "Kyoto skyline Kiyomizu-dera sunset",
    "IJCAI": "Kyoto Gion Yasaka pagoda",
    "ICME": "Xiamen Gulangyu Island skyline",
    "CCS": "Atlanta skyline Piedmont Park",
    "ICML": "Rio de Janeiro Sugarloaf Mountain sunset",
    "USENIX Security": "Denver skyline Rocky Mountains",
    "ICMR": "Singapore Marina Bay Sands skyline",
    "InterSpeech": "Sao Paulo skyline Paulista",
    "ICCV": "Hong Kong Victoria Harbour skyline",
    "ICIP": "Singapore Gardens by the Bay skyline",
    "EMNLP": "Budapest Parliament Danube night",
    "PRCV": "Dunhuang Mingsha Mountain Crescent Lake",
    "ICLR": "San Francisco Golden Gate Bridge skyline",
    "NeurIPS": "Sydney Opera House Harbour Bridge",
    "CVPR": "Seattle skyline Space Needle Mount Rainier",
    "ECCV": "Malmo Turning Torso Oresund",
    "NAACL": "San Francisco skyline Bay Bridge",
    "S&P": "Montreal skyline Mount Royal",
    "ACM MM": "Hong Kong Victoria Harbour night",
    "ICASSP": "Tokyo skyline Mount Fuji",
    "AAAI": "Montreal Old Port skyline",
    "WACV": "Tucson Arizona Saguaro sunset",
    "NDSS": "Seoul Namsan Tower skyline",
    "SATML": "Reykjavik Hallgrimskirkja skyline",
    "WIFS": "Rome skyline Colosseum sunset",
    "IH&MMSec": "Florence Duomo skyline sunset",
    "NLPCC": "Macau skyline night",
    "CICAI": "Hangzhou West Lake sunset",
    "NCMMSC": "Zhuhai Hengqin skyline",
    "ChinaMM": "Beijing skyline CBD night",
    "CIHW": "Shanghai Bund Pudong skyline",
    "CCL": "Nanjing Xuanwu Lake skyline",
}


def slugify(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def fetch_bytes(url: str, timeout: int = 12, referer: str | None = None) -> bytes | None:
    try:
        headers = {"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,image/avif,image/webp,image/*,*/*;q=0.8"}
        if referer:
            headers["Referer"] = referer
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read()
    except Exception:
        return None


def extract_candidate_images(html: str, base_url: str) -> list[str]:
    candidates: list[str] = []
    # 1. og:image / twitter:image
    for m in re.finditer(r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\'][^>]+content=["\']([^"\']+)["\']', html, re.I):
        candidates.append(m.group(1))
    for m in re.finditer(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\']', html, re.I):
        candidates.append(m.group(1))
    # 2. CSS background-image url(...)
    for m in re.finditer(r'url\(["\']?([^"\')\s]+\.(?:jpg|jpeg|png|webp)(?:\?[^"\')\s]*)?)["\']?\)', html, re.I):
        candidates.append(m.group(1))
    # 3. <img src=...>
    for m in re.finditer(r'<img[^>]+src=["\']([^"\']+\.(?:jpg|jpeg|png|webp)(?:\?[^"\']*)?)["\']', html, re.I):
        candidates.append(m.group(1))

    skip_words = ("logo", "icon", "favicon", "sponsor", "badge", "avatar", "chair", "committee", "sprite", "button", "twitter", "facebook", "linkedin", "acm", "ieee", "cvf", "qr")
    out, seen = [], set()
    for raw in candidates:
        u = urllib.parse.urljoin(base_url, raw.strip())
        low = u.lower()
        if u in seen or not low.startswith(("http://", "https://")):
            continue
        if any(w in low for w in skip_words):
            continue
        seen.add(u)
        out.append(u)
    return out


def validate_and_save(data: bytes, dest: Path, min_w: int = 700, min_h: int = 260) -> tuple[bool, tuple[int, int]]:
    try:
        im = Image.open(io.BytesIO(data))
        w, h = im.size
        if w < min_w or h < min_h:
            return False, (w, h)
        ratio = w / max(h, 1)
        if ratio < 1.15 or ratio > 4.5:
            return False, (w, h)
        im = im.convert("RGB")
        if w > 1440:
            nh = int(h * 1440 / w)
            im = im.resize((1440, nh), Image.Resampling.LANCZOS)
        im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        return True, im.size
    except Exception:
        return False, (0, 0)


def try_official_site(urls: list[str], dest: Path) -> dict | None:
    for page_url in urls:
        if not page_url:
            continue
        raw = fetch_bytes(page_url, timeout=10)
        if not raw:
            continue
        html = raw.decode("utf-8", errors="ignore")
        imgs = extract_candidate_images(html, page_url)
        best = None
        for img_url in imgs[:10]:
            b = fetch_bytes(img_url, timeout=10, referer=page_url)
            if not b or len(b) < 25000:
                continue
            try:
                im = Image.open(io.BytesIO(b))
                w, h = im.size
                ratio = w / max(h, 1)
                if w >= 700 and h >= 260 and 1.15 <= ratio <= 4.5:
                    score = w * h * (1.2 if any(k in img_url.lower() for k in ("banner", "hero", "header", "bg", "city", "skyline", "cover", "slide")) else 1.0)
                    if best is None or score > best[0]:
                        best = (score, b, img_url, page_url)
            except Exception:
                continue
        if best:
            ok, sz = validate_and_save(best[1], dest)
            if ok:
                return {"source_url": best[2], "page_url": best[3], "origin": "official", "size": f"{sz[0]}x{sz[1]}"}
    return None


def try_wikimedia(query: str, dest: Path) -> dict | None:
    api = (
        "https://commons.wikimedia.org/w/api.php?action=query&format=json"
        "&generator=search&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1440"
        f"&gsrsearch={urllib.parse.quote(query)}"
    )
    raw = fetch_bytes(api, timeout=12)
    if not raw:
        return None
    try:
        pages = (json.loads(raw.decode("utf-8")).get("query") or {}).get("pages") or {}
    except Exception:
        return None
    ranked = []
    for p in pages.values():
        ii = (p.get("imageinfo") or [{}])[0]
        mime = ii.get("mime", "")
        if mime not in ("image/jpeg", "image/png", "image/webp"):
            continue
        w, h = ii.get("width", 0), ii.get("height", 0)
        if w < 900 or h < 450:
            continue
        ratio = w / max(h, 1)
        if not (1.25 <= ratio <= 3.0):
            continue
        url = ii.get("thumburl") or ii.get("url")
        if url:
            ranked.append((w * h, url, p.get("title", "")))
    ranked.sort(reverse=True)
    for _, img_url, title in ranked[:5]:
        b = fetch_bytes(img_url, timeout=12)
        if not b:
            continue
        ok, sz = validate_and_save(b, dest)
        if ok:
            return {"source_url": img_url, "page_url": f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}", "origin": "wikimedia", "size": f"{sz[0]}x{sz[1]}"}
    return None


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    conf = json.loads(CONF_JSON.read_text(encoding="utf-8"))
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}

    for v in conf.get("venues", []):
        title = v["title"]
        slug = slugify(title)
        dest = OUT_DIR / f"{slug}.jpg"
        if title in manifest and dest.exists() and dest.stat().st_size > 15000:
            print(f"[skip] {title} -> {manifest[title]['image']} ({manifest[title]['origin']})")
            continue

        # Collect candidate official URLs (newest first)
        urls = []
        if v.get("link"):
            urls.append(v["link"])
        for c in reversed(v.get("confs") or []):
            if c.get("link") and c["link"] not in urls:
                urls.append(c["link"])

        res = try_official_site(urls[:3], dest)
        if not res:
            place = (v.get("next") or {}).get("place") or (v["confs"][-1].get("place") if v.get("confs") else "")
            q = HOST_CITY_FALLBACK.get(title) or (f"{place} skyline" if place else f"{title} city skyline")
            res = try_wikimedia(q, dest)

        if res:
            manifest[title] = {"image": f"assets/venues/{slug}.jpg", **res}
            print(f"[ok]   {title:16s} ({res['origin']:9s} {res['size']}) <- {res['source_url'][:80]}")
        else:
            print(f"[miss] {title}")

    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Done: {len(manifest)}/{len(conf.get('venues', []))} banners saved.")


if __name__ == "__main__":
    main()
