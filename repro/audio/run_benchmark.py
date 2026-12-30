#!/usr/bin/env python3
"""Unified Audio Watermarking Benchmark Runner (AudioSeal, WavMark, Spread-Spectrum).

Supports ModelScope (China) & Hugging Face weight mirrors and outputs CSV + Markdown tables.
"""
from __future__ import annotations

import argparse
import csv
from pathlib import Path
from typing import Dict, List

import numpy as np

from attacks import DEFAULT_AUDIO_ATTACKS, compute_snr, exact_binomial_pvalue


class BaseAudioWatermarker:
    name = "base"
    num_bits = 16
    sample_rate = 16000

    def embed(self, wav: np.ndarray, sr: int, bits: np.ndarray) -> np.ndarray:
        raise NotImplementedError

    def extract(self, wav: np.ndarray, sr: int) -> np.ndarray:
        raise NotImplementedError


class SpreadSpectrumAudioBaseline(BaseAudioWatermarker):
    """Zero-dependency time-domain spread-spectrum audio baseline for instant verification."""
    name = "spread_spectrum"
    num_bits = 16

    def __init__(self, alpha: float = 0.015) -> None:
        self.alpha = alpha

    def _pn(self, n: int) -> np.ndarray:
        rng = np.random.default_rng(2026)
        return rng.choice([-1.0, 1.0], size=(self.num_bits, n)).astype(np.float32)

    def embed(self, wav: np.ndarray, sr: int, bits: np.ndarray) -> np.ndarray:
        pn = self._pn(len(wav))
        signs = (2.0 * bits.astype(np.float32) - 1.0)[:, None]
        delta = np.sum(signs * pn, axis=0) / np.sqrt(self.num_bits) * self.alpha
        return np.clip(wav + delta, -1.0, 1.0).astype(np.float32)

    def extract(self, wav: np.ndarray, sr: int) -> np.ndarray:
        pn = self._pn(len(wav))
        corr = pn @ (wav - wav.mean())
        return (corr > 0).astype(int)


class AudioSealAdapter(BaseAudioWatermarker):
    """Adapter for Meta AudioSeal (`pip install audioseal`)."""
    name = "audioseal"
    num_bits = 16

    def __init__(self, device: str = "cpu") -> None:
        import torch
        from audioseal import AudioSeal
        self.device = device
        self.gen = AudioSeal.load_generator("audioseal_wm_16bits").to(device)
        self.det = AudioSeal.load_detector("audioseal_detector_16bits").to(device)
        self._torch = torch

    def embed(self, wav: np.ndarray, sr: int, bits: np.ndarray) -> np.ndarray:
        t = self._torch.from_numpy(wav).float().view(1, 1, -1).to(self.device)
        msg = self._torch.from_numpy(bits.astype(np.int64)).view(1, -1).to(self.device)
        with self._torch.no_grad():
            out = self.gen(t, sample_rate=sr, message=msg)
        return out.squeeze().cpu().numpy().astype(np.float32)

    def extract(self, wav: np.ndarray, sr: int) -> np.ndarray:
        t = self._torch.from_numpy(wav).float().view(1, 1, -1).to(self.device)
        with self._torch.no_grad():
            _, msg = self.det.detect_watermark(t, sample_rate=sr)
        return (msg.squeeze().cpu().numpy() > 0.5).astype(int)


REGISTRY = {
    "spread_spectrum": lambda dev: SpreadSpectrumAudioBaseline(),
    "audioseal": lambda dev: AudioSealAdapter(dev),
}


def load_audio_samples(input_dir: Path, sr: int = 16000) -> List[tuple[str, np.ndarray, int]]:
    files = sorted(input_dir.glob("*.wav")) if input_dir.exists() else []
    if files:
        import soundfile as sf
        out = []
        for p in files:
            wav, f_sr = sf.read(str(p), dtype="float32")
            if wav.ndim > 1:
                wav = wav.mean(axis=1)
            out.append((p.name, wav, f_sr))
        return out
    # Synthetic 3-second speech-like harmonic waveform for out-of-the-box testing
    t = np.linspace(0.0, 3.0, sr * 3, dtype=np.float32)
    wav = (0.35 * np.sin(2 * np.pi * 220 * t) + 0.2 * np.sin(2 * np.pi * 440 * t) + 0.1 * np.sin(2 * np.pi * 880 * t)).astype(np.float32)
    return [("synthetic_3s.wav", wav, sr)]


def main() -> None:
    ap = argparse.ArgumentParser(description="Unified Audio Watermarking Benchmark")
    ap.add_argument("--methods", default="spread_spectrum", help="Comma-separated: " + ",".join(REGISTRY))
    ap.add_argument("--mirror", choices=["local", "modelscope", "hf"], default="local")
    ap.add_argument("--input", type=Path, default=Path("./samples"))
    ap.add_argument("--out", type=Path, default=Path("./results"))
    ap.add_argument("--device", default="cpu")
    args = ap.parse_args()

    args.out.mkdir(parents=True, exist_ok=True)
    samples = load_audio_samples(args.input)
    rng = np.random.default_rng(1234)
    rows: List[Dict[str, object]] = []
    summary: Dict[str, Dict[str, List[float]]] = {}

    for m_name in [m.strip() for m in args.methods.split(",") if m.strip()]:
        wm = REGISTRY[m_name](args.device)
        summary[m_name] = {"SNR": [], **{k: [] for k in DEFAULT_AUDIO_ATTACKS}}
        for fname, wav, sr in samples:
            bits = rng.integers(0, 2, size=(wm.num_bits,))
            wm_wav = wm.embed(wav, sr, bits)
            snr = compute_snr(wav, wm_wav)
            summary[m_name]["SNR"].append(snr)
            for atk_name, atk_fn in DEFAULT_AUDIO_ATTACKS.items():
                att = atk_fn(wm_wav, sr)
                pred = wm.extract(att, sr)
                acc = float(np.mean(bits == pred))
                pval = exact_binomial_pvalue(wm.num_bits, int(np.sum(bits == pred)))
                summary[m_name][atk_name].append(acc)
                rows.append({"method": m_name, "sample": fname, "snr_db": round(snr, 2), "attack": atk_name, "bit_acc": round(acc, 4), "p_value": f"{pval:.2e}"})

    csv_path = args.out / "benchmark_results.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    atk_cols = list(DEFAULT_AUDIO_ATTACKS.keys())
    headers = ["Method", "SNR (dB)", *atk_cols]
    md = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for m_name, st in summary.items():
        vals = [m_name, f"{np.mean(st['SNR']):.2f}"] + [f"{np.mean(st[a]) * 100:.1f}%" for a in atk_cols]
        md.append("| " + " | ".join(vals) + " |")
    (args.out / "benchmark_summary.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print("\n".join(md))


if __name__ == "__main__":
    main()
