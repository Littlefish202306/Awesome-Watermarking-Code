"""Standardized 3D (3DGS / Point Cloud / Mesh) watermark attack suite and metrics."""
from __future__ import annotations

import math
from typing import Callable, Dict

import numpy as np


def attack_identity(xyz: np.ndarray, feats: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    return xyz.copy(), feats.copy()


def attack_gaussian_noise(sigma: float) -> Callable[[np.ndarray, np.ndarray], tuple[np.ndarray, np.ndarray]]:
    def _fn(xyz: np.ndarray, feats: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        rng = np.random.default_rng(42)
        return xyz + rng.normal(0.0, sigma, size=xyz.shape).astype(np.float32), feats + rng.normal(0.0, sigma, size=feats.shape).astype(np.float32)
    return _fn


def attack_pruning(drop_ratio: float) -> Callable[[np.ndarray, np.ndarray], tuple[np.ndarray, np.ndarray]]:
    def _fn(xyz: np.ndarray, feats: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        rng = np.random.default_rng(42)
        mask = rng.random(len(xyz)) >= drop_ratio
        # Zero-out pruned Gaussians/points to preserve index alignment for evaluation
        out_xyz, out_feats = xyz.copy(), feats.copy()
        out_xyz[~mask] = 0.0
        out_feats[~mask] = 0.0
        return out_xyz, out_feats
    return _fn


def attack_quantize(bits: int) -> Callable[[np.ndarray, np.ndarray], tuple[np.ndarray, np.ndarray]]:
    def _fn(xyz: np.ndarray, feats: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        levels = float((1 << bits) - 1)
        f_min, f_max = feats.min(), feats.max()
        q = np.round((feats - f_min) / (f_max - f_min + 1e-8) * levels) / levels * (f_max - f_min) + f_min
        return xyz.copy(), q.astype(np.float32)
    return _fn


DEFAULT_3D_ATTACKS: Dict[str, Callable[[np.ndarray, np.ndarray], tuple[np.ndarray, np.ndarray]]] = {
    "Clean": attack_identity,
    "Noise-0.01": attack_gaussian_noise(0.01),
    "Noise-0.03": attack_gaussian_noise(0.03),
    "Prune-20%": attack_pruning(0.20),
    "Prune-40%": attack_pruning(0.40),
    "Quant-8bit": attack_quantize(8),
}


def compute_attr_psnr(orig: np.ndarray, wm: np.ndarray) -> float:
    mse = float(np.mean((orig - wm) ** 2))
    peak = max(1.0, float(np.max(np.abs(orig))))
    return 99.0 if mse < 1e-10 else 10.0 * math.log10((peak ** 2) / mse)


def exact_binomial_pvalue(n_bits: int, matched: int) -> float:
    log2 = math.log(2.0)
    total = 0.0
    for j in range(matched, n_bits + 1):
        log_p = math.lgamma(n_bits + 1) - math.lgamma(j + 1) - math.lgamma(n_bits - j + 1) - n_bits * log2
        total += math.exp(log_p)
    return min(1.0, total)
