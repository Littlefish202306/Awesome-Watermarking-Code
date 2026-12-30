"""Standardized audio watermark attack suite and SNR / bit-accuracy / p-value metrics."""
from __future__ import annotations

import math
from typing import Callable, Dict

import numpy as np


def attack_identity(wav: np.ndarray, sr: int) -> np.ndarray:
    return wav.copy()


def attack_gaussian_noise(snr_db: float) -> Callable[[np.ndarray, int], np.ndarray]:
    def _fn(wav: np.ndarray, sr: int) -> np.ndarray:
        rng = np.random.default_rng(42)
        sig_power = float(np.mean(wav ** 2)) + 1e-12
        noise_power = sig_power / (10.0 ** (snr_db / 10.0))
        return np.clip(wav + rng.normal(0.0, math.sqrt(noise_power), size=wav.shape), -1.0, 1.0).astype(np.float32)
    return _fn


def attack_lowpass(cutoff_hz: float) -> Callable[[np.ndarray, int], np.ndarray]:
    def _fn(wav: np.ndarray, sr: int) -> np.ndarray:
        spec = np.fft.rfft(wav)
        freqs = np.fft.rfftfreq(len(wav), d=1.0 / sr)
        spec[freqs > cutoff_hz] = 0.0
        return np.fft.irfft(spec, n=len(wav)).astype(np.float32)
    return _fn


def attack_resample(target_sr: int) -> Callable[[np.ndarray, int], np.ndarray]:
    def _fn(wav: np.ndarray, sr: int) -> np.ndarray:
        n_mid = max(16, int(len(wav) * target_sr / sr))
        t_orig = np.linspace(0.0, 1.0, len(wav))
        t_mid = np.linspace(0.0, 1.0, n_mid)
        down = np.interp(t_mid, t_orig, wav)
        return np.interp(t_orig, t_mid, down).astype(np.float32)
    return _fn


def attack_amplitude_scale(gain: float) -> Callable[[np.ndarray, int], np.ndarray]:
    def _fn(wav: np.ndarray, sr: int) -> np.ndarray:
        return np.clip(wav * gain, -1.0, 1.0).astype(np.float32)
    return _fn


DEFAULT_AUDIO_ATTACKS: Dict[str, Callable[[np.ndarray, int], np.ndarray]] = {
    "Clean": attack_identity,
    "Noise-20dB": attack_gaussian_noise(20.0),
    "Noise-10dB": attack_gaussian_noise(10.0),
    "Lowpass-4kHz": attack_lowpass(4000.0),
    "Resample-8kHz": attack_resample(8000),
    "Gain-0.7x": attack_amplitude_scale(0.7),
}


def compute_snr(orig: np.ndarray, wm: np.ndarray) -> float:
    n = min(len(orig), len(wm))
    sig = float(np.mean(orig[:n] ** 2)) + 1e-12
    err = float(np.mean((orig[:n] - wm[:n]) ** 2)) + 1e-12
    return 10.0 * math.log10(sig / err)


def exact_binomial_pvalue(n_bits: int, matched: int) -> float:
    log2 = math.log(2.0)
    total = 0.0
    for j in range(matched, n_bits + 1):
        log_p = math.lgamma(n_bits + 1) - math.lgamma(j + 1) - math.lgamma(n_bits - j + 1) - n_bits * log2
        total += math.exp(log_p)
    return min(1.0, total)
