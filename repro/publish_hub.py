#!/usr/bin/env python3
"""Publish carrier-unified watermarking repro suites (image / audio / 3d)
simultaneously to ModelScope (魔搭社区) and Hugging Face Hub.

Usage:
    export MODELSCOPE_API_TOKEN="..."
    export HF_TOKEN="..."
    python repro/publish_hub.py --platform both --modality all --namespace Littlefish202306
"""
from __future__ import annotations

import argparse
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODALITIES = ("image", "audio", "3d")
IGNORE_PATTERNS = ["__pycache__", "*.pyc", ".DS_Store", "results/*", "*.egg-info"]


def push_huggingface(local_dir: Path, repo_id: str, token: str, private: bool) -> None:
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
    ap.add_argument("--namespace", required=True, help="Your ModelScope / Hugging Face username or org.")
    ap.add_argument("--prefix", default="wm-repro", help="Repo name prefix (default: wm-repro -> wm-repro-image).")
    ap.add_argument("--private", action="store_true", help="Create private repositories.")
    args = ap.parse_args()

    targets = list(MODALITIES) if args.modality == "all" else [args.modality]
    for mod in targets:
        local_dir = ROOT / mod
        if not local_dir.is_dir():
            raise SystemExit(f"Missing modality directory: {local_dir}")
        repo_id = f"{args.namespace}/{args.prefix}-{mod}"

        if args.platform in ("huggingface", "both"):
            hf_token = os.environ.get("HF_TOKEN") or os.environ.get("HUGGINGFACE_HUB_TOKEN")
            if not hf_token:
                raise SystemExit("Missing HF_TOKEN environment variable for Hugging Face upload.")
            push_huggingface(local_dir, repo_id, hf_token, args.private)

        if args.platform in ("modelscope", "both"):
            ms_token = os.environ.get("MODELSCOPE_API_TOKEN")
            if not ms_token:
                raise SystemExit("Missing MODELSCOPE_API_TOKEN environment variable for ModelScope upload.")
            push_modelscope(local_dir, repo_id, ms_token, args.private)


if __name__ == "__main__":
    main()
