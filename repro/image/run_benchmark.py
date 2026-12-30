#!/usr/bin/env python3
"""Unified Image Watermarking Benchmark Runner.

Supports fair side-by-side evaluation across same-carrier image watermarking baselines
(HiDDeN, StegaStamp-PyTorch, MBRS, TrustMark, WAM, plus a built-in Spread-Spectrum sanity baseline)
with automatic checkpoint download from ModelScope (China) or Hugging Face Hub.

Example:
    python run_benchmark.py --methods spread_spectrum,hidden,stegastamp,mbrs --mirror modelscope --input ./samples --out ./results
"""
from __future__ import annotations

import argparse
import csv
from pathlib import Path
from typing import Dict, List

import numpy as np
from PIL import Image

from attacks import DEFAULT_ATTACKS, bit_accuracy, compute_psnr, compute_ssim, exact_binomial_pvalue, to_np, to_pil


def fetch_checkpoint(method: str, mirror: str, repo_id: str, cache_dir: Path) -> Path:
    """Download method checkpoint from ModelScope or Hugging Face if not present locally."""
    local_dir = cache_dir / method
    if local_dir.exists() and any(local_dir.iterdir()):
        return local_dir
    if mirror == "local":
        return local_dir
    if mirror == "modelscope":
        from modelscope.hub.snapshot_download import snapshot_download
        snapshot_download(repo_id, allow_patterns=[f"checkpoints/{method}/*"], local_dir=str(cache_dir.parent))
    elif mirror == "hf":
        from huggingface_hub import snapshot_download
        snapshot_download(repo_id, allow_patterns=[f"checkpoints/{method}/*"], local_dir=str(cache_dir.parent))
    return local_dir


class BaseImageWatermarker:
    name: str = "base"
    num_bits: int = 32

    def __init__(self, ckpt_dir: Path | None = None, device: str = "cpu") -> None:
        self.ckpt_dir = ckpt_dir
        self.device = device

    def embed(self, image: Image.Image, bits: np.ndarray) -> Image.Image:
        raise NotImplementedError

    def extract(self, image: Image.Image) -> np.ndarray:
        raise NotImplementedError


class SpreadSpectrumBaseline(BaseImageWatermarker):
    """Zero-checkpoint spread-spectrum baseline for immediate pipeline verification."""
    name = "spread_spectrum"
    num_bits = 32

    def __init__(self, ckpt_dir: Path | None = None, device: str = "cpu", alpha: float = 4.0) -> None:
        super().__init__(ckpt_dir, device)
        self.alpha = alpha

    def _patterns(self, h: int, w: int) -> np.ndarray:
        rng = np.random.default_rng(2026)
        return rng.choice([-1.0, 1.0], size=(self.num_bits, h, w)).astype(np.float32)

    def embed(self, image: Image.Image, bits: np.ndarray) -> Image.Image:
        arr = to_np(image)
        h, w, _ = arr.shape
        pats = self._patterns(h, w)
        signs = (2.0 * bits.astype(np.float32) - 1.0)[:, None, None]
        delta = np.sum(signs * pats, axis=0) / np.sqrt(self.num_bits) * self.alpha
        arr[:, :, 0] += delta
        arr[:, :, 1] += delta
        arr[:, :, 2] += delta
        return to_pil(arr)

    def extract(self, image: Image.Image) -> np.ndarray:
        arr = to_np(image)
        lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
        lum = lum - lum.mean()
        pats = self._patterns(lum.shape[0], lum.shape[1])
        corr = np.tensordot(pats, lum, axes=([1, 2], [0, 1]))
        return (corr > 0).astype(int)


class TrustMarkAdapter(BaseImageWatermarker):
    """Adapter for Adobe TrustMark (`pip install trustmark`)."""
    name = "trustmark"
    num_bits = 100

    def __init__(self, ckpt_dir: Path | None = None, device: str = "cpu") -> None:
        super().__init__(ckpt_dir, device)
        from trustmark import TrustMark
        self.tm = TrustMark(verbose=False, model_type="Q")

    def embed(self, image: Image.Image, bits: np.ndarray) -> Image.Image:
        msg = "".join(str(int(b)) for b in bits[: self.num_bits])
        return self.tm.encode(image, msg, MODE="binary")

    def extract(self, image: Image.Image) -> np.ndarray:
        decoded, present, _ = self.tm.decode(image, MODE="binary")
        if not present or not decoded:
            return np.zeros(self.num_bits, dtype=int)
        return np.array([int(c) for c in decoded[: self.num_bits]], dtype=int)


class TorchCheckpointAdapter(BaseImageWatermarker):
    """Generic PyTorch encoder/decoder adapter for HiDDeN, StegaStamp (PyTorch), MBRS, and WAM.

    Place TorchScript (`encoder.ts`, `decoder.ts`) or standard checkpoints inside:
        repro/image/checkpoints/<method>/
    """
    def __init__(self, method: str, num_bits: int, img_size: int, ckpt_dir: Path, device: str = "cpu") -> None:
        super().__init__(ckpt_dir, device)
        self.name = method
        self.num_bits = num_bits
        self.img_size = img_size
        import torch
        enc_path = ckpt_dir / "encoder.ts"
        dec_path = ckpt_dir / "decoder.ts"
        if not (enc_path.exists() and dec_path.exists()):
            raise FileNotFoundError(
                f"[{method}] Expected TorchScript weights at {enc_path} and {dec_path}. "
                f"Download from ModelScope/HF (--mirror modelscope|hf) or export your {method} weights."
            )
        self.encoder = torch.jit.load(str(enc_path), map_location=device).eval()
        self.decoder = torch.jit.load(str(dec_path), map_location=device).eval()

    def embed(self, image: Image.Image, bits: np.ndarray) -> Image.Image:
        import torch
        orig_size = image.size
        x = to_np(image.resize((self.img_size, self.img_size), Image.BICUBIC)) / 127.5 - 1.0
        tx = torch.from_numpy(x).permute(2, 0, 1).unsqueeze(0).to(self.device)
        tb = torch.from_numpy(bits.astype(np.float32)).unsqueeze(0).to(self.device)
        with torch.no_grad():
            y = self.encoder(tx, tb).squeeze(0).permute(1, 2, 0).cpu().numpy()
        return to_pil((y + 1.0) * 127.5).resize(orig_size, Image.BICUBIC)

    def extract(self, image: Image.Image) -> np.ndarray:
        import torch
        x = to_np(image.resize((self.img_size, self.img_size), Image.BICUBIC)) / 127.5 - 1.0
        tx = torch.from_numpy(x).permute(2, 0, 1).unsqueeze(0).to(self.device)
        with torch.no_grad():
            logits = self.decoder(tx).squeeze(0).cpu().numpy()
        return (logits > 0.5).astype(int)


REGISTRY = {
    "spread_spectrum": lambda ckpt, dev: SpreadSpectrumBaseline(ckpt, dev),
    "trustmark": lambda ckpt, dev: TrustMarkAdapter(ckpt, dev),
    "hidden": lambda ckpt, dev: TorchCheckpointAdapter("hidden", 30, 128, ckpt, dev),
    "stegastamp": lambda ckpt, dev: TorchCheckpointAdapter("stegastamp", 100, 400, ckpt, dev),
    "mbrs": lambda ckpt, dev: TorchCheckpointAdapter("mbrs", 30, 128, ckpt, dev),
    "wam": lambda ckpt, dev: TorchCheckpointAdapter("wam", 32, 256, ckpt, dev),
}


def load_samples(input_dir: Path) -> List[tuple[str, Image.Image]]:
    exts = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}
    files = sorted(p for p in input_dir.glob("*") if p.suffix.lower() in exts) if input_dir.exists() else []
    if files:
        return [(p.name, Image.open(p).convert("RGB")) for p in files]
    # Generate a deterministic synthetic 256x256 sample so the suite runs out-of-the-box
    y, x = np.mgrid[0:256, 0:256]
    arr = np.stack([(x % 256), (y % 256), ((x + y) // 2 % 256)], axis=-1).astype(np.float32)
    return [("synthetic_demo.png", to_pil(arr))]


def main() -> None:
    ap = argparse.ArgumentParser(description="Unified Image Watermarking Benchmark")
    ap.add_argument("--methods", default="spread_spectrum", help="Comma-separated methods: " + ",".join(REGISTRY))
    ap.add_argument("--mirror", choices=["local", "modelscope", "hf"], default="local")
    ap.add_argument("--repo-id", default="Littlefish202306/wm-repro-image")
    ap.add_argument("--input", type=Path, default=Path("./samples"))
    ap.add_argument("--out", type=Path, default=Path("./results"))
    ap.add_argument("--device", default="cpu")
    args = ap.parse_args()

    args.out.mkdir(parents=True, exist_ok=True)
    ckpt_root = Path(__file__).resolve().parent / "checkpoints"
    samples = load_samples(args.input)
    rng = np.random.default_rng(1234)

    rows: List[Dict[str, object]] = []
    summary: Dict[str, Dict[str, List[float]]] = {}

    for m_name in [m.strip() for m in args.methods.split(",") if m.strip()]:
        if m_name not in REGISTRY:
            raise SystemExit(f"Unknown method '{m_name}'. Available: {', '.join(REGISTRY)}")
        ckpt_dir = fetch_checkpoint(m_name, args.mirror, args.repo_id, ckpt_root) if m_name != "spread_spectrum" else ckpt_root
        wm = REGISTRY[m_name](ckpt_dir, args.device)
        summary[m_name] = {"PSNR": [], "SSIM": [], **{k: [] for k in DEFAULT_ATTACKS}}

        for fname, img in samples:
            bits = rng.integers(0, 2, size=(wm.num_bits,))
            wm_img = wm.embed(img, bits)
            psnr = compute_psnr(img, wm_img)
            ssim = compute_ssim(img, wm_img)
            summary[m_name]["PSNR"].append(psnr)
            summary[m_name]["SSIM"].append(ssim)

            for atk_name, atk_fn in DEFAULT_ATTACKS.items():
                attacked = atk_fn(wm_img)
                pred = wm.extract(attacked)
                acc = bit_accuracy(bits, pred)
                matched = int(np.sum(bits == pred))
                pval = exact_binomial_pvalue(wm.num_bits, matched)
                summary[m_name][atk_name].append(acc)
                rows.append({
                    "method": m_name, "sample": fname, "bits": wm.num_bits,
                    "psnr": round(psnr, 2), "ssim": round(ssim, 4),
                    "attack": atk_name, "bit_acc": round(acc, 4), "p_value": f"{pval:.2e}",
                })

    csv_path = args.out / "benchmark_results.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    atk_cols = list(DEFAULT_ATTACKS.keys())
    headers = ["Method", "PSNR (dB)", "SSIM", *atk_cols]
    md_lines = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for m_name, stats in summary.items():
        vals = [m_name, f"{np.mean(stats['PSNR']):.2f}", f"{np.mean(stats['SSIM']):.4f}"] + [
            f"{np.mean(stats[a]) * 100:.1f}%" for a in atk_cols
        ]
        md_lines.append("| " + " | ".join(vals) + " |")
    md_path = args.out / "benchmark_summary.md"
    md_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    print(f"Saved CSV -> {csv_path}\nSaved Markdown -> {md_path}\n")
    print("\n".join(md_lines))


if __name__ == "__main__":
    main()
