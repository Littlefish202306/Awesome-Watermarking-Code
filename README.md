<div align="center">

<a href="https://littlefish202306.github.io/Awesome-Watermarking-Code/"><img src="docs/assets/banner.svg" width="100%" alt="Awesome Watermarking with Code"></a>

<h3>Every watermarking paper that ships code — curated for reproducibility, auto-tracked weekly.</h3>

[![Website](https://img.shields.io/badge/🌐_Website-search_·_filter_·_demos-6366f1?style=for-the-badge)](https://littlefish202306.github.io/Awesome-Watermarking-Code/)
[![Watermark Lab](https://img.shields.io/badge/🧪_Live_Lab-try_in_browser-22d3ee?style=for-the-badge)](https://littlefish202306.github.io/Awesome-Watermarking-Code/#lab)
[![Deadlines](https://img.shields.io/badge/⏰_Deadlines-live_countdown-f59e0b?style=for-the-badge)](https://littlefish202306.github.io/Awesome-Watermarking-Code/#radar)
[![Videos](https://img.shields.io/badge/🎬_Videos-26-e879f9?style=for-the-badge)](#-videos-talks-explainers--shorts)

![papers](https://img.shields.io/badge/curated_papers-123-22d3ee)
![repos](https://img.shields.io/badge/code_repos-121-818cf8)
![stars](https://img.shields.io/badge/stars_indexed-32k-fbbf24)
![tracked](https://img.shields.io/badge/auto--tracked-157-e879f9)
[![Track arXiv](https://github.com/Littlefish202306/Awesome-Watermarking-Code/actions/workflows/track.yml/badge.svg)](https://github.com/Littlefish202306/Awesome-Watermarking-Code/actions/workflows/track.yml)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**English** | [简体中文](README_zh.md)

**123** curated papers with code (**121** repositories) · **157** auto-tracked recent papers · last updated 2027-01-01

</div>

## ✨ Why this repo?

<table>
<tr>
<td width="50%" valign="top">

### 🔎 Find code in seconds
Only papers **with public code**. Each entry records venue, framework, official/unofficial, stars and reproduction notes — searchable on the **[website](https://littlefish202306.github.io/Awesome-Watermarking-Code/)**.

</td>
<td width="50%" valign="top">

### 🧪 Feel how watermarks work
The **[Watermark Lab](https://littlefish202306.github.io/Awesome-Watermarking-Code/#lab)** runs a KGW green/red-list text watermark and a blind spread-spectrum image watermark **in your browser** — embed, attack, detect.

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
> Synced weekly from [ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) · last sync 2026-12-31 · days counted at build time.
> **Live countdown, CCF filters and calendar export on the [website](https://littlefish202306.github.io/Awesome-Watermarking-Code/#radar).** Always double-check the official CFP.

| Conference | CCF | Area | Deadline (AoE) | Beijing time | Days left | Conference date | WM papers here |
|---|:-:|:-:|:-:|:-:|:-:|---|:-:|
| [**ACL 2027**](https://2027.aclweb.org/) | A | NLP | 2027-01-04 23:59 (paper) | 2027-01-05 19:59 | **4** | August 20-22, 2027 · Kyoto, Japan | 9 |
| [**IJCAI 2027**](https://2027.ijcai.org/) | B | ML / AI | 2027-01-04 23:59 (abstract) | 2027-01-05 19:59 | **4** | August 7-13, 2027 · Kyoto, Japan | – |
| [**ICME 2027**](https://2027.ieeeicme.org/) | B | Multimedia & Signal | 2027-01-10 23:59 (paper) | 2027-01-11 19:59 | **10** | July 13-17, 2027 · Xiamen, China | – |
| [**CCS 2027**](https://www.sigsac.org/ccs/CCS2027/) | A | Security | 2027-01-11 23:59 (abstract) | 2027-01-12 19:59 | **11** | October 11-15, 2027 · Atlanta, USA | – |
| [**ICML 2027**](https://icml.cc/Conferences/2027) | A | ML / AI | 2027-01-14 23:59 (abstract) | 2027-01-15 19:59 | **14** | August 2-4, 2027 · Riocentro, Rio de Janeiro, Brazil | 9 |
| [**USENIX Security 2027**](https://www.usenix.org/conference/usenixsecurity27) | A | Security | 2027-01-19 23:59 (abstract) | 2027-01-20 19:59 | **19** | August 11-13, 2027 · Denver, CO, USA | 3 |
| [**ICMR 2027**](https://www.icmr2027.org/) | B | Multimedia & Signal | 2027-01-31 23:59 (paper) | 2027-02-01 19:59 | **31** | June 7-10, 2027 · Singapore | 1 |
| [**InterSpeech 2027**](https://interspeech2027.org/) | B | Multimedia & Signal | 2027-02-09 23:59 (paper) | 2027-02-10 19:59 | **40** | August 29 - September 2, 2027 · São Paulo, Brazil | 1 |
| [**ICCV 2027**](https://iccv.thecvf.com/Conferences/2027) | A | Computer Vision | 2027-03-04 23:59 (abstract) | 2027-03-05 19:59 | **63** | October 5-7, 2027 · Hong Kong, China | 5 |
| [**ICIP 2027**](https://2027.ieeeicip.org/) | C | Multimedia & Signal | 2027-03-31 23:59 (paper) | 2027-04-01 19:59 | **90** | November 29-December 3, 2027 · Singapore | – |
| [**EMNLP 2027**](https://2027.emnlp.org/) | B | NLP | 2027-04-05 23:59 (paper) | 2027-04-06 19:59 | **95** | November 2-7, 2027 · Barceló Maya Riviera, Mexico | 5 |
| [**PRCV 2027**](https://www.prcv.cn/) 🇨🇳 | C | Computer Vision | 2027-06-10 03:59 (paper) | 2027-06-10 23:59 | **160** | October 15-17, 2027 · Dunhuang, China | – |

## 🧭 Reading roadmaps

> New to a sub-field? Read these in order — each step links paper + code with a one-line "why read it". Interactive version on the [website](https://littlefish202306.github.io/Awesome-Watermarking-Code/#roadmap).

<details><summary><b>LLM text watermarking</b> — 9 papers</summary>

> Prerequisites: Hypothesis testing & z-scores · Autoregressive decoding / sampling · Hashing & PRNGs

1. `Foundation` **[A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226)** · ICML 2023 · [code](https://github.com/jwkirchenbauer/lm-watermarking) — The starting point: green/red lists, logit bias and a z-test — the baseline for nearly everything after.
2. `Core` **[Robust Distortion-free Watermarks for Language Models](https://arxiv.org/abs/2307.15593)** · TMLR 2024 · [code](https://github.com/jthickstun/watermark) — The distortion-free route: key-driven sampling (EXP / ITS) that leaves the output distribution unchanged.
3. `Core` **[Provable Robust Watermarking for AI-Generated Text](https://arxiv.org/abs/2306.17439)** · ICLR 2024 · [code](https://github.com/XuandongZhao/Unigram-Watermark) — A fixed green list gives provable edit robustness — learn the robustness/security trade-off.
4. `Core` **[Who Wrote this Code? Watermarking for Code Generation](https://arxiv.org/abs/2305.15060)** · ACL 2024 · [code](https://github.com/hongcheki/sweet-watermark) — What about low-entropy text such as code? Watermark only high-entropy positions.
5. `Advanced` **[A Semantic Invariant Robust Watermark for Large Language Models](https://arxiv.org/abs/2310.06356)** · ICLR 2024 · [code](https://github.com/THU-BPM/Robust_Watermark) — Semantic-level watermarking that survives paraphrasing.
6. `Advanced` **[Advancing Beyond Identification: Multi-bit Watermark for Large Language Models](https://arxiv.org/abs/2308.00221)** · NAACL 2024 · [code](https://github.com/bangawayoo/mb-lm-watermarking) — From "is it AI?" to "who generated it?": multi-bit watermarks.
7. `Advanced` **[Scalable watermarking for identifying large language model outputs](https://www.nature.com/articles/s41586-024-08025-4)** · Nature 2024 · [code](https://github.com/google-deepmind/synthid-text) — Production scale: SynthID-Text deployed in Gemini with tournament sampling.
8. `Attack` **[Watermark Stealing in Large Language Models](https://arxiv.org/abs/2402.19361)** · ICML 2024 · [code](https://github.com/eth-sri/watermark-stealing) — The attacker view: steal the rules, then spoof or scrub.
9. `Toolkit` **[MarkLLM: An Open-Source Toolkit for LLM Watermarking](https://arxiv.org/abs/2405.10051)** · EMNLP Demo 2024 · [code](https://github.com/THU-BPM/MarkLLM) — Hands-on: run all of the above with MarkLLM and its evaluation pipelines.

</details>

<details><summary><b>Image watermarking</b> — 8 papers</summary>

> Prerequisites: CNN encoder–decoder · Differentiable augmentation · PSNR / SSIM

1. `Foundation` **[HiDDeN: Hiding Data With Deep Networks](https://arxiv.org/abs/1807.09937)** · ECCV 2018 · [code](https://github.com/ando-khachatryan/HiDDeN) — The deep-watermarking recipe: encoder + noise layers + decoder, trained end to end.
2. `Core` **[StegaStamp: Invisible Hyperlinks in Physical Photographs](https://arxiv.org/abs/1904.05343)** · CVPR 2020 · [code](https://github.com/tancik/StegaStamp) — Into the physical world: print-and-photograph robust hiding.
3. `Core` **[MBRS: Enhancing Robustness of DNN-based Watermarking by Mini-Batch of Real and Simulated JPEG Compression](https://arxiv.org/abs/2108.08211)** · ACM MM 2021 · [code](https://github.com/jzyustc/MBRS) — A key trick for JPEG robustness: mixing real and simulated compression.
4. `Core` **[Watermarking Images in Self-Supervised Latent Spaces](https://arxiv.org/abs/2112.09581)** · ICASSP 2022 · [code](https://github.com/facebookresearch/ssl_watermarking) — No encoder training: optimise the mark in a self-supervised feature space.
5. `Advanced` **[EditGuard: Versatile Image Watermarking for Tamper Localization and Copyright Protection](https://arxiv.org/abs/2312.08883)** · CVPR 2024 · [code](https://github.com/xuanyuzhang21/EditGuard) — Proactive forensics: copyright tracing plus tamper localisation.
6. `Advanced` **[Watermark Anything with Localized Messages](https://arxiv.org/abs/2411.07231)** · ICLR 2025 · [code](https://github.com/facebookresearch/watermark-anything) — Localised, multiple watermarks — one of the current state-of-the-art methods.
7. `Attack` **[Invisible Image Watermarks Are Provably Removable Using Generative AI](https://arxiv.org/abs/2306.01953)** · NeurIPS 2024 · [code](https://github.com/XuandongZhao/WatermarkAttacker) — Regeneration attacks: wash pixel-level marks away with a generative model.
8. `Benchmark` **[WAVES: Benchmarking the Robustness of Image Watermarks](https://arxiv.org/abs/2401.08573)** · ICML 2024 · [code](https://github.com/umd-huang-lab/WAVES) — Benchmark robustness systematically with WAVES before you write the paper.

</details>

<details><summary><b>Diffusion / generative model watermarking</b> — 8 papers</summary>

> Prerequisites: Latent diffusion & VAE · DDIM sampling and inversion · Fourier transform

1. `Foundation` **[Artificial Fingerprinting for Generative Models: Rooting Deepfake Attribution in Training Data](https://arxiv.org/abs/2007.08457)** · ICCV 2021 · [code](https://github.com/ningyu1991/ArtificialGANFingerprints) — Plant fingerprints in the training data so the generator is born watermarked.
2. `Core` **[The Stable Signature: Rooting Watermarks in Latent Diffusion Models](https://arxiv.org/abs/2303.15435)** · ICCV 2023 · [code](https://github.com/facebookresearch/stable_signature) — Fine-tune the VAE decoder so every output carries the mark.
3. `Core` **[Tree-Ring Watermarks: Fingerprints for Diffusion Images that are Invisible and Robust](https://arxiv.org/abs/2305.20030)** · NeurIPS 2023 · [code](https://github.com/YuxinWenRick/tree-ring-watermark) — Training-free: a ring pattern in the Fourier space of the initial noise, detected by DDIM inversion.
4. `Core` **[Gaussian Shading: Provable Performance-Lossless Image Watermarking for Diffusion Models](https://arxiv.org/abs/2404.04956)** · CVPR 2024 · [code](https://github.com/bsmhmmlf/Gaussian-Shading) — Performance-lossless: initial-noise watermarking that keeps the Gaussian distribution intact.
5. `Advanced` **[An Undetectable Watermark for Generative Image Models](https://arxiv.org/abs/2410.07369)** · ICLR 2025 · [code](https://github.com/XuandongZhao/PRC-Watermark) — A cryptographic angle: undetectable pseudorandom-code watermarks.
6. `Advanced` **[AquaLoRA: Toward White-box Protection for Customized Stable Diffusion Models via Watermark LoRA](https://arxiv.org/abs/2405.11135)** · ICML 2024 · [code](https://github.com/Georgefwt/AquaLoRA) — White-box setting: protecting customised LoRA models.
7. `Attack` **[Black-Box Forgery Attacks on Semantic Watermarks for Diffusion Models](https://arxiv.org/abs/2412.03283)** · CVPR 2025 · [code](https://github.com/and-mill/semantic-forgery) — Even semantic watermarks can be forged in a black-box way.
8. `Toolkit` **[MarkDiffusion: An Open-Source Toolkit for Generative Watermarking of Latent Diffusion Models](https://arxiv.org/abs/2509.10569)** · arXiv 2025 · [code](https://github.com/THU-BPM/MarkDiffusion) — Hands-on: unified implementations and evaluation in MarkDiffusion.

</details>

<details><summary><b>Audio & video watermarking</b> — 7 papers</summary>

> Prerequisites: STFT & spectrograms · Psychoacoustics basics · Video codecs

1. `Foundation` **[WavMark: Watermarking for Audio Generation](https://arxiv.org/abs/2308.12770)** · arXiv 2023 · [code](https://github.com/wavmark/wavmark) — Invertible-network audio watermarking, pip-installable.
2. `Core` **[Proactive Detection of Voice Cloning with Localized Watermarking](https://arxiv.org/abs/2401.17264)** · ICML 2024 · [code](https://github.com/facebookresearch/audioseal) — AudioSeal: sample-level localised detection against voice cloning.
3. `Core` **[Detecting Voice Cloning Attacks via Timbre Watermarking](https://arxiv.org/abs/2312.03410)** · NDSS 2024 · [code](https://github.com/TimbreWatermarking/TimbreWatermarking) — Timbre watermarking: make cloned voices inherit the mark.
4. `Benchmark` **[AudioMarkBench: Benchmarking Robustness of Audio Watermarking](https://arxiv.org/abs/2406.06979)** · NeurIPS D&B 2024 · [code](https://github.com/mileskuo42/AudioMarkBench) — AudioMarkBench: a unified robustness benchmark for audio watermarks.
5. `Foundation` **[Robust Invisible Video Watermarking with Attention](https://arxiv.org/abs/1909.01285)** · arXiv 2019 · [code](https://github.com/DAI-Lab/RivaGAN) — A classic deep video watermark with attention.
6. `Core` **[Video Seal: Open and Efficient Video Watermarking](https://arxiv.org/abs/2412.09492)** · arXiv 2024 · [code](https://github.com/facebookresearch/videoseal) — Video Seal: open training code for video watermarking, with baselines.
7. `Advanced` **[VideoShield: Regulating Diffusion-based Video Generation Models via Watermarking](https://arxiv.org/abs/2501.14195)** · ICLR 2025 · [code](https://github.com/hurunyi/VideoShield) — Training-free watermarking and tamper localisation for video diffusion models.

</details>

<details><summary><b>3D watermarking (NeRF / 3DGS / mesh)</b> — 8 papers</summary>

> Prerequisites: NeRF volume rendering · 3D Gaussian Splatting · Mesh & point-cloud basics

1. `Foundation` **[StegaNeRF: Embedding Invisible Information within Neural Radiance Fields](https://arxiv.org/abs/2212.01602)** · ICCV 2023 · [code](https://github.com/chenxinli001/StegaNeRF) — Early work hiding information in NeRF renderings.
2. `Core` **[CopyRNeRF: Protecting the CopyRight of Neural Radiance Fields](https://arxiv.org/abs/2307.11526)** · ICCV 2023 · [code](https://github.com/luo-ziyuan/CopyRNeRF-code) — Embed copyright in NeRF colour representations, extractable from any view.
3. `Core` **[GaussianMarker: Uncertainty-Aware Copyright Protection of 3D Gaussian Splatting](https://arxiv.org/abs/2410.23718)** · NeurIPS 2024 · [code](https://github.com/kevinhuangxf/GaussianMarker) — Copyright for 3DGS: uncertainty-aware selection of Gaussians.
4. `Core` **[3D-GSW: 3D Gaussian Splatting for Robust Watermarking](https://arxiv.org/abs/2409.13222)** · CVPR 2025 · [code](https://github.com/kuai-lab/cvpr25_3D-GSW) — Frequency-guided robust watermarking for 3DGS.
5. `Advanced` **[GuardSplat: Efficient and Robust Watermarking for 3D Gaussian Splatting](https://arxiv.org/abs/2411.19895)** · CVPR 2025 · [code](https://github.com/NarcissusEx/GuardSplat) — Efficient, robust 3DGS watermarking — a good baseline.
6. `Advanced` **[GS-Hider: Hiding Messages into 3D Gaussian Splatting](https://arxiv.org/abs/2405.15118)** · NeurIPS 2024 · [code](https://github.com/xuanyuzhang21/GS-Hider) — Hide whole scenes or images inside 3DGS (steganography).
7. `Advanced` **[Rethinking Mesh Watermark: Towards Highly Robust and Adaptable Deep 3D Mesh Watermarking](https://arxiv.org/abs/2307.11628)** · AAAI 2024 · [code](https://github.com/BigBang019/Deep3DMark) — Deep mesh watermarking that is robust and adaptable.
8. `Attack` **[Can Protective Watermarking Safeguard the Copyright of 3D Gaussian Splatting?](https://arxiv.org/abs/2511.22262)** · arXiv 2025 · [code](https://github.com/insightlab-CG-3DV/GSPure) — Are current 3DGS watermarks safe? A removal attack.

</details>

<details><summary><b>Model & dataset watermarking</b> — 9 papers</summary>

> Prerequisites: Backdoor attacks · Model extraction / stealing · Membership inference

1. `Foundation` **[Embedding Watermarks into Deep Neural Networks](https://arxiv.org/abs/1701.04082)** · ICMR 2017 · [code](https://github.com/yu4u/dnn-watermark) — The first white-box model watermark: write bits into weights via a regulariser.
2. `Foundation` **[Turning Your Weakness Into a Strength: Watermarking Deep Neural Networks by Backdooring](https://arxiv.org/abs/1802.04633)** · USENIX Security 2018 · [code](https://github.com/adiyoss/WatermarkNN) — Black-box model watermarking: use a backdoor trigger set as the mark.
3. `Core` **[Rethinking Deep Neural Network Ownership Verification: Embedding Passports to Defeat Ambiguity Attacks](https://arxiv.org/abs/1909.07830)** · NeurIPS 2019 · [code](https://github.com/kamwoh/DeepIPR) — Passports that defeat ambiguity (ownership-forgery) attacks.
4. `Core` **[Entangled Watermarks as a Defense against Model Extraction](https://arxiv.org/abs/2002.12200)** · USENIX Security 2021 · [code](https://github.com/cleverhans-lab/entangled-watermark) — Entangled watermarks that survive model extraction.
5. `Benchmark` **[SoK: How Robust is Image Classification Deep Neural Network Watermarking?](https://arxiv.org/abs/2108.04974)** · IEEE S&P 2022 · [code](https://github.com/dnn-security/Watermark-Robustness-Toolbox) — A systematic study of removal attacks, with an open toolbox.
6. `Core` **[Radioactive data: tracing through training](https://arxiv.org/abs/2002.00937)** · ICML 2020 · [code](https://github.com/facebookresearch/radioactive_data) — Radioactive data: prove a model was trained on your dataset.
7. `Advanced` **[Untargeted Backdoor Watermark: Towards Harmless and Stealthy Dataset Copyright Protection](https://arxiv.org/abs/2210.00875)** · NeurIPS 2022 · [code](https://github.com/THUYimingLi/Untargeted_Backdoor_Watermark) — Harmless and stealthy dataset copyright protection.
8. `Advanced` **[Are You Copying My Model? Protecting the Copyright of Large Language Models for EaaS via Backdoor Watermark](https://arxiv.org/abs/2305.10036)** · ACL 2023 · [code](https://github.com/yjw1029/EmbMarker) — LLM era: protect embedding-as-a-service from being copied.
9. `Advanced` **[Instructional Fingerprinting of Large Language Models](https://arxiv.org/abs/2401.12255)** · NAACL 2024 · [code](https://github.com/cnut1648/Model-Fingerprint) — LLM fingerprints planted via instruction tuning.

</details>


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
> Showing the newest entries — see [TRACKED.md](TRACKED.md) for all 157. Help us curate them via PR!

<details open><summary><b>Newest</b></summary>

| Date | Paper | Code | Category |
|:---:|---|---|:---:|
| 2026-12-30 | [UniCoMark: Unbiased and Robust Multi-bit LLM Watermarking via Co-design of Error-resilient Recovery and Sampling](https://arxiv.org/abs/2612.48677)<br><sub>Yunkai Zhao, Yanxue Jia, Binghui Wang</sub> | [yunrissa/UniCoMark](https://github.com/yunrissa/UniCoMark) | 📝 LLM / Text Watermarking |
| 2026-12-28 | [RenderMark: Watermarking Provenance from LLM-Generated Code to Video](https://arxiv.org/abs/2612.44411)<br><sub>Zhenyu Liu, Zheng Gao, Xiaoyu Li et al.</sub> | [Reckl4ss/RenderMark](https://github.com/Reckl4ss/RenderMark) | 🎬 Video Watermarking |
| 2026-12-24 | [Which Repairs Would Have Failed? Partial Identification of Watermark Effects in Coding Agents](https://arxiv.org/abs/2612.41014)<br><sub>Xiaoyu Li, Penghao Jiang, Bokang Zeng et al.</sub> | [xiaoyulics/wmtrace](https://github.com/xiaoyulics/wmtrace) | 📝 LLM / Text Watermarking |
| 2026-12-22 | [Self-Authenticating Diffusion Watermarking for Provenance Verification and Tamper Localization](https://arxiv.org/abs/2612.37383)<br><sub>Xiaoxi Kong, Jiajie Wu, Qi Chang et al.</sub> | [Map1eWu/SelfAuthDiffusion](https://github.com/Map1eWu/SelfAuthDiffusion) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-12-17 | [What Makes a Watermark Survive? Understanding Robust Image Watermarking through Representation Margins](https://arxiv.org/abs/2612.27927)<br><sub>Chengguo Zhang, Ping Ping, Zhiying Zhu et al.</sub> | [charles335cs/WaterMargin](https://github.com/charles335cs/WaterMargin) | 🖼️ Image Watermarking (Post-hoc) |
| 2026-11-28 | [TIDEmark: Joint Token Watermarking for Diffusion Language Models via Multi-Marginal Optimal Transport](https://arxiv.org/abs/2611.39168)<br><sub>Omer Luxembourg, Dor Tsur, Haim H. Permuter</sub> | [omerlux/TIDEmark](https://github.com/omerlux/TIDEmark) | 📝 LLM / Text Watermarking |
| 2026-11-26 | [CHORD: Learned Chunk-Conditioned Watermarking for Autoregressive Image Generation](https://arxiv.org/abs/2611.36032)<br><sub>Zheyu Fu, Leyi Pan, Ruchang Yao et al.</sub> | [THU-BPM/CHORD](https://github.com/THU-BPM/CHORD) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-11-25 | [SOLO: Towards Sample-Faithful and Detectable LLM Watermarking under Repeated Sampling via Content-Anchored Single-Owner Contexts](https://arxiv.org/abs/2611.34190)<br><sub>Zhongliang Guo, Yan Lin, Yifei Qian et al.</sub> | [ZhongliangGuo/solo-watermark](https://github.com/ZhongliangGuo/solo-watermark) | 📝 LLM / Text Watermarking |
| 2026-11-18 | [ROBIN++: Unified Copyright Protection and Tamper Localization for Diffusion Models via Dual-Domain Synergistic Watermarking](https://arxiv.org/abs/2611.23793)<br><sub>Huayang Huang, Siqi Zeng, Qian Wang et al.</sub> | [Hannah1102/ROBIN](https://github.com/Hannah1102/ROBIN) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-11-17 | [Distortion-Free Semantic Watermarks for Black-Box Generative Models](https://arxiv.org/abs/2611.23208)<br><sub>Aviv Yossef, Or Patashnik, Or Zamir</sub> | [avivyossef/distortion-free-semantic-watermark](https://github.com/avivyossef/distortion-free-semantic-watermark) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-11-12 | [Prevalence Bounds for Edited Watermarked Text: Power Envelopes and Calibration Sensitivity](https://arxiv.org/abs/2611.17035)<br><sub>Kuancheng Ye</sub> | [YYKKCC-kevin/watermark-prevalence](https://github.com/YYKKCC-kevin/watermark-prevalence) | 📝 LLM / Text Watermarking |
| 2026-11-12 | [Look It Up: Multi-bit LLM Watermarking via Codebook Search](https://arxiv.org/abs/2611.16890)<br><sub>Jarosław Janas, Paweł Morawiecki, Josef Pieprzyk</sub> | [jaroslawjanas/llmw-codebook](https://github.com/jaroslawjanas/llmw-codebook) | 📝 LLM / Text Watermarking |
| 2026-11-07 | [Beyond Bit Matching: Orthogonal Watermarks for Collusion-Resistant Image Fingerprinting](https://arxiv.org/abs/2611.10858)<br><sub>Zhakshylyk Nurlanov, Tobias Weißberg, Florian Bernard</sub> | [nurlanov-zh/VectorMark](https://github.com/nurlanov-zh/VectorMark) | 🖼️ Image Watermarking (Post-hoc) |
| 2026-11-03 | [Averaging Collusion Breaks Traceability in Personalized Neural Audio Watermarking](https://arxiv.org/abs/2611.04400)<br><sub>Yangming Liu, Haiyun Li, Dongfu Song et al.</sub> | [Silwan5z/neural-audio-watermark-collusion-attack](https://github.com/Silwan5z/neural-audio-watermark-collusion-attack) | 🔊 Audio & Speech Watermarking |
| 2026-10-30 | [PP-Mark: Provable and Publicly Verifiable Watermarking for Generative AI](https://arxiv.org/abs/2610.41170)<br><sub>Hankyeong Ko, Taehoon Kim</sub> | [hko920920/PP-Mark_NeurIPS2026](https://github.com/hko920920/PP-Mark_NeurIPS2026) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-10-29 | [TextSeal2: Distortion-Free LLM Watermarking with Copula Mixing and Memoryless Races](https://arxiv.org/abs/2610.40613)<br><sub>Tom Sander, Pierre Fernandez, Itai Gat et al.</sub> | [facebookresearch/textseal](https://github.com/facebookresearch/textseal) | 📝 LLM / Text Watermarking |
| 2026-10-23 | [Support-guided OOD Removal with Diffusion](https://arxiv.org/abs/2610.33194)<br><sub>Alireza Kheirandish, Sara Fridovich-Keil</sub> | [voilalab/SORD](https://github.com/voilalab/SORD) | 🎨 Diffusion / Generative Model Watermarking |
| 2026-10-23 | [Watermarking Diffusion Language Models with Learned Foresight and Balanced Bands](https://arxiv.org/abs/2610.32205)<br><sub>Hyojun Kim, Hyeseon An, Yo-Sub Han</sub> | [hyojuun/lfbb](https://github.com/hyojuun/lfbb) | 📝 LLM / Text Watermarking |
| 2026-10-16 | [Watermarkability: Measuring and Improving Language-Model Compatibility with Logit-Based Watermarks](https://arxiv.org/abs/2610.22810)<br><sub>Zewei Deng, Mohamed Seif, Liyan Xie</sub> | [zeweid1221/LLM_Watermarkability](https://github.com/zeweid1221/LLM_Watermarkability) | 📝 LLM / Text Watermarking |
| 2026-10-13 | [Pin It on Anyone: Certified Targeted Displacement of Multi-Bit LLM Watermarks Without the Key](https://arxiv.org/abs/2610.18359)<br><sub>Paweł Batorski, Przemysław Spurek, Paul Swoboda</sub> | [Batorskq/PinIt](https://github.com/Batorskq/PinIt) | 📝 LLM / Text Watermarking |
| 2026-10-11 | [SkillMarker: A KGW-Based Watermarking Method for Agent Skill Ownership Verification](https://arxiv.org/abs/2610.15725)<br><sub>Alan Tang, Lifeng Wang, Gang Wu et al.</sub> | [fuxi-ailabs/SkillMarker](https://github.com/fuxi-ailabs/SkillMarker) | 🧠 Model / Dataset Watermarking & Fingerprinting |
| 2026-10-10 | [GAMW: Generation-Aware Mel-Domain Watermarking for TTS Traceability](https://arxiv.org/abs/2610.15082)<br><sub>Yihang Zhang, Weicai Yan, Qifei Zhang et al.</sub> | [ZConJugaTe/GAMW](https://github.com/ZConJugaTe/GAMW) | 🔊 Audio & Speech Watermarking |
| 2026-10-08 | [SemField: A Simple, Linear, Continuous, yet Robust Semantic Watermark](https://arxiv.org/abs/2610.11848)<br><sub>Varun Gumma, Navonil Majumder, Soujanya Poria</sub> | [declare-lab/SemField](https://github.com/declare-lab/SemField) | 📝 LLM / Text Watermarking |
| 2026-10-04 | [The Poisoned Conversation: Privacy-Leaking Watermarks in Unified Multimodal Models](https://arxiv.org/abs/2610.05453)<br><sub>Tobias Braun, Jonas Henry Grebe, Emil Sivic et al.</sub> | [multimodal-ai-lab/PLW](https://github.com/multimodal-ai-lab/PLW) | 📝 LLM / Text Watermarking |
| 2026-10-04 | [Grammar-Guided Code Watermarking with Green Temperature](https://arxiv.org/abs/2610.05323)<br><sub>Hyundong Jin, Hyeseon An, Soohan Lim et al.</sub> | [hyundong98/GTCW](https://github.com/hyundong98/GTCW) | 📝 LLM / Text Watermarking |
| 2026-10-02 | [Watermarks and Fingerprints as Soft Bindings for Content Provenance: An Open-Licence Benchmark for Images, Audio and Video](https://arxiv.org/abs/2610.04151)<br><sub>Seyedmahdi Kazempourradi, Ramtin Mojtahedi, Behrang Mohseni</sub> | [Original-Pictures/soft-bindings-benchmark](https://github.com/Original-Pictures/soft-bindings-benchmark) | 🎬 Video Watermarking |
| 2026-10-02 | [RMCW: A Deletion-Robust Watermark Based on Reed--Muller Codes for Language Models](https://arxiv.org/abs/2610.02817)<br><sub>Yi Wang, Baicheng Chen, Yu Wang et al.</sub> | [BaichengDanny/RMCW](https://github.com/BaichengDanny/RMCW) | 📝 LLM / Text Watermarking |
| 2026-09-30 | [Made to Measure: Designing Image Watermarks to Specification](https://arxiv.org/abs/2610.00780)<br><sub>Mingzhe Li, Yuefeng Peng, Kejing Xia et al.</sub> | [aaFrostnova/Tailor](https://github.com/aaFrostnova/Tailor) | 🖼️ Image Watermarking (Post-hoc) |
| 2026-09-30 | [WARP: A Unified Benchmark for Invisible Image Watermarking -- Robustness and Protection Against Attacks](https://arxiv.org/abs/2609.40031)<br><sub>Khaled Abud, Aleksey Yakushev, Aleksandr Akimenkov et al.</sub> | [ispras/wibe](https://github.com/ispras/wibe) | 🖼️ Image Watermarking (Post-hoc) |
| 2026-09-30 | [SEW: Style-Encoded Watermarking of LLM-Generated Code](https://arxiv.org/abs/2609.39414)<br><sub>Soohan Lim, Hyundong Jin, Yo-Sub Han</sub> | [suhanmen/SEW](https://github.com/suhanmen/SEW) | 📝 LLM / Text Watermarking |

</details>

## 🎬 Videos: talks, explainers & shorts

> Great for onboarding new students and for sharing watermarking with a broader audience. Made one? Add it to [`data/videos.yaml`](data/videos.yaml)!

<table>
<tr><td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=9btDaOcfIMY"><img src="https://i.ytimg.com/vi/9btDaOcfIMY/mqdefault.jpg" width="100%" alt="SynthID: A tool for watermarking and identifying AI-generated content"></a><br><sub><b>SynthID: A tool for watermarking and identifying AI-generate</b><br>Google DeepMind</sub></td><td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=kVXp6UNVPTo"><img src="https://i.ytimg.com/vi/kVXp6UNVPTo/mqdefault.jpg" width="100%" alt="How Watermarks Track AI Generated Content - Computerphile"></a><br><sub><b>How Watermarks Track AI Generated Content - Computerphile</b><br>Computerphile</sub></td><td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=h6j_ixGnpiY"><img src="https://i.ytimg.com/vi/h6j_ixGnpiY/mqdefault.jpg" width="100%" alt="How Image Watermarking Works - Computerphile"></a><br><sub><b>How Image Watermarking Works - Computerphile</b><br>Computerphile</sub></td></tr>
<tr><td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=2Kx9jbSMZqA"><img src="https://i.ytimg.com/vi/2Kx9jbSMZqA/mqdefault.jpg" width="100%" alt="Watermarking of Large Language Models"></a><br><sub><b>Watermarking of Large Language Models</b><br>Simons Institute for the Theory of Computing</sub></td><td width="33%" valign="top"><a href="https://www.bilibili.com/video/BV1q8nf6JEo9"><img src="docs/assets/videos/BV1q8nf6JEo9.jpg" width="100%" alt="AI水印到底藏哪了？"></a><br><sub><b>AI水印到底藏哪了？</b><br>隔壁的程序员老王</sub></td><td width="33%" valign="top"><a href="https://www.bilibili.com/video/BV159ygBAENq"><img src="docs/assets/videos/BV159ygBAENq.jpg" width="100%" alt="[FAI] 港科广 何海韵 | 分布信息嵌入：面向大语言模型水印的理论框架"></a><br><sub><b>[FAI] 港科广 何海韵 | 分布信息嵌入：面向大语言模型水印的理论框架</b><br>FAI-Seminar</sub></td></tr>
</table>

<details><summary>All videos (26)</summary>

| | Video | Channel | Type | Notes |
|:-:|---|---|:-:|---|
| ▶️🇬🇧 | [SynthID: A tool for watermarking and identifying AI-generated content](https://www.youtube.com/watch?v=9btDaOcfIMY) | Google DeepMind | Short | Official 2-minute overview of SynthID across images, audio, video and text. |
| ▶️🇬🇧 | [How Watermarks Track AI Generated Content - Computerphile](https://www.youtube.com/watch?v=kVXp6UNVPTo) | Computerphile | Explainer | Mike Pound explains how generative-AI watermarks (e.g. SynthID) are embedded and detected. |
| ▶️🇬🇧 | [How Image Watermarking Works - Computerphile](https://www.youtube.com/watch?v=h6j_ixGnpiY) | Computerphile | Explainer | From LSB to deep encoder–decoder watermarks with noise layers, with a TrustMark demo. |
| ▶️🇬🇧 | [Watermarking of Large Language Models](https://www.youtube.com/watch?v=2Kx9jbSMZqA) | Simons Institute for the Theory of Computing | Talk | Scott Aaronson's talk on the Gumbel-max style LLM watermark he designed at OpenAI. |
| 📺🇨🇳 | [AI水印到底藏哪了？](https://www.bilibili.com/video/BV1q8nf6JEo9) | 隔壁的程序员老王 | Explainer | Popular Chinese explainer on where AI watermarks hide (170k+ views). |
| 📺🇨🇳 | [[FAI] 港科广 何海韵 \| 分布信息嵌入：面向大语言模型水印的理论框架](https://www.bilibili.com/video/BV159ygBAENq) | FAI-Seminar | Talk | 1-hour seminar on a theoretical framework for LLM watermarking (Chinese). |
| 📺🇨🇳 | [AI图片水印 到底藏哪了](https://www.bilibili.com/video/BV1We1UzVEYZ) | 隔壁的程序员老王 | Explainer | Where invisible watermarks hide in AI-generated images (Chinese). |
| ▶️🇬🇧 | [Ch(e)at GPT? - Computerphile](https://www.youtube.com/watch?v=XZJc1p6RE78) | Computerphile | Explainer | Early accessible explanation of statistical watermarks for LLM text. |
| ▶️🇬🇧 | [2023 Machine Learning Lab Public Lecture -- Scott Aaronson](https://www.youtube.com/watch?v=D4yiZcPthDI) | IFML | Talk | Public lecture on AI safety including watermarking of LLM outputs. |
| ▶️🇬🇧 | [Watermarking LLMs to Fight Plagiarism with Tom Goldstein - 621](https://www.youtube.com/watch?v=QC6wXsusHjk) | The TWIML AI Podcast with Sam Charrington | Podcast | Tom Goldstein on the green/red-list (KGW) watermark and its robustness. |
| ▶️🇬🇧 | [A Watermark for Large Language Models](https://www.youtube.com/watch?v=aVYD9AP3YSk) | Arize AI | Paper reading | Paper-reading session on the KGW watermark (ICML 2023). |
| ▶️🇬🇧 | [Watermarking AI Generated Text: Google DeepMind’s SynthID Explained](https://www.youtube.com/watch?v=xuwHKpouIyE) | BuzzRobot | Talk | Technical talk on SynthID-Text and tournament sampling. |
| ▶️🇬🇧 | [Google SynthID Explained: How Invisible AI Watermarks Actually Work](https://www.youtube.com/watch?v=ZmjVmisUXNs) | Dan Murphy - TalkTechToMe | Explainer |  |
| ▶️🇬🇧 | [Google's Invisible AI Watermark: SynthID Explained](https://www.youtube.com/watch?v=x17fVisopLk) | Askzacgpt | Short | YouTube Short. |
| ▶️🇬🇧 | [AudioSeal explained: Meta's watermark for AI speech, and how it gets erased (29 min)](https://www.youtube.com/watch?v=dwKjc2KAvtQ) | speech world | Paper reading | Walkthrough of AudioSeal and attacks that remove it. |
| ▶️🇬🇧 | [How does Meta add INVISIBLE WATERMARKS to content??](https://www.youtube.com/watch?v=VEx8u85Onvc) | Arindam Keswani | Explainer | Overview of Meta's Video Seal / AudioSeal watermarking. |
| 📺🇨🇳 | [大语言模型时代的数字水印技术](https://www.bilibili.com/video/BV1Qh1xY2E4y) | AI论文小小编 | Paper reading | Survey-style overview of LLM watermarking (Chinese, 14 min). |
| 📺🇨🇳 | [Claude 如何给生成的文本加水印？](https://www.bilibili.com/video/BV1gcgP6sEb1) | 左顾右盼的豆腐 | Explainer | How text watermarks are added to LLM outputs, using Claude as the example (Chinese). |
| 📺🇨🇳 | [Claude的隐形水印，换个模型重写就能洗掉吗？](https://www.bilibili.com/video/BV1p5uz6zEka) | 老高AI观察 | Short | Can paraphrasing with another model wash out a text watermark? (Chinese, 5 min) |
| 📺🇨🇳 | [AI前沿：数字水印、知识追踪和检索链增强生成](https://www.bilibili.com/video/BV1Z8FpeDEyN) | 爱可可-爱生活 | Paper reading | Paper digest covering GaussMark (structural LLM watermarking) (Chinese). |
| 📺🇨🇳 | [数字水印技术新进展](https://www.bilibili.com/video/BV1LxJzzqEFi) | 我变秃了但还没有变强 | Paper reading | Recent advances in deep-learning watermarking (Chinese, 16 min). |
| 📺🇨🇳 | [“隐形水印”来了！AI代写一查便知](https://www.bilibili.com/video/BV1WKbS6WEy9) | 杜雨说AI | Short | 6-minute intro to invisible watermarks for AI-written text (Chinese). |
| 📺🇨🇳 | [AI生成的内容能被识别吗？16分钟了解SynthID水印与局限](https://www.bilibili.com/video/BV1McUazkEtb) | AI龙小弟 | Explainer | SynthID and its limitations (Chinese). |
| 📺🇨🇳 | [Deepmind 隐形水印技术 SynthID](https://www.bilibili.com/video/BV16MhzzuEoS) | 零重力瓦力 | Short | 2-minute SynthID overview (Chinese). |
| 📺🇨🇳 | [【柴知道×阿里】这帧截图里隐藏了多少信息？视频数字水印如何改变你的生活？](https://www.bilibili.com/video/BV1mv411J77v) | 柴知道 | Short | Animated explainer on video watermarking in daily life (Chinese). |
| 📺🇨🇳 | [【图片、文字盲水印】一种肉眼无法看到的水印技术!!!](https://www.bilibili.com/video/BV1Cz4y1u7XN) | 云影同学yunyuv | Short | Blind (frequency-domain) watermark demo (Chinese). |

</details>

## 📚 Contents

- [LLM / Text Watermarking](#-llm--text-watermarking) (38)
- [Image Watermarking (Post-hoc)](#-image-watermarking-post-hoc) (19)
- [Diffusion / Generative Model Watermarking](#-diffusion--generative-model-watermarking) (19)
- [Audio & Speech Watermarking](#-audio--speech-watermarking) (6)
- [Video Watermarking](#-video-watermarking) (3)
- [Model / Dataset Watermarking & Fingerprinting](#-model--dataset-watermarking--fingerprinting) (15)
- [3D Watermarking (NeRF / 3DGS / Mesh)](#-3d-watermarking-nerf--3dgs--mesh) (21)
- [Traditional & Other](#-traditional--other) (2)

---

## 📝 LLM / Text Watermarking

### Decoding-time (logit bias)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICLR | [On the Reliability of Watermarks for Large Language Models](https://arxiv.org/abs/2306.04634)<br><sub>Kirchenbauer et al.</sub> | [jwkirchenbauer/lm-watermarking](https://github.com/jwkirchenbauer/lm-watermarking) | ![stars](https://img.shields.io/github/stars/jwkirchenbauer/lm-watermarking?style=social&label=) | PyTorch | KGW, robustness, paraphrase |
| 2024 | ICLR | [Provable Robust Watermarking for AI-Generated Text](https://arxiv.org/abs/2306.17439)<br><sub>Zhao et al.</sub> | [XuandongZhao/Unigram-Watermark](https://github.com/XuandongZhao/Unigram-Watermark) | ![stars](https://img.shields.io/github/stars/XuandongZhao/Unigram-Watermark?style=social&label=) | PyTorch | Unigram, provable |
| 2024 | ICML | [Token-Specific Watermarking with Enhanced Detectability and Semantic Coherence for Large Language Models](https://arxiv.org/abs/2402.18059)<br><sub>Huo et al.</sub> | [mignonjia/TS_watermark](https://github.com/mignonjia/TS_watermark) | ![stars](https://img.shields.io/github/stars/mignonjia/TS_watermark?style=social&label=) | PyTorch | TS-watermark, multi-objective |
| 2023 | ICML | [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226)<br><sub>Kirchenbauer et al.</sub> | [jwkirchenbauer/lm-watermarking](https://github.com/jwkirchenbauer/lm-watermarking) | ![stars](https://img.shields.io/github/stars/jwkirchenbauer/lm-watermarking?style=social&label=) | PyTorch | KGW, green-red list, zero-bit |

### Sampling-based (distortion-free)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICML | [A Resilient and Accessible Distribution-Preserving Watermark for Large Language Models](https://arxiv.org/abs/2310.07710)<br><sub>Wu et al.</sub> | [yihwu/DiPmark](https://github.com/yihwu/DiPmark) | ![stars](https://img.shields.io/github/stars/yihwu/DiPmark?style=social&label=) | PyTorch | DiPmark |
| 2024 | ACL | [GumbelSoft: Diversified Language Model Watermarking via the GumbelMax-trick](https://arxiv.org/abs/2402.12948)<br><sub>Fu et al.</sub> | [PorUna-byte/Gumbelsoft](https://github.com/PorUna-byte/Gumbelsoft) | ![stars](https://img.shields.io/github/stars/PorUna-byte/Gumbelsoft?style=social&label=) | PyTorch | Gumbel-max, diversity |
| 2024 | TMLR | [Robust Distortion-free Watermarks for Language Models](https://arxiv.org/abs/2307.15593)<br><sub>Kuditipudi et al.</sub> | [jthickstun/watermark](https://github.com/jthickstun/watermark) | ![stars](https://img.shields.io/github/stars/jthickstun/watermark?style=social&label=) | PyTorch | EXP-edit, ITS, Levenshtein |
| 2024 | Nature | [Scalable watermarking for identifying large language model outputs](https://www.nature.com/articles/s41586-024-08025-4) | [google-deepmind/synthid-text](https://github.com/google-deepmind/synthid-text) | ![stars](https://img.shields.io/github/stars/google-deepmind/synthid-text?style=social&label=) | JAX / PyTorch | SynthID-Text, tournament sampling, production. Also integrated in HuggingFace transformers (SynthIDTextWatermarkingConfig). |
| 2024 | ICLR | [Unbiased Watermark for Large Language Models](https://arxiv.org/abs/2310.10669)<br><sub>Hu et al.</sub> | [xiaoniu-578fa6bff964d005/UnbiasedWatermark](https://github.com/xiaoniu-578fa6bff964d005/UnbiasedWatermark) | ![stars](https://img.shields.io/github/stars/xiaoniu-578fa6bff964d005/UnbiasedWatermark?style=social&label=) | PyTorch | unbiased, reweight |

### Semantic / sentence-level

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICLR | [A Semantic Invariant Robust Watermark for Large Language Models](https://arxiv.org/abs/2310.06356)<br><sub>Liu et al.</sub> | [THU-BPM/Robust_Watermark](https://github.com/THU-BPM/Robust_Watermark) | ![stars](https://img.shields.io/github/stars/THU-BPM/Robust_Watermark?style=social&label=) | PyTorch | SIR, semantic, paraphrase-robust |
| 2024 | ACL | [Can Watermarks Survive Translation? On the Cross-lingual Consistency of Text Watermark for Large Language Models](https://arxiv.org/abs/2402.14007)<br><sub>He et al.</sub> | [zwhe99/X-SIR](https://github.com/zwhe99/X-SIR) | ![stars](https://img.shields.io/github/stars/zwhe99/X-SIR?style=social&label=) | PyTorch | X-SIR, cross-lingual, CWRA attack |
| 2024 | ACL Findings | [k-SemStamp: A Clustering-Based Semantic Watermark for Detection of Machine-Generated Text](https://arxiv.org/abs/2402.11399)<br><sub>Hou et al.</sub> | [abehou/SemStamp](https://github.com/abehou/SemStamp) | ![stars](https://img.shields.io/github/stars/abehou/SemStamp?style=social&label=) | PyTorch | k-means, sentence-level |
| 2024 | NAACL | [SemStamp: A Semantic Watermark with Paraphrastic Robustness for Text Generation](https://arxiv.org/abs/2310.03991)<br><sub>Hou et al.</sub> | [abehou/SemStamp](https://github.com/abehou/SemStamp) | ![stars](https://img.shields.io/github/stars/abehou/SemStamp?style=social&label=) | PyTorch | LSH, sentence-level |

### Publicly verifiable

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICLR | [An Unforgeable Publicly Verifiable Watermark for Large Language Models](https://arxiv.org/abs/2307.16230)<br><sub>Liu et al.</sub> | [THU-BPM/unforgeable_watermark](https://github.com/THU-BPM/unforgeable_watermark) | ![stars](https://img.shields.io/github/stars/THU-BPM/unforgeable_watermark?style=social&label=) | PyTorch | UPV, public detection |

### Low-entropy / code

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ACL | [An Entropy-based Text Watermarking Detection Method](https://arxiv.org/abs/2403.13485)<br><sub>Lu et al.</sub> | [luyijian3/EWD](https://github.com/luyijian3/EWD) | ![stars](https://img.shields.io/github/stars/luyijian3/EWD?style=social&label=) | PyTorch | EWD, detection |
| 2024 | ACL | [Who Wrote this Code? Watermarking for Code Generation](https://arxiv.org/abs/2305.15060)<br><sub>Lee et al.</sub> | [hongcheki/sweet-watermark](https://github.com/hongcheki/sweet-watermark) | ![stars](https://img.shields.io/github/stars/hongcheki/sweet-watermark?style=social&label=) | PyTorch | SWEET, code, entropy threshold |

### Multi-bit

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | NAACL | [Advancing Beyond Identification: Multi-bit Watermark for Large Language Models](https://arxiv.org/abs/2308.00221)<br><sub>Yoo et al.</sub> | [bangawayoo/mb-lm-watermarking](https://github.com/bangawayoo/mb-lm-watermarking) | ![stars](https://img.shields.io/github/stars/bangawayoo/mb-lm-watermarking?style=social&label=) | PyTorch | MPAC, multi-bit |
| 2024 | USENIX Security | [REMARK-LLM: A Robust and Efficient Watermarking Framework for Generative Large Language Models](https://arxiv.org/abs/2310.12362)<br><sub>Zhang et al.</sub> | [ruisizhang123/REMARK-LLM](https://github.com/ruisizhang123/REMARK-LLM) | ![stars](https://img.shields.io/github/stars/ruisizhang123/REMARK-LLM?style=social&label=) | PyTorch | learning-based, multi-bit |
| 2024 | ICLR | [Towards Codable Watermarking for Injecting Multi-bits Information to LLMs](https://arxiv.org/abs/2307.15992)<br><sub>Wang et al.</sub> | [lancopku/codable-watermarking-for-llm](https://github.com/lancopku/codable-watermarking-for-llm) | ![stars](https://img.shields.io/github/stars/lancopku/codable-watermarking-for-llm?style=social&label=) | PyTorch | Balance-Marking, multi-bit |

### Post-hoc (edit-based)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | EMNLP | [PostMark: A Robust Blackbox Watermark for Large Language Models](https://arxiv.org/abs/2406.14517)<br><sub>Chang et al.</sub> | [lilakk/PostMark](https://github.com/lilakk/PostMark) | ![stars](https://img.shields.io/github/stars/lilakk/PostMark?style=social&label=) | PyTorch | black-box, post-hoc |
| 2024 | EMNLP | [Waterfall: Framework for Robust and Scalable Text Watermarking and Provenance for LLMs](https://arxiv.org/abs/2407.04411)<br><sub>Lau et al.</sub> | [aoi3142/Waterfall](https://github.com/aoi3142/Waterfall) | ![stars](https://img.shields.io/github/stars/aoi3142/Waterfall?style=social&label=) | PyTorch | paraphrase-based, scalable |
| 2023 | ACL | [Robust Multi-bit Natural Language Watermarking through Invariant Features](https://arxiv.org/abs/2305.01904)<br><sub>Yoo et al.</sub> | [bangawayoo/nlp-watermarking](https://github.com/bangawayoo/nlp-watermarking) | ![stars](https://img.shields.io/github/stars/bangawayoo/nlp-watermarking?style=social&label=) | PyTorch | lexical substitution, multi-bit |
| 2021 | IEEE S&P | [Adversarial Watermarking Transformer: Towards Tracing Text Provenance with Data Hiding](https://arxiv.org/abs/2009.03015)<br><sub>Abdelnabi et al.</sub> | [S-Abdelnabi/awt](https://github.com/S-Abdelnabi/awt) | ![stars](https://img.shields.io/github/stars/S-Abdelnabi/awt?style=social&label=) | PyTorch | AWT, learning-based |

### Detection / statistical test

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | NAACL Findings | [WaterSeeker: Pioneering Efficient Detection of Watermarked Segments in Large Documents](https://arxiv.org/abs/2409.05112)<br><sub>Pan et al.</sub> | [THU-BPM/WaterSeeker](https://github.com/THU-BPM/WaterSeeker) | ![stars](https://img.shields.io/github/stars/THU-BPM/WaterSeeker?style=social&label=) | PyTorch | segment detection, long documents |
| 2023 | WIFS | [Three Bricks to Consolidate Watermarks for Large Language Models](https://arxiv.org/abs/2308.00113)<br><sub>Fernandez et al.</sub> | [facebookresearch/three_bricks](https://github.com/facebookresearch/three_bricks) | ![stars](https://img.shields.io/github/stars/facebookresearch/three_bricks?style=social&label=) | PyTorch | p-value, multi-bit |

### Model-weight watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2023 | EMNLP Findings | [Watermarking LLMs with Weight Quantization](https://arxiv.org/abs/2310.11237)<br><sub>Li et al.</sub> | [Twilight92z/Quantize-Watermark](https://github.com/Twilight92z/Quantize-Watermark) | ![stars](https://img.shields.io/github/stars/Twilight92z/Quantize-Watermark?style=social&label=) | PyTorch | quantization, open-source LLM |

### Radioactivity / distillation

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | ACL | [Can LLM Watermarks Robustly Prevent Unauthorized Knowledge Distillation?](https://arxiv.org/abs/2502.11598)<br><sub>Pan et al.</sub> | [THU-BPM/Watermark-Radioactivity-Attack](https://github.com/THU-BPM/Watermark-Radioactivity-Attack) | ![stars](https://img.shields.io/github/stars/THU-BPM/Watermark-Radioactivity-Attack?style=social&label=) | PyTorch | distillation, attack |
| 2025 | ICLR | [Ward: Provable RAG Dataset Inference via LLM Watermarks](https://arxiv.org/abs/2410.03537)<br><sub>Jovanović et al.</sub> | [eth-sri/ward](https://github.com/eth-sri/ward) | ![stars](https://img.shields.io/github/stars/eth-sri/ward?style=social&label=) | PyTorch | RAG, dataset inference |
| 2024 | ICLR | [On the Learnability of Watermarks for Language Models](https://arxiv.org/abs/2312.04469)<br><sub>Gu et al.</sub> | [chenchenygu/watermark-learnability](https://github.com/chenchenygu/watermark-learnability) | ![stars](https://img.shields.io/github/stars/chenchenygu/watermark-learnability?style=social&label=) | PyTorch | distillation, learnability |
| 2024 | NeurIPS | [Watermarking Makes Language Models Radioactive](https://arxiv.org/abs/2402.14904)<br><sub>Sander et al.</sub> | [facebookresearch/radioactive-watermark](https://github.com/facebookresearch/radioactive-watermark) | ![stars](https://img.shields.io/github/stars/facebookresearch/radioactive-watermark?style=social&label=) | PyTorch | radioactivity, contamination |

### Prompt watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | IEEE S&P | [PromptCARE: Prompt Copyright Protection by Watermark Injection and Verification](https://arxiv.org/abs/2308.02816)<br><sub>Yao et al.</sub> | [grasses/PromptCARE](https://github.com/grasses/PromptCARE) | ![stars](https://img.shields.io/github/stars/grasses/PromptCARE?style=social&label=) | PyTorch | PromptCARE, prompt copyright, 隐者联盟 |

### Attack

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | ICLR | [Black-Box Detection of Language Model Watermarks](https://arxiv.org/abs/2405.20777)<br><sub>Gloaguen et al.</sub> | [eth-sri/watermark-detection](https://github.com/eth-sri/watermark-detection) | ![stars](https://img.shields.io/github/stars/eth-sri/watermark-detection?style=social&label=) | PyTorch | watermark presence detection |
| 2024 | ICML | [Watermark Stealing in Large Language Models](https://arxiv.org/abs/2402.19361)<br><sub>Jovanović et al.</sub> | [eth-sri/watermark-stealing](https://github.com/eth-sri/watermark-stealing) | ![stars](https://img.shields.io/github/stars/eth-sri/watermark-stealing?style=social&label=) | PyTorch | spoofing, scrubbing |
| 2024 | ICML | [Watermarks in the Sand: Impossibility of Strong Watermarking for Generative Models](https://arxiv.org/abs/2311.04378)<br><sub>Zhang et al.</sub> | [hlzhang109/impossibility-watermark](https://github.com/hlzhang109/impossibility-watermark) | ![stars](https://img.shields.io/github/stars/hlzhang109/impossibility-watermark?style=social&label=) | PyTorch | random walk, impossibility |
| 2023 | NeurIPS | [Paraphrasing evades detectors of AI-generated text, but retrieval is an effective defense](https://arxiv.org/abs/2303.13408)<br><sub>Krishna et al.</sub> | [martiansideofthemoon/ai-detection-paraphrases](https://github.com/martiansideofthemoon/ai-detection-paraphrases) | ![stars](https://img.shields.io/github/stars/martiansideofthemoon/ai-detection-paraphrases?style=social&label=) | PyTorch | DIPPER, paraphrase attack |

### Toolkit / benchmark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | SaTML | [MarkMyWords: Analyzing and Evaluating Language Model Watermarks](https://arxiv.org/abs/2312.00273)<br><sub>Piet et al.</sub> | [wagner-group/MarkMyWords](https://github.com/wagner-group/MarkMyWords) | ![stars](https://img.shields.io/github/stars/wagner-group/MarkMyWords?style=social&label=) | PyTorch | benchmark |
| 2024 | EMNLP Demo | [MarkLLM: An Open-Source Toolkit for LLM Watermarking](https://arxiv.org/abs/2405.10051)<br><sub>Pan et al.</sub> | [THU-BPM/MarkLLM](https://github.com/THU-BPM/MarkLLM) | ![stars](https://img.shields.io/github/stars/THU-BPM/MarkLLM?style=social&label=) | PyTorch | toolkit, KGW, Unigram, SWEET. Recommended starting point - unified implementations of 15+ LLM watermark algorithms with evaluation pipelines. |
| 2024 | ACL | [WaterBench: Towards Holistic Evaluation of Watermarks for Large Language Models](https://arxiv.org/abs/2311.07138)<br><sub>Tu et al.</sub> | [THU-KEG/WaterBench](https://github.com/THU-KEG/WaterBench) | ![stars](https://img.shields.io/github/stars/THU-KEG/WaterBench?style=social&label=) | PyTorch | benchmark |

## 🖼️ Image Watermarking (Post-hoc)

### Encoder-decoder (post-hoc)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | WACV | [InvisMark: Invisible and Robust Watermarking for AI-generated Image Provenance](https://arxiv.org/abs/2411.07795)<br><sub>Xu et al.</sub> | [microsoft/InvisMark](https://github.com/microsoft/InvisMark) | ![stars](https://img.shields.io/github/stars/microsoft/InvisMark?style=social&label=) | PyTorch | high-resolution |
| 2025 | ICLR | [Robust Watermarking Using Generative Priors Against Image Editing: From Benchmarking to Advances](https://arxiv.org/abs/2410.18775)<br><sub>Lu et al.</sub> | [Shilin-LU/VINE](https://github.com/Shilin-LU/VINE) | ![stars](https://img.shields.io/github/stars/Shilin-LU/VINE?style=social&label=) | PyTorch | VINE, W-Bench, image editing |
| 2025 | ICLR | [Watermark Anything with Localized Messages](https://arxiv.org/abs/2411.07231)<br><sub>Sander et al.</sub> | [facebookresearch/watermark-anything](https://github.com/facebookresearch/watermark-anything) | ![stars](https://img.shields.io/github/stars/facebookresearch/watermark-anything?style=social&label=) | PyTorch | WAM, localized, multiple watermarks |
| 2023 | CVPR Workshop | [RoSteALS: Robust Steganography using Autoencoder Latent Space](https://arxiv.org/abs/2304.03400)<br><sub>Bui et al.</sub> | [TuBui/RoSteALS](https://github.com/TuBui/RoSteALS) | ![stars](https://img.shields.io/github/stars/TuBui/RoSteALS?style=social&label=) | PyTorch | latent space, VQGAN |
| 2023 | arXiv | [TrustMark: Universal Watermarking for Arbitrary Resolution Images](https://arxiv.org/abs/2311.18297)<br><sub>Bui et al.</sub> | [adobe/trustmark](https://github.com/adobe/trustmark) | ![stars](https://img.shields.io/github/stars/adobe/trustmark?style=social&label=) | PyTorch | Adobe, C2PA, pip package |
| 2022 | ACM MM | [Towards Blind Watermarking: Combining Invertible and Non-invertible Mechanisms](https://arxiv.org/abs/2212.12678)<br><sub>Ma et al.</sub> | [rmpku/CIN](https://github.com/rmpku/CIN) | ![stars](https://img.shields.io/github/stars/rmpku/CIN?style=social&label=) | PyTorch | CIN, invertible |
| 2022 | ICASSP | [Watermarking Images in Self-Supervised Latent Spaces](https://arxiv.org/abs/2112.09581)<br><sub>Fernandez et al.</sub> | [facebookresearch/ssl_watermarking](https://github.com/facebookresearch/ssl_watermarking) | ![stars](https://img.shields.io/github/stars/facebookresearch/ssl_watermarking?style=social&label=) | PyTorch | SSL, DINO, optimization-based |
| 2021 | ACM MM | [MBRS: Enhancing Robustness of DNN-based Watermarking by Mini-Batch of Real and Simulated JPEG Compression](https://arxiv.org/abs/2108.08211)<br><sub>Jia et al.</sub> | [jzyustc/MBRS](https://github.com/jzyustc/MBRS) | ![stars](https://img.shields.io/github/stars/jzyustc/MBRS?style=social&label=) | PyTorch | JPEG robustness |
| 2020 | CVPR | [StegaStamp: Invisible Hyperlinks in Physical Photographs](https://arxiv.org/abs/1904.05343)<br><sub>Tancik et al.</sub> | [tancik/StegaStamp](https://github.com/tancik/StegaStamp) | ![stars](https://img.shields.io/github/stars/tancik/StegaStamp?style=social&label=) | TensorFlow | print-camera, physical |
| 2018 | ECCV | [HiDDeN: Hiding Data With Deep Networks](https://arxiv.org/abs/1807.09937)<br><sub>Zhu et al.</sub> | [ando-khachatryan/HiDDeN](https://github.com/ando-khachatryan/HiDDeN) <sub>(unofficial)</sub> | ![stars](https://img.shields.io/github/stars/ando-khachatryan/HiDDeN?style=social&label=) | PyTorch | HiDDeN, noise layers. Widely used PyTorch re-implementation; the original Lua/Torch code is at https://github.com/jirenz/HiDDeN. |

### Proactive forensics

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | CVPR | [EditGuard: Versatile Image Watermarking for Tamper Localization and Copyright Protection](https://arxiv.org/abs/2312.08883)<br><sub>Zhang et al.</sub> | [xuanyuzhang21/EditGuard](https://github.com/xuanyuzhang21/EditGuard) | ![stars](https://img.shields.io/github/stars/xuanyuzhang21/EditGuard?style=social&label=) | PyTorch | tamper localization |
| 2024 | ACM MM | [LampMark: Proactive Deepfake Detection via Training-Free Landmark Perceptual Watermarks](https://arxiv.org/abs/2411.17209)<br><sub>Wang et al.</sub> | [wangty1/LampMark](https://github.com/wangty1/LampMark) | ![stars](https://img.shields.io/github/stars/wangty1/LampMark?style=social&label=) | PyTorch | deepfake, training-free, landmark, 隐者联盟 |
| 2023 | ACM MM | [SepMark: Deep Separable Watermarking for Unified Source Tracing and Deepfake Detection](https://arxiv.org/abs/2305.06321)<br><sub>Wu et al.</sub> | [sh1newu/SepMark](https://github.com/sh1newu/SepMark) | ![stars](https://img.shields.io/github/stars/sh1newu/SepMark?style=social&label=) | PyTorch | deepfake, semi-fragile |
| 2022 | ECCV | [Watermark Vaccine: Adversarial Attacks to Prevent Watermark Removal](https://arxiv.org/abs/2207.08178)<br><sub>Liu et al.</sub> | [thinwayliu/Watermark-Vaccine](https://github.com/thinwayliu/Watermark-Vaccine) | ![stars](https://img.shields.io/github/stars/thinwayliu/Watermark-Vaccine?style=social&label=) | PyTorch | watermark protection, adversarial, 隐者联盟 |

### Attack

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | ICLR | [Image Watermarks are Removable Using Controllable Regeneration from Clean Noise](https://arxiv.org/abs/2410.05470)<br><sub>Liu et al.</sub> | [yepengliu/CtrlRegen](https://github.com/yepengliu/CtrlRegen) | ![stars](https://img.shields.io/github/stars/yepengliu/CtrlRegen?style=social&label=) | PyTorch | CtrlRegen, regeneration |
| 2025 | IEEE S&P | [UnMarker: A Universal Attack on Defensive Image Watermarking](https://arxiv.org/abs/2405.08363)<br><sub>Kassis et al.</sub> | [andrekassis/ai-watermark](https://github.com/andrekassis/ai-watermark) | ![stars](https://img.shields.io/github/stars/andrekassis/ai-watermark?style=social&label=) | PyTorch | spectral attack |
| 2024 | NeurIPS | [Invisible Image Watermarks Are Provably Removable Using Generative AI](https://arxiv.org/abs/2306.01953)<br><sub>Zhao et al.</sub> | [XuandongZhao/WatermarkAttacker](https://github.com/XuandongZhao/WatermarkAttacker) | ![stars](https://img.shields.io/github/stars/XuandongZhao/WatermarkAttacker?style=social&label=) | PyTorch | regeneration attack |
| 2024 | ICLR | [Robustness of AI-Image Detectors: Fundamental Limits and Practical Attacks](https://arxiv.org/abs/2310.00076)<br><sub>Saberi et al.</sub> | [mehrdadsaberi/watermark_robustness](https://github.com/mehrdadsaberi/watermark_robustness) | ![stars](https://img.shields.io/github/stars/mehrdadsaberi/watermark_robustness?style=social&label=) | PyTorch | diffusion purification, spoofing |

### Toolkit / benchmark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICML | [WAVES: Benchmarking the Robustness of Image Watermarks](https://arxiv.org/abs/2401.08573)<br><sub>An et al.</sub> | [umd-huang-lab/WAVES](https://github.com/umd-huang-lab/WAVES) | ![stars](https://img.shields.io/github/stars/umd-huang-lab/WAVES?style=social&label=) | PyTorch | benchmark |

## 🎨 Diffusion / Generative Model Watermarking

### Training-data watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2021 | ICCV | [Artificial Fingerprinting for Generative Models: Rooting Deepfake Attribution in Training Data](https://arxiv.org/abs/2007.08457)<br><sub>Yu et al.</sub> | [ningyu1991/ArtificialGANFingerprints](https://github.com/ningyu1991/ArtificialGANFingerprints) | ![stars](https://img.shields.io/github/stars/ningyu1991/ArtificialGANFingerprints?style=social&label=) | PyTorch | GAN, fingerprint |

### Model fine-tuning

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ECCV | [A Watermark-Conditioned Diffusion Model for IP Protection](https://arxiv.org/abs/2403.10893)<br><sub>Min et al.</sub> | [rmin2000/WaDiff](https://github.com/rmin2000/WaDiff) | ![stars](https://img.shields.io/github/stars/rmin2000/WaDiff?style=social&label=) | PyTorch | WaDiff, user identification |
| 2024 | ICML | [AquaLoRA: Toward White-box Protection for Customized Stable Diffusion Models via Watermark LoRA](https://arxiv.org/abs/2405.11135)<br><sub>Feng et al.</sub> | [Georgefwt/AquaLoRA](https://github.com/Georgefwt/AquaLoRA) | ![stars](https://img.shields.io/github/stars/Georgefwt/AquaLoRA?style=social&label=) | PyTorch | LoRA, white-box |
| 2024 | CVPR | [WOUAF: Weight Modulation for User Attribution and Fingerprinting in Text-to-Image Diffusion Models](https://arxiv.org/abs/2306.04744)<br><sub>Kim et al.</sub> | [kylemin/WOUAF](https://github.com/kylemin/WOUAF) | ![stars](https://img.shields.io/github/stars/kylemin/WOUAF?style=social&label=) | PyTorch | user attribution |
| 2023 | arXiv | [A Recipe for Watermarking Diffusion Models](https://arxiv.org/abs/2303.10137)<br><sub>Zhao et al.</sub> | [yunqing-me/WatermarkDM](https://github.com/yunqing-me/WatermarkDM) | ![stars](https://img.shields.io/github/stars/yunqing-me/WatermarkDM?style=social&label=) | PyTorch | unconditional, text-to-image |
| 2023 | ICCV | [The Stable Signature: Rooting Watermarks in Latent Diffusion Models](https://arxiv.org/abs/2303.15435)<br><sub>Fernandez et al.</sub> | [facebookresearch/stable_signature](https://github.com/facebookresearch/stable_signature) | ![stars](https://img.shields.io/github/stars/facebookresearch/stable_signature?style=social&label=) | PyTorch | VAE decoder fine-tuning, LDM |
| 2022 | ICLR | [Responsible Disclosure of Generative Models Using Scalable Fingerprinting](https://arxiv.org/abs/2012.08726)<br><sub>Yu et al.</sub> | [ningyu1991/ScalableGANFingerprints](https://github.com/ningyu1991/ScalableGANFingerprints) | ![stars](https://img.shields.io/github/stars/ningyu1991/ScalableGANFingerprints?style=social&label=) | PyTorch | GAN, scalable fingerprint |

### Initial-noise (semantic)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | ICLR | [An Undetectable Watermark for Generative Image Models](https://arxiv.org/abs/2410.07369)<br><sub>Gunn et al.</sub> | [XuandongZhao/PRC-Watermark](https://github.com/XuandongZhao/PRC-Watermark) | ![stars](https://img.shields.io/github/stars/XuandongZhao/PRC-Watermark?style=social&label=) | PyTorch | PRC, pseudorandom code, undetectable |
| 2024 | CVPR | [Gaussian Shading: Provable Performance-Lossless Image Watermarking for Diffusion Models](https://arxiv.org/abs/2404.04956)<br><sub>Yang et al.</sub> | [bsmhmmlf/Gaussian-Shading](https://github.com/bsmhmmlf/Gaussian-Shading) | ![stars](https://img.shields.io/github/stars/bsmhmmlf/Gaussian-Shading?style=social&label=) | PyTorch | lossless, training-free |
| 2024 | ECCV | [RingID: Rethinking Tree-Ring Watermarking for Enhanced Multi-Key Identification](https://arxiv.org/abs/2404.14055)<br><sub>Ci et al.</sub> | [showlab/RingID](https://github.com/showlab/RingID) | ![stars](https://img.shields.io/github/stars/showlab/RingID?style=social&label=) | PyTorch | multi-key, Tree-Ring |
| 2024 | NeurIPS | [ROBIN: Robust and Invisible Watermarks for Diffusion Models with Adversarial Optimization](https://arxiv.org/abs/2411.03862)<br><sub>Huang et al.</sub> | [Hannah1102/ROBIN](https://github.com/Hannah1102/ROBIN) | ![stars](https://img.shields.io/github/stars/Hannah1102/ROBIN?style=social&label=) | PyTorch | adversarial optimization |
| 2023 | NeurIPS | [Tree-Ring Watermarks: Fingerprints for Diffusion Images that are Invisible and Robust](https://arxiv.org/abs/2305.20030)<br><sub>Wen et al.</sub> | [YuxinWenRick/tree-ring-watermark](https://github.com/YuxinWenRick/tree-ring-watermark) | ![stars](https://img.shields.io/github/stars/YuxinWenRick/tree-ring-watermark?style=social&label=) | PyTorch | Fourier, DDIM inversion, training-free |

### Encoder-decoder (post-hoc)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | NeurIPS | [Attack-Resilient Image Watermarking Using Stable Diffusion](https://arxiv.org/abs/2401.04247)<br><sub>Zhang et al.</sub> | [zhanglijun95/ZoDiac](https://github.com/zhanglijun95/ZoDiac) | ![stars](https://img.shields.io/github/stars/zhanglijun95/ZoDiac?style=social&label=) | PyTorch | ZoDiac, latent optimization |

### Latent-space

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | arXiv | [Latent Watermark: Inject and Detect Watermarks in Latent Diffusion Space](https://arxiv.org/abs/2404.00230)<br><sub>Meng et al.</sub> | [RichardSunnyMeng/LatentWatermark-official-codes](https://github.com/RichardSunnyMeng/LatentWatermark-official-codes) | ![stars](https://img.shields.io/github/stars/RichardSunnyMeng/LatentWatermark-official-codes?style=social&label=) | PyTorch | latent space |

### Autoregressive (token-level)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | arXiv | [Watermarking Autoregressive Image Generation](https://arxiv.org/abs/2506.16349)<br><sub>Jovanović et al.</sub> | [facebookresearch/wmar](https://github.com/facebookresearch/wmar) | ![stars](https://img.shields.io/github/stars/facebookresearch/wmar?style=social&label=) | PyTorch | autoregressive, token watermark |

### Fine-tuning / in-generation

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | CVPR | [SleeperMark: Towards Robust Watermark against Fine-Tuning Text-to-image Diffusion Models](https://arxiv.org/abs/2412.04852)<br><sub>Wang et al.</sub> | [taco-group/SleeperMark](https://github.com/taco-group/SleeperMark) | ![stars](https://img.shields.io/github/stars/taco-group/SleeperMark?style=social&label=) | PyTorch | auto-curated |

### Diffusion / generative

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2023 | NeurIPS | [Mirror Diffusion Models for Constrained and Watermarked Generation](https://arxiv.org/abs/2310.01236)<br><sub>Liu et al.</sub> | [ghliu/mdm](https://github.com/ghliu/mdm) | ![stars](https://img.shields.io/github/stars/ghliu/mdm?style=social&label=) | PyTorch | auto-curated |

### Attack

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | CVPR | [Black-Box Forgery Attacks on Semantic Watermarks for Diffusion Models](https://arxiv.org/abs/2412.03283)<br><sub>Müller et al.</sub> | [and-mill/semantic-forgery](https://github.com/and-mill/semantic-forgery) | ![stars](https://img.shields.io/github/stars/and-mill/semantic-forgery?style=social&label=) | PyTorch | forgery, Tree-Ring, Gaussian Shading |

### Toolkit / benchmark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | arXiv | [MarkDiffusion: An Open-Source Toolkit for Generative Watermarking of Latent Diffusion Models](https://arxiv.org/abs/2509.10569)<br><sub>Pan et al.</sub> | [THU-BPM/MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) | ![stars](https://img.shields.io/github/stars/THU-BPM/MarkDiffusion?style=social&label=) | PyTorch | toolkit, Tree-Ring, Gaussian Shading, ROBIN. Unified implementations of diffusion watermarks (image and video) with evaluation pipelines. |

## 🔊 Audio & Speech Watermarking

### Encoder-decoder (post-hoc)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | ICML | [Proactive Detection of Voice Cloning with Localized Watermarking](https://arxiv.org/abs/2401.17264)<br><sub>Roman et al.</sub> | [facebookresearch/audioseal](https://github.com/facebookresearch/audioseal) | ![stars](https://img.shields.io/github/stars/facebookresearch/audioseal?style=social&label=) | PyTorch | AudioSeal, localized, pip package |
| 2024 | Interspeech | [SilentCipher: Deep Audio Watermarking](https://arxiv.org/abs/2406.03822)<br><sub>Singh et al.</sub> | [sony/silentcipher](https://github.com/sony/silentcipher) | ![stars](https://img.shields.io/github/stars/sony/silentcipher?style=social&label=) | PyTorch | Sony, psychoacoustic |
| 2023 | arXiv | [WavMark: Watermarking for Audio Generation](https://arxiv.org/abs/2308.12770)<br><sub>Chen et al.</sub> | [wavmark/wavmark](https://github.com/wavmark/wavmark) | ![stars](https://img.shields.io/github/stars/wavmark/wavmark?style=social&label=) | PyTorch | invertible, pip package |

### Training-data watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | NDSS | [Detecting Voice Cloning Attacks via Timbre Watermarking](https://arxiv.org/abs/2312.03410)<br><sub>Liu et al.</sub> | [TimbreWatermarking/TimbreWatermarking](https://github.com/TimbreWatermarking/TimbreWatermarking) | ![stars](https://img.shields.io/github/stars/TimbreWatermarking/TimbreWatermarking?style=social&label=) | PyTorch | voice cloning, timbre |

### Audio watermarking

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | EMNLP | [IDEAW: Robust Neural Audio Watermarking with Invertible Dual-Embedding](https://arxiv.org/abs/2409.19627)<br><sub>Li et al.</sub> | [PecholaL/IDEAW](https://github.com/PecholaL/IDEAW) | ![stars](https://img.shields.io/github/stars/PecholaL/IDEAW?style=social&label=) | PyTorch | auto-curated |

### Toolkit / benchmark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | NeurIPS D&B | [AudioMarkBench: Benchmarking Robustness of Audio Watermarking](https://arxiv.org/abs/2406.06979)<br><sub>Liu et al.</sub> | [mileskuo42/AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) | ![stars](https://img.shields.io/github/stars/mileskuo42/AudioMarkBench?style=social&label=) | PyTorch | benchmark |

## 🎬 Video Watermarking

### Encoder-decoder (post-hoc)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | arXiv | [Video Seal: Open and Efficient Video Watermarking](https://arxiv.org/abs/2412.09492)<br><sub>Fernandez et al.</sub> | [facebookresearch/videoseal](https://github.com/facebookresearch/videoseal) | ![stars](https://img.shields.io/github/stars/facebookresearch/videoseal?style=social&label=) | PyTorch | Meta, open-source, training code |
| 2019 | arXiv | [Robust Invisible Video Watermarking with Attention](https://arxiv.org/abs/1909.01285)<br><sub>Zhang et al.</sub> | [DAI-Lab/RivaGAN](https://github.com/DAI-Lab/RivaGAN) | ![stars](https://img.shields.io/github/stars/DAI-Lab/RivaGAN?style=social&label=) | PyTorch | RivaGAN, attention |

### Initial-noise (semantic)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | ICLR | [VideoShield: Regulating Diffusion-based Video Generation Models via Watermarking](https://arxiv.org/abs/2501.14195)<br><sub>Hu et al.</sub> | [hurunyi/VideoShield](https://github.com/hurunyi/VideoShield) | ![stars](https://img.shields.io/github/stars/hurunyi/VideoShield?style=social&label=) | PyTorch | video diffusion, tamper localization, training-free |

## 🧠 Model / Dataset Watermarking & Fingerprinting

### White-box (weight) watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2019 | NeurIPS | [Rethinking Deep Neural Network Ownership Verification: Embedding Passports to Defeat Ambiguity Attacks](https://arxiv.org/abs/1909.07830)<br><sub>Fan et al.</sub> | [kamwoh/DeepIPR](https://github.com/kamwoh/DeepIPR) | ![stars](https://img.shields.io/github/stars/kamwoh/DeepIPR?style=social&label=) | PyTorch | passport, ambiguity attack |
| 2017 | ICMR | [Embedding Watermarks into Deep Neural Networks](https://arxiv.org/abs/1701.04082)<br><sub>Uchida et al.</sub> | [yu4u/dnn-watermark](https://github.com/yu4u/dnn-watermark) | ![stars](https://img.shields.io/github/stars/yu4u/dnn-watermark?style=social&label=) | Keras | weight regularizer |

### Black-box (backdoor) watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2023 | ACL | [Are You Copying My Model? Protecting the Copyright of Large Language Models for EaaS via Backdoor Watermark](https://arxiv.org/abs/2305.10036)<br><sub>Peng et al.</sub> | [yjw1029/EmbMarker](https://github.com/yjw1029/EmbMarker) | ![stars](https://img.shields.io/github/stars/yjw1029/EmbMarker?style=social&label=) | PyTorch | EmbMarker, embedding-as-a-service |
| 2023 | IEEE TNNLS | [Unambiguous and High-Fidelity Backdoor Watermarking for Deep Neural Networks](https://doi.org/10.1109/TNNLS.2023.3250210) | [ghua-ac/DNN_Watermark](https://github.com/ghua-ac/DNN_Watermark) | ![stars](https://img.shields.io/github/stars/ghua-ac/DNN_Watermark?style=social&label=) | PyTorch | backdoor, unambiguous, 隐者联盟 |
| 2021 | USENIX Security | [Entangled Watermarks as a Defense against Model Extraction](https://arxiv.org/abs/2002.12200)<br><sub>Jia et al.</sub> | [cleverhans-lab/entangled-watermark](https://github.com/cleverhans-lab/entangled-watermark) | ![stars](https://img.shields.io/github/stars/cleverhans-lab/entangled-watermark?style=social&label=) | TensorFlow | EWE, model extraction |
| 2018 | USENIX Security | [Turning Your Weakness Into a Strength: Watermarking Deep Neural Networks by Backdooring](https://arxiv.org/abs/1802.04633)<br><sub>Adi et al.</sub> | [adiyoss/WatermarkNN](https://github.com/adiyoss/WatermarkNN) | ![stars](https://img.shields.io/github/stars/adiyoss/WatermarkNN?style=social&label=) | PyTorch | backdoor, trigger set |

### Fingerprinting

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | NeurIPS | [HuRef: HUman-REadable Fingerprint for Large Language Models](https://arxiv.org/abs/2312.04828)<br><sub>Zeng et al.</sub> | [LUMIA-Group/HuRef](https://github.com/LUMIA-Group/HuRef) | ![stars](https://img.shields.io/github/stars/LUMIA-Group/HuRef?style=social&label=) | PyTorch | LLM fingerprint, training-free |
| 2024 | NAACL | [Instructional Fingerprinting of Large Language Models](https://arxiv.org/abs/2401.12255)<br><sub>Xu et al.</sub> | [cnut1648/Model-Fingerprint](https://github.com/cnut1648/Model-Fingerprint) | ![stars](https://img.shields.io/github/stars/cnut1648/Model-Fingerprint?style=social&label=) | PyTorch | LLM fingerprint, instruction tuning |
| 2022 | arXiv | [MOVE: Effective and Harmless Ownership Verification via Embedded External Features](https://arxiv.org/abs/2208.02820)<br><sub>Li et al.</sub> | [THUYimingLi/MOVE](https://github.com/THUYimingLi/MOVE) | ![stars](https://img.shields.io/github/stars/THUYimingLi/MOVE?style=social&label=) | PyTorch | external features |
| 2021 | ICLR | [Dataset Inference: Ownership Resolution in Machine Learning](https://arxiv.org/abs/2104.10706)<br><sub>Maini et al.</sub> | [cleverhans-lab/dataset-inference](https://github.com/cleverhans-lab/dataset-inference) | ![stars](https://img.shields.io/github/stars/cleverhans-lab/dataset-inference?style=social&label=) | PyTorch | model stealing, ownership |

### Dataset watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2023 | IEEE TIFS | [Black-box Dataset Ownership Verification via Backdoor Watermarking](https://arxiv.org/abs/2209.06015)<br><sub>Li et al.</sub> | [THUYimingLi/DVBW](https://github.com/THUYimingLi/DVBW) | ![stars](https://img.shields.io/github/stars/THUYimingLi/DVBW?style=social&label=) | PyTorch | DVBW |
| 2023 | NeurIPS | [Domain Watermark: Effective and Harmless Dataset Copyright Protection is Closed at Hand](https://arxiv.org/abs/2310.14942)<br><sub>Guo et al.</sub> | [JunfengGo/Domain-Watermark](https://github.com/JunfengGo/Domain-Watermark) | ![stars](https://img.shields.io/github/stars/JunfengGo/Domain-Watermark?style=social&label=) | PyTorch | harmless |
| 2022 | NeurIPS | [Untargeted Backdoor Watermark: Towards Harmless and Stealthy Dataset Copyright Protection](https://arxiv.org/abs/2210.00875)<br><sub>Li et al.</sub> | [THUYimingLi/Untargeted_Backdoor_Watermark](https://github.com/THUYimingLi/Untargeted_Backdoor_Watermark) | ![stars](https://img.shields.io/github/stars/THUYimingLi/Untargeted_Backdoor_Watermark?style=social&label=) | PyTorch | UBW, dataset ownership verification |
| 2020 | ICML | [Radioactive data: tracing through training](https://arxiv.org/abs/2002.00937)<br><sub>Sablayrolles et al.</sub> | [facebookresearch/radioactive_data](https://github.com/facebookresearch/radioactive_data) | ![stars](https://img.shields.io/github/stars/facebookresearch/radioactive_data?style=social&label=) | PyTorch | radioactive data, dataset ownership |

### Toolkit / benchmark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2022 | IEEE S&P | [SoK: How Robust is Image Classification Deep Neural Network Watermarking?](https://arxiv.org/abs/2108.04974)<br><sub>Lukas et al.</sub> | [dnn-security/Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) | ![stars](https://img.shields.io/github/stars/dnn-security/Watermark-Robustness-Toolbox?style=social&label=) | PyTorch | toolbox, removal attacks |

## 🧊 3D Watermarking (NeRF / 3DGS / Mesh)

### NeRF watermark / steganography

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2026 | arXiv | [StegoNGP: 3D Cryptographic Steganography using Instant-NGP](https://arxiv.org/abs/2603.00949)<br><sub>Jiang et al.</sub> | [jiang-wenxiang/StegoNGP](https://github.com/jiang-wenxiang/StegoNGP) | ![stars](https://img.shields.io/github/stars/jiang-wenxiang/StegoNGP?style=social&label=) | PyTorch | Instant-NGP, hash grid, cryptographic |
| 2025 | ICCV Workshop | [MultiNeRF: Multiple Watermark Embedding for Neural Radiance Fields](https://arxiv.org/abs/2504.02517)<br><sub>Kulthe et al.</sub> | [yash-research/MultiNeRF-code](https://github.com/yash-research/MultiNeRF-code) | ![stars](https://img.shields.io/github/stars/yash-research/MultiNeRF-code?style=social&label=) | PyTorch | NeRF, multiple watermarks |
| 2025 | arXiv | [The NeRF Signature: Codebook-Aided Watermarking for Neural Radiance Fields](https://arxiv.org/abs/2502.19125)<br><sub>Luo et al.</sub> | [luo-ziyuan/NeRF_Signature](https://github.com/luo-ziyuan/NeRF_Signature) | ![stars](https://img.shields.io/github/stars/luo-ziyuan/NeRF_Signature?style=social&label=) | PyTorch | NeRF, codebook, multi-bit |
| 2024 | ECCV | [GeometrySticker: Enabling Ownership Claim of Recolorized Neural Radiance Fields](https://arxiv.org/abs/2407.13390)<br><sub>Huang et al.</sub> | [kevinhuangxf/GeometrySticker](https://github.com/kevinhuangxf/GeometrySticker) | ![stars](https://img.shields.io/github/stars/kevinhuangxf/GeometrySticker?style=social&label=) | PyTorch | NeRF, geometry watermark, recolorization |
| 2023 | ICCV | [CopyRNeRF: Protecting the CopyRight of Neural Radiance Fields](https://arxiv.org/abs/2307.11526)<br><sub>Luo et al.</sub> | [luo-ziyuan/CopyRNeRF-code](https://github.com/luo-ziyuan/CopyRNeRF-code) | ![stars](https://img.shields.io/github/stars/luo-ziyuan/CopyRNeRF-code?style=social&label=) | PyTorch | NeRF, color representation, copyright |
| 2023 | ICCV | [StegaNeRF: Embedding Invisible Information within Neural Radiance Fields](https://arxiv.org/abs/2212.01602)<br><sub>Li et al.</sub> | [chenxinli001/StegaNeRF](https://github.com/chenxinli001/StegaNeRF) | ![stars](https://img.shields.io/github/stars/chenxinli001/StegaNeRF?style=social&label=) | PyTorch | NeRF, steganography, rendered-view extraction |

### 3D Gaussian Splatting watermark

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2026 | ICLR | [CompMarkGS: Robust Watermarking for Compressed 3D Gaussian Splatting](https://arxiv.org/abs/2503.12836)<br><sub>In et al.</sub> | [kuai-lab/iclr26_CompMarkGS](https://github.com/kuai-lab/iclr26_CompMarkGS) | ![stars](https://img.shields.io/github/stars/kuai-lab/iclr26_CompMarkGS?style=social&label=) | PyTorch | 3DGS, compression robustness |
| 2026 | arXiv | [SemGuard: Semantics-Decoupled Watermarking for Gaussian Splatting](https://arxiv.org/abs/2611.28636)<br><sub>Shi et al.</sub> | [shisyy/SemGuard](https://github.com/shisyy/SemGuard) | ![stars](https://img.shields.io/github/stars/shisyy/SemGuard?style=social&label=) | PyTorch | 3DGS, semantic |
| 2025 | CVPR | [3D-GSW: 3D Gaussian Splatting for Robust Watermarking](https://arxiv.org/abs/2409.13222)<br><sub>Jang et al.</sub> | [kuai-lab/cvpr25_3D-GSW](https://github.com/kuai-lab/cvpr25_3D-GSW) | ![stars](https://img.shields.io/github/stars/kuai-lab/cvpr25_3D-GSW?style=social&label=) | PyTorch | 3DGS, frequency-guided densification |
| 2025 | CVPR | [GuardSplat: Efficient and Robust Watermarking for 3D Gaussian Splatting](https://arxiv.org/abs/2411.19895)<br><sub>Chen et al.</sub> | [NarcissusEx/GuardSplat](https://github.com/NarcissusEx/GuardSplat) | ![stars](https://img.shields.io/github/stars/NarcissusEx/GuardSplat?style=social&label=) | PyTorch | 3DGS, CLIP-guided, efficient |
| 2025 | arXiv | [MarkSplatter: Generalizable Watermarking for 3D Gaussian Splatting Model via Splatter Image Structure](https://arxiv.org/abs/2509.00757)<br><sub>Huang et al.</sub> | [kevinhuangxf/marksplatter](https://github.com/kevinhuangxf/marksplatter) | ![stars](https://img.shields.io/github/stars/kevinhuangxf/marksplatter?style=social&label=) | PyTorch | 3DGS, generalizable, feed-forward |
| 2024 | NeurIPS | [GaussianMarker: Uncertainty-Aware Copyright Protection of 3D Gaussian Splatting](https://arxiv.org/abs/2410.23718)<br><sub>Huang et al.</sub> | [kevinhuangxf/GaussianMarker](https://github.com/kevinhuangxf/GaussianMarker) | ![stars](https://img.shields.io/github/stars/kevinhuangxf/GaussianMarker?style=social&label=) | PyTorch | 3DGS, uncertainty, 2D & 3D extraction |

### 3D Gaussian Splatting steganography

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2026 | IEEE TMM | [IBRSteG: Learning a Generalizable Steganography Framework for 3D Gaussian Splatting](https://arxiv.org/abs/2606.30024)<br><sub>Kong et al.</sub> | [LingXiang2023/IBRSteG](https://github.com/LingXiang2023/IBRSteG) | ![stars](https://img.shields.io/github/stars/LingXiang2023/IBRSteG?style=social&label=) | PyTorch | 3DGS, generalizable, image-based rendering |
| 2025 | ICASSP | [ConcealGS: Concealing Invisible Copyright Information in 3D Gaussian Splatting](https://arxiv.org/abs/2501.03605)<br><sub>Yang et al.</sub> | [zxk1212/ConcealGS](https://github.com/zxk1212/ConcealGS) | ![stars](https://img.shields.io/github/stars/zxk1212/ConcealGS?style=social&label=) | PyTorch | 3DGS, implicit information |
| 2024 | NeurIPS | [GS-Hider: Hiding Messages into 3D Gaussian Splatting](https://arxiv.org/abs/2405.15118)<br><sub>Zhang et al.</sub> | [xuanyuzhang21/GS-Hider](https://github.com/xuanyuzhang21/GS-Hider) | ![stars](https://img.shields.io/github/stars/xuanyuzhang21/GS-Hider?style=social&label=) | PyTorch | 3DGS, steganography, scene hiding |

### Mesh / point cloud

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2024 | arXiv | [PointNCBW: Towards Dataset Ownership Verification for Point Clouds via Negative Clean-label Backdoor Watermark](https://arxiv.org/abs/2408.05500)<br><sub>Wei et al.</sub> | [weic0810/PointNCBW](https://github.com/weic0810/PointNCBW) | ![stars](https://img.shields.io/github/stars/weic0810/PointNCBW?style=social&label=) | PyTorch | point cloud, dataset ownership |
| 2024 | AAAI | [Rethinking Mesh Watermark: Towards Highly Robust and Adaptable Deep 3D Mesh Watermarking](https://arxiv.org/abs/2307.11628)<br><sub>Zhu et al.</sub> | [BigBang019/Deep3DMark](https://github.com/BigBang019/Deep3DMark) | ![stars](https://img.shields.io/github/stars/BigBang019/Deep3DMark?style=social&label=) | PyTorch | mesh, deep watermarking |
| 2024 | arXiv | [Towards Secure and Usable 3D Assets: A Novel Framework for Automatic Visible Watermarking](https://arxiv.org/abs/2409.00314)<br><sub>Singh et al.</sub> | [vbdi/3dviswatermark](https://github.com/vbdi/3dviswatermark) | ![stars](https://img.shields.io/github/stars/vbdi/3dviswatermark?style=social&label=) | PyTorch | visible watermark, 3D assets |
| 2022 | arXiv | [Adaptive 3D Mesh Steganography Based on Feature-Preserving Distortion](https://arxiv.org/abs/2209.08884)<br><sub>Zhang et al.</sub> | [zjhJOJO/3D-steganography-based-on-FPD](https://github.com/zjhJOJO/3D-steganography-based-on-FPD) | ![stars](https://img.shields.io/github/stars/zjhJOJO/3D-steganography-based-on-FPD?style=social&label=) | MATLAB / Python | mesh, steganography |

### Attack

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2025 | arXiv | [Can Protective Watermarking Safeguard the Copyright of 3D Gaussian Splatting?](https://arxiv.org/abs/2511.22262)<br><sub>Huang et al.</sub> | [insightlab-CG-3DV/GSPure](https://github.com/insightlab-CG-3DV/GSPure) | ![stars](https://img.shields.io/github/stars/insightlab-CG-3DV/GSPure?style=social&label=) | PyTorch | 3DGS, watermark removal, GSPure |
| 2025 | arXiv | [Fading the Digital Ink: A Universal Black-Box Attack Framework for 3DGS Watermarking Systems](https://arxiv.org/abs/2508.07263)<br><sub>Zeng et al.</sub> | [ZengQYuan/GMEA](https://github.com/ZengQYuan/GMEA) | ![stars](https://img.shields.io/github/stars/ZengQYuan/GMEA?style=social&label=) | PyTorch | 3DGS, black-box attack |

## 🧩 Traditional & Other

### Traditional (frequency domain)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2020 | Tool | invisible-watermark (DWT-DCT / DWT-DCT-SVD / RivaGAN) | [ShieldMnt/invisible-watermark](https://github.com/ShieldMnt/invisible-watermark) | ![stars](https://img.shields.io/github/stars/ShieldMnt/invisible-watermark?style=social&label=) | Python / OpenCV | DWT, DCT, SVD, used by Stable Diffusion. Default watermark library used in the original Stable Diffusion release. |
| 2019 | Tool | blind_watermark (DWT-DCT-SVD blind watermarking) | [guofei9987/blind_watermark](https://github.com/guofei9987/blind_watermark) | ![stars](https://img.shields.io/github/stars/guofei9987/blind_watermark?style=social&label=) | Python / NumPy | DWT, DCT, SVD, pip package |


## 🤝 Contributing

New paper? Video? Broken link? Better re-implementation? Open an [issue](https://github.com/Littlefish202306/Awesome-Watermarking-Code/issues/new/choose) or edit the YAML in
`data/` and send a PR — see [CONTRIBUTING.md](CONTRIBUTING.md). **Do not edit README.md directly**; it is generated by `scripts/build.py`.

## 📌 Citation

If this list helps your research, please consider starring ⭐ the repo and citing:

```bibtex
@misc{awesome_watermarking_code,
  title        = {Awesome Watermarking with Code: A Reproducibility-Oriented Collection of Watermarking Papers},
  howpublished = {\url{https://github.com/Littlefish202306/Awesome-Watermarking-Code}},
  year         = {2026}
}
```

## 📄 License

[CC0 1.0](LICENSE) for the list; each linked repository keeps its own license.

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Littlefish202306/Awesome-Watermarking-Code&type=Date)](https://star-history.com/#Littlefish202306/Awesome-Watermarking-Code&Date)
