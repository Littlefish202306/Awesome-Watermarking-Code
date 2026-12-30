#!/usr/bin/env python3
"""Unified 3D (3DGS / Point Cloud / Mesh) Watermarking Benchmark Runner.

Evaluates 3D watermarking methods under identical Gaussian pruning, attribute/coordinate noise,
and quantization attacks, exporting CSV + Markdown comparison tables.
"""
from __future__ import annotations

import argparse
import csv
from pathlib import Path
from typing import Dict, List

import numpy as np

from attacks import DEFAULT_3D_ATTACKS, compute_attr_psnr, exact_binomial_pvalue


class Base3DWatermarker:
    name = "base"
    num_bits = 32

    def embed(self, xyz: np.ndarray, feats: np.ndarray, bits: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        raise NotImplementedError

    def extract(self, xyz: np.ndarray, feats: np.ndarray) -> np.ndarray:
        raise NotImplementedError


class GaussianSpreadBaseline(Base3DWatermarker):
    """Zero-dependency 3DGS SH-feature spread-spectrum baseline for immediate pipeline validation."""
    name = "gaussian_spread"
    num_bits = 32

    def __init__(self, alpha: float = 0.04) -> None:
        self.alpha = alpha

    def _pn(self, n_pts: int, dim: int) -> np.ndarray:
        rng = np.random.default_rng(2026)
        return rng.choice([-1.0, 1.0], size=(self.num_bits, n_pts, dim)).astype(np.float32)

    def embed(self, xyz: np.ndarray, feats: np.ndarray, bits: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        pn = self._pn(feats.shape[0], feats.shape[1])
        signs = (2.0 * bits.astype(np.float32) - 1.0)[:, None, None]
        delta = np.sum(signs * pn, axis=0) / np.sqrt(self.num_bits) * self.alpha
        return xyz.copy(), (feats + delta).astype(np.float32)

    def extract(self, xyz: np.ndarray, feats: np.ndarray) -> np.ndarray:
        pn = self._pn(feats.shape[0], feats.shape[1])
        centered = feats - feats.mean(axis=0, keepdims=True)
        corr = np.tensordot(pn, centered, axes=([1, 2], [0, 1]))
        return (corr > 0).astype(int)


REGISTRY = {
    "gaussian_spread": lambda: GaussianSpreadBaseline(),
}


def load_3d_samples(input_dir: Path) -> List[tuple[str, np.ndarray, np.ndarray]]:
    files = sorted(input_dir.glob("*.npz")) if input_dir.exists() else []
    if files:
        out = []
        for p in files:
            d = np.load(str(p))
            out.append((p.name, d["xyz"].astype(np.float32), d["feats"].astype(np.float32)))
        return out
    # Synthetic 10,000-Gaussian 3DGS cloud (xyz + RGB/SH DC features)
    rng = np.random.default_rng(7)
    xyz = rng.normal(0.0, 1.0, size=(10000, 3)).astype(np.float32)
    feats = rng.uniform(0.0, 1.0, size=(10000, 3)).astype(np.float32)
    return [("synthetic_10k_3dgs.npz", xyz, feats)]


def main() -> None:
    ap = argparse.ArgumentParser(description="Unified 3D (3DGS / Mesh) Watermarking Benchmark")
    ap.add_argument("--methods", default="gaussian_spread", help="Comma-separated: " + ",".join(REGISTRY))
    ap.add_argument("--mirror", choices=["local", "modelscope", "hf"], default="local")
    ap.add_argument("--input", type=Path, default=Path("./samples"))
    ap.add_argument("--out", type=Path, default=Path("./results"))
    args = ap.parse_args()

    args.out.mkdir(parents=True, exist_ok=True)
    samples = load_3d_samples(args.input)
    rng = np.random.default_rng(1234)
    rows: List[Dict[str, object]] = []
    summary: Dict[str, Dict[str, List[float]]] = {}

    for m_name in [m.strip() for m in args.methods.split(",") if m.strip()]:
        wm = REGISTRY[m_name]()
        summary[m_name] = {"Attr-PSNR": [], **{k: [] for k in DEFAULT_3D_ATTACKS}}
        for fname, xyz, feats in samples:
            bits = rng.integers(0, 2, size=(wm.num_bits,))
            wm_xyz, wm_feats = wm.embed(xyz, feats, bits)
            psnr = compute_attr_psnr(feats, wm_feats)
            summary[m_name]["Attr-PSNR"].append(psnr)
            for atk_name, atk_fn in DEFAULT_3D_ATTACKS.items():
                a_xyz, a_feats = atk_fn(wm_xyz, wm_feats)
                pred = wm.extract(a_xyz, a_feats)
                acc = float(np.mean(bits == pred))
                pval = exact_binomial_pvalue(wm.num_bits, int(np.sum(bits == pred)))
                summary[m_name][atk_name].append(acc)
                rows.append({"method": m_name, "sample": fname, "attr_psnr": round(psnr, 2), "attack": atk_name, "bit_acc": round(acc, 4), "p_value": f"{pval:.2e}"})

    csv_path = args.out / "benchmark_results.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    atk_cols = list(DEFAULT_3D_ATTACKS.keys())
    headers = ["Method", "Attr-PSNR (dB)", *atk_cols]
    md = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for m_name, st in summary.items():
        vals = [m_name, f"{np.mean(st['Attr-PSNR']):.2f}"] + [f"{np.mean(st[a]) * 100:.1f}%" for a in atk_cols]
        md.append("| " + " | ".join(vals) + " |")
    (args.out / "benchmark_summary.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print("\n".join(md))


if __name__ == "__main__":
    main()
