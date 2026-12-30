<div align="center">

<a href="{{SITE}}"><img src="docs/assets/banner.svg" width="100%" alt="Awesome Watermarking with Code"></a>

<h3>Every watermarking paper that ships code — curated for reproducibility, auto-tracked weekly.</h3>

[![Website](https://img.shields.io/badge/🌐_Website-search_·_filter_·_demos-6366f1?style=for-the-badge)]({{SITE}})
[![Watermark Lab](https://img.shields.io/badge/🧪_Live_Lab-try_in_browser-22d3ee?style=for-the-badge)]({{SITE}}#lab)
[![Deadlines](https://img.shields.io/badge/⏰_Deadlines-live_countdown-f59e0b?style=for-the-badge)]({{SITE}}#radar)
[![Videos](https://img.shields.io/badge/🎬_Videos-{{N_VIDEOS}}-e879f9?style=for-the-badge)](#-videos-talks-explainers--shorts)

![papers](https://img.shields.io/badge/curated_papers-{{N_PAPERS}}-22d3ee)
![repos](https://img.shields.io/badge/code_repos-{{N_REPOS}}-818cf8)
![stars](https://img.shields.io/badge/stars_indexed-{{N_STARS}}-fbbf24)
![tracked](https://img.shields.io/badge/auto--tracked-{{N_TRACKED}}-e879f9)
[![Track arXiv](https://github.com/{{REPO}}/actions/workflows/track.yml/badge.svg)](https://github.com/{{REPO}}/actions/workflows/track.yml)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**English** | [简体中文](README_zh.md)

{{STATS}}

</div>

## ✨ Why this repo?

<table>
<tr>
<td width="50%" valign="top">

### 🔎 Find code in seconds
Only papers **with public code**. Each entry records venue, framework, official/unofficial, stars and reproduction notes — searchable on the **[website]({{SITE}})**.

</td>
<td width="50%" valign="top">

### 🧪 Feel how watermarks work
The **[Watermark Lab]({{SITE}}#lab)** runs a KGW green/red-list text watermark and a blind spread-spectrum image watermark **in your browser** — embed, attack, detect.

</td>
</tr>
<tr>
<td valign="top">

### 🤖 Never miss new work
A weekly GitHub Action scans **arXiv + Hugging Face Papers** for new watermarking papers that link to code and adds them to the [Latest](#-latest-papers-with-code-auto-tracked) list.

</td>
<td valign="top">

### 🎬 Learn & share
Curated **talks, explainers and short videos** (YouTube & bilibili) to onboard students and spread the word about watermarking.

</td>
</tr>
</table>

## 🚀 Reproduction quick-start

| If you work on... | Start from this unified codebase |
|---|---|
| LLM text watermarks (KGW, Unigram, SWEET, UPV, SIR, EXP, SynthID, ...) | [THU-BPM/MarkLLM](https://github.com/THU-BPM/MarkLLM) |
| Diffusion image/video watermarks (Tree-Ring, Gaussian Shading, ROBIN, PRC, ...) | [THU-BPM/MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) |
| Image watermark robustness benchmark | [umd-huang-lab/WAVES](https://github.com/umd-huang-lab/WAVES), [W-Bench (VINE)](https://github.com/Shilin-LU/VINE) |
| Video / image watermarks with training code | [facebookresearch/videoseal](https://github.com/facebookresearch/videoseal) |
| Audio watermarks | [facebookresearch/audioseal](https://github.com/facebookresearch/audioseal), [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) |
| 3D Gaussian Splatting / NeRF watermarks | [GuardSplat](https://github.com/NarcissusEx/GuardSplat), [3D-GSW](https://github.com/kuai-lab/cvpr25_3D-GSW), [CopyRNeRF](https://github.com/luo-ziyuan/CopyRNeRF-code) |
| DNN model watermark removal | [Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) |

See [docs/REPRODUCTION.md](docs/REPRODUCTION.md) for environment tips and common pitfalls.

## ⏰ Upcoming deadlines

> Conferences where watermarking papers get published (selected from the venues of the curated papers, plus key Chinese venues).
> Synced weekly from [ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) · last sync {{CONF_SYNCED}} · days counted at build time.
> **Live countdown, CCF filters and calendar export on the [website]({{SITE}}#radar).** Always double-check the official CFP.

{{DEADLINES}}

## 🧭 Reading roadmaps

> New to a sub-field? Read these in order — each step links paper + code with a one-line "why read it". Interactive version on the [website]({{SITE}}#roadmap).

{{ROADMAP}}

## 📈 The field at a glance

<p align="center"><img src="docs/assets/trend.svg" width="92%" alt="papers per year"></p>

```mermaid
mindmap
  root((Watermarking))
    LLM text
      Decoding-time KGW / Unigram
      Distortion-free EXP / SynthID
      Multi-bit
      Semantic / sentence-level
      Radioactivity & distillation
    Image
      Encoder-decoder HiDDeN / StegaStamp
      Localized WAM
      Proactive forensics
    Generative models
      Initial noise Tree-Ring / Gaussian Shading / PRC
      Fine-tuning Stable Signature / AquaLoRA
      Autoregressive tokens
    Audio & Video
      AudioSeal / WavMark
      Video Seal / VideoShield
    3D
      NeRF CopyRNeRF / StegaNeRF
      3D Gaussian Splatting GuardSplat / 3D-GSW
      Mesh & point cloud
    Model & Dataset
      White-box weights
      Backdoor / trigger set
      Fingerprinting
      Dataset ownership
```

## 🆕 Latest papers with code (auto-tracked)

> Found automatically from arXiv / Hugging Face Papers and **not yet curated** (categories are keyword guesses).
> Showing the newest entries — see [TRACKED.md](TRACKED.md) for all {{N_TRACKED}}. Help us curate them via PR!

<details open><summary><b>Newest</b></summary>

{{LATEST}}

</details>

## 🎬 Videos: talks, explainers & shorts

> Great for onboarding new students and for sharing watermarking with a broader audience. Made one? Add it to [`data/videos.yaml`](data/videos.yaml)!

{{VIDEOS}}

## 📚 Contents

{{TOC}}

---

{{TABLES}}

## 🤝 Contributing

New paper? Video? Broken link? Better re-implementation? Open an [issue](https://github.com/{{REPO}}/issues/new/choose) or edit the YAML in
`data/` and send a PR — see [CONTRIBUTING.md](CONTRIBUTING.md). **Do not edit README.md directly**; it is generated by `scripts/build.py`.

## 📌 Citation

If this list helps your research, please consider starring ⭐ the repo and citing:

```bibtex
@misc{awesome_watermarking_code,
  title        = {Awesome Watermarking with Code: A Reproducibility-Oriented Collection of Watermarking Papers},
  howpublished = {\url{https://github.com/{{REPO}}}},
  year         = {2026}
}
```

## 📄 License

[CC0 1.0](LICENSE) for the list; each linked repository keeps its own license.

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos={{REPO}}&type=Date)](https://star-history.com/#{{REPO}}&Date)
