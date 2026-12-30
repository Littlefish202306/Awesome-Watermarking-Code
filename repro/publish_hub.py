#!/usr/bin/env python3
"""Publish carrier-unified watermarking repro suites (image / audio / 3d)
simultaneously to ModelScope (魔搭社区) and Hugging Face Hub.

Usage:
    export MODELSCOPE_API_TOKEN="..."
    export HF_TOKEN="..."
    python repro/publish_hub.py --platform both --modality all
    # Optional custom namespaces (auto-detected from tokens if omitted):
    python repro/publish_hub.py --hf-namespace FishNew --ms-namespace littlefish202306
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODALITIES = ("image", "audio", "3d")
IGNORE_PATTERNS = ["__pycache__", "*.pyc", ".DS_Store", "results/*", "*.egg-info"]
IGNORE_NAMES = {"__pycache__", ".DS_Store"}


def _make_readme(mod: str, repo_name: str, hf_ns: str, ms_ns: str) -> str:
    return (
        f"---\nlicense: apache-2.0\ntags:\n- watermarking\n- {mod}\n- reproducibility\n---\n\n"
        f"# Unified {mod.upper()} Watermarking Reproduction Suite\n\n"
        f"Part of [Awesome-Watermarking-Code](https://github.com/Littlefish202306/Awesome-Watermarking-Code) "
        f"([Website](https://littlefish202306.github.io/Awesome-Watermarking-Code/)).\n\n"
        f"- **Hugging Face**: `https://huggingface.co/{hf_ns}/{repo_name}`\n"
        f"- **ModelScope (魔搭)**: `https://modelscope.cn/models/{ms_ns}/{repo_name}`\n"
    )


def detect_hf_user(token: str) -> str:
    req = urllib.request.Request(
        "https://huggingface.co/api/whoami-v2",
        headers={"Authorization": f"Bearer {token}"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))["name"]


def detect_ms_user(token: str) -> str:
    req = urllib.request.Request(
        "https://modelscope.cn/api/v1/login",
        data=json.dumps({"AccessToken": token}).encode("utf-8"),
        headers={"Content-Type": "application/json", "User-Agent": "modelscope/1.20.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        data = json.loads(r.read().decode("utf-8")).get("Data") or {}
        return data.get("Username") or data.get("Name") or ""


def push_huggingface(local_dir: Path, repo_id: str, token: str, private: bool, readme_text: str) -> None:
    try:
        from huggingface_hub import HfApi

        api = HfApi(token=token)
        api.create_repo(repo_id=repo_id, repo_type="model", exist_ok=True, private=private)
        api.upload_folder(
            folder_path=str(local_dir),
            repo_id=repo_id,
            repo_type="model",
            ignore_patterns=IGNORE_PATTERNS,
            commit_message=f"sync unified watermarking repro suite ({local_dir.name})",
        )
        print(f"[Hugging Face] Uploaded {local_dir} -> https://huggingface.co/{repo_id}")
        return
    except ImportError:
        pass

    # Zero-dependency fallback via Hugging Face Hub HTTP Commit API
    ns, repo_name = repo_id.split("/", 1)

    def hf_req(url: str, data: bytes, content_type: str = "application/json") -> tuple[int, str]:
        req = urllib.request.Request(
            url,
            data=data,
            headers={"Authorization": f"Bearer {token}", "Content-Type": content_type},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, r.read().decode("utf-8", errors="ignore")
        except urllib.error.HTTPError as e:
            return e.code, e.read().decode("utf-8", errors="ignore")

    code, body = hf_req(
        "https://huggingface.co/api/repos/create",
        json.dumps({"type": "model", "name": repo_name, "private": private}).encode("utf-8"),
    )
    if code not in (200, 201, 409):
        raise SystemExit(f"[Hugging Face] Failed to create {repo_id}: {code} {body[:200]}")

    lines = [json.dumps({"key": "header", "value": {"summary": f"sync unified watermarking repro suite ({local_dir.name})"}})]
    lines.append(json.dumps({
        "key": "file",
        "value": {"content": base64.b64encode(readme_text.encode("utf-8")).decode(), "path": "README.md", "encoding": "base64"},
    }))
    for p in sorted(local_dir.rglob("*")):
        if not p.is_file() or any(part in IGNORE_NAMES or part.endswith(".pyc") for part in p.parts):
            continue
        rel = p.relative_to(local_dir).as_posix()
        lines.append(json.dumps({
            "key": "file",
            "value": {"content": base64.b64encode(p.read_bytes()).decode(), "path": rel, "encoding": "base64"},
        }))
    code2, body2 = hf_req(
        f"https://huggingface.co/api/models/{repo_id}/commit/main",
        ("\n".join(lines) + "\n").encode("utf-8"),
        content_type="application/x-ndjson",
    )
    if code2 not in (200, 201):
        raise SystemExit(f"[Hugging Face] Upload failed for {repo_id}: {code2} {body2[:200]}")
    print(f"[Hugging Face] Uploaded {local_dir} -> https://huggingface.co/{repo_id}")


def push_modelscope(local_dir: Path, repo_id: str, token: str, private: bool) -> None:
    from modelscope.hub.api import HubApi
    from modelscope.hub.constants import ModelVisibility

    api = HubApi()
    api.login(token)
    visibility = ModelVisibility.PRIVATE if private else ModelVisibility.PUBLIC
    try:
        api.create_model(model_id=repo_id, visibility=visibility, license="Apache License 2.0")
    except Exception as exc:
        print(f"[ModelScope] Repo may already exist ({repo_id}): {exc}")
    api.upload_folder(
        repo_id=repo_id,
        folder_path=str(local_dir),
        commit_message=f"sync unified watermarking repro suite ({local_dir.name})",
        ignore_file_pattern=IGNORE_PATTERNS,
    )
    print(f"[ModelScope] Uploaded {local_dir} -> https://modelscope.cn/models/{repo_id}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Upload modality repro suites to ModelScope & Hugging Face.")
    ap.add_argument("--platform", choices=["modelscope", "huggingface", "both"], default="both")
    ap.add_argument("--modality", choices=["image", "audio", "3d", "all"], default="all")
    ap.add_argument("--namespace", default="", help="Shared username/org (fallback if platform-specific unset).")
    ap.add_argument("--hf-namespace", default="", help="Hugging Face username/org (auto-detected from HF_TOKEN if omitted).")
    ap.add_argument("--ms-namespace", default="", help="ModelScope username/org (auto-detected from MODELSCOPE_API_TOKEN if omitted).")
    ap.add_argument("--prefix", default="wm-repro", help="Repo name prefix (default: wm-repro -> wm-repro-image).")
    ap.add_argument("--private", action="store_true", help="Create private repositories.")
    args = ap.parse_args()

    hf_token = os.environ.get("HF_TOKEN") or os.environ.get("HUGGINGFACE_HUB_TOKEN") or ""
    ms_token = os.environ.get("MODELSCOPE_API_TOKEN") or ""

    hf_ns = args.hf_namespace or args.namespace or (detect_hf_user(hf_token) if hf_token and args.platform in ("huggingface", "both") else "")
    ms_ns = args.ms_namespace or args.namespace or (detect_ms_user(ms_token) if ms_token and args.platform in ("modelscope", "both") else "")

    targets = list(MODALITIES) if args.modality == "all" else [args.modality]
    for mod in targets:
        local_dir = ROOT / mod
        if not local_dir.is_dir():
            raise SystemExit(f"Missing modality directory: {local_dir}")
        repo_name = f"{args.prefix}-{mod}"

        if args.platform in ("huggingface", "both"):
            if not hf_token:
                raise SystemExit("Missing HF_TOKEN environment variable for Hugging Face upload.")
            readme_text = _make_readme(mod, repo_name, hf_ns, ms_ns or hf_ns)
            push_huggingface(local_dir, f"{hf_ns}/{repo_name}", hf_token, args.private, readme_text)

        if args.platform in ("modelscope", "both"):
            if not ms_token:
                raise SystemExit("Missing MODELSCOPE_API_TOKEN environment variable for ModelScope upload.")
            push_modelscope(local_dir, f"{ms_ns}/{repo_name}", ms_token, args.private)


if __name__ == "__main__":
    main()
