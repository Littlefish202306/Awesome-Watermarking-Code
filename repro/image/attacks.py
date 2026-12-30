"""Standardized image watermark attack suite and quality/statistical metrics."""
from __future__ import annotations

import io
import math
from typing import Callable, Dict

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter


def to_pil(arr: np.ndarray) -> Image.Image:
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


def to_np(img: Image.Image) -> np.ndarray:
    return np.asarray(img.convert("RGB"), dtype=np.float32)


def attack_identity(img: Image.Image) -> Image.Image:
    return img.copy()


def attack_jpeg(quality: int) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        buf = io.BytesIO()
        img.save(buf, format="JPEG", quality=quality)
        buf.seek(0)
        return Image.open(buf).convert("RGB")
    return _fn


def attack_gaussian_noise(sigma: float) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        rng = np.random.default_rng(42)
        arr = to_np(img) + rng.normal(0.0, sigma, size=(img.height, img.width, 3))
        return to_pil(arr)
    return _fn


def attack_gaussian_blur(radius: float) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        return img.filter(ImageFilter.GaussianBlur(radius=radius))
    return _fn


def attack_resize(scale: float) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        w, h = img.size
        small = img.resize((max(16, int(w * scale)), max(16, int(h * scale))), Image.BICUBIC)
        return small.resize((w, h), Image.BICUBIC)
    return _fn


def attack_center_crop(keep_ratio: float) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        w, h = img.size
        cw, ch = int(w * keep_ratio), int(h * keep_ratio)
        left, top = (w - cw) // 2, (h - ch) // 2
        cropped = img.crop((left, top, left + cw, top + ch))
        return cropped.resize((w, h), Image.BICUBIC)
    return _fn


def attack_brightness(factor: float) -> Callable[[Image.Image], Image.Image]:
    def _fn(img: Image.Image) -> Image.Image:
        return ImageEnhance.Brightness(img).enhance(factor)
    return _fn


DEFAULT_ATTACKS: Dict[str, Callable[[Image.Image], Image.Image]] = {
    "Clean": attack_identity,
    "JPEG-70": attack_jpeg(70),
    "JPEG-50": attack_jpeg(50),
    "Noise-10": attack_gaussian_noise(10.0),
    "Blur-1.5": attack_gaussian_blur(1.5),
    "Resize-0.5x": attack_resize(0.5),
    "Crop-80%": attack_center_crop(0.8),
    "Bright-1.2x": attack_brightness(1.2),
}


def compute_psnr(orig: Image.Image, wm: Image.Image) -> float:
    a, b = to_np(orig), to_np(wm.resize(orig.size, Image.BICUBIC))
    mse = float(np.mean((a - b) ** 2))
    return 99.0 if mse < 1e-10 else 10.0 * math.log10((255.0 ** 2) / mse)


def compute_ssim(orig: Image.Image, wm: Image.Image) -> float:
    a, b = to_np(orig), to_np(wm.resize(orig.size, Image.BICUBIC))
    c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
    mu_a, mu_b = a.mean(), b.mean()
    var_a, var_b = a.var(), b.var()
    cov = float(np.mean((a - mu_a) * (b - mu_b)))
    return float(((2 * mu_a * mu_b + c1) * (2 * cov + c2)) / ((mu_a**2 + mu_b**2 + c1) * (var_a + var_b + c2)))


def bit_accuracy(bits_true: np.ndarray, bits_pred: np.ndarray) -> float:
    return float(np.mean(bits_true.astype(int) == bits_pred.astype(int)))


def exact_binomial_pvalue(n_bits: int, matched: int) -> float:
    """Exact one-sided p-value under H0: K ~ Binomial(n_bits, 0.5)."""
    log2 = math.log(2.0)
    total = 0.0
    for j in range(matched, n_bits + 1):
        log_p = math.lgamma(n_bits + 1) - math.lgamma(j + 1) - math.lgamma(n_bits - j + 1) - n_bits * log2
        total += math.exp(log_p)
    return min(1.0, total)
