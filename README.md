<div align="center">

# 💧 Awesome Watermarking with Code

**A curated, reproducibility-oriented collection of watermarking papers *that release code*,
with automatic tracking of the latest work.**

[![Website](https://img.shields.io/badge/🌐_Website-search_&_filter-blue)](https://your_github_id.github.io/Awesome-Watermarking-Code/)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![Track arXiv](https://github.com/YOUR_GITHUB_ID/Awesome-Watermarking-Code/actions/workflows/track.yml/badge.svg)](https://github.com/YOUR_GITHUB_ID/Awesome-Watermarking-Code/actions/workflows/track.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](LICENSE)

**English** | [简体中文](README_zh.md)

**96** curated papers with code (**94** repositories) · **157** auto-tracked recent papers · last updated 2026-12-29

</div>

## Why this repo?

Many watermarking papers are hard to reproduce because the code is scattered, unofficial, moved, or missing.
This repository **only lists papers with publicly available code**, records the framework / official status /
toolkit support for each, and keeps the list fresh with a weekly bot that scans arXiv and Hugging Face Papers.

- 🔎 **[Website](https://your_github_id.github.io/Awesome-Watermarking-Code/)** — full-text search, filter by modality / type / year / venue, sort by GitHub stars.
- 🗂️ **Structured data** — every entry lives in [`data/papers/*.yaml`](data/papers); README and website are generated from it.
- 🤖 **Auto-tracking** — [`track.yml`](.github/workflows/track.yml) scans arXiv + Hugging Face Papers every week, commits new papers with code to the "Latest" list and opens a curation issue.
- 🩺 **Link health** — [`verify.yml`](.github/workflows/verify.yml) checks every repo / arXiv ID monthly and refreshes stars.

### 🚀 Reproduction quick-start

| If you work on... | Start from this unified codebase |
|---|---|
| LLM text watermarks (KGW, Unigram, SWEET, UPV, SIR, EXP, SynthID, ...) | [THU-BPM/MarkLLM](https://github.com/THU-BPM/MarkLLM) |
| Diffusion image/video watermarks (Tree-Ring, Gaussian Shading, ROBIN, PRC, ...) | [THU-BPM/MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) |
| Image watermark robustness benchmark | [umd-huang-lab/WAVES](https://github.com/umd-huang-lab/WAVES), [W-Bench (VINE)](https://github.com/Shilin-LU/VINE) |
| Audio watermarks | [facebookresearch/audioseal](https://github.com/facebookresearch/audioseal), [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) |
| DNN model watermark removal | [Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) |

See [docs/REPRODUCTION.md](docs/REPRODUCTION.md) for environment tips and common pitfalls.

## 🆕 Latest papers with code (auto-tracked)

> Found automatically from arXiv / Hugging Face Papers and **not yet curated** (categories are keyword guesses).
> Showing the newest entries — see [TRACKED.md](TRACKED.md) for all 157. Help us curate them via PR!

| Date | Paper | Code | Category |
|:---:|---|---|:---:|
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
| 2026-09-29 | [AutoMark: Enabling Autoresearch to Discover Better LLM Watermarks](https://arxiv.org/abs/2609.37310)<br><sub>Thibaud Gloaguen, Robin Staab, Martin Vechev</sub> | [eth-sri/automark](https://github.com/eth-sri/automark) | 📝 LLM / Text Watermarking |
| 2026-09-27 | [CertMark: Distortion-Free Multi-Bit Watermarking with Certified Decoding](https://arxiv.org/abs/2609.33332)<br><sub>Paweł Batorski, Przemysław Spurek, Paul Swoboda</sub> | [Batorskq/CertMark](https://github.com/Batorskq/CertMark) | 📝 LLM / Text Watermarking |

## 📚 Contents

- [LLM / Text Watermarking](#-llm--text-watermarking) (37)
- [Image Watermarking (Post-hoc)](#-image-watermarking-post-hoc) (17)
- [Diffusion / Generative Model Watermarking](#-diffusion--generative-model-watermarking) (17)
- [Audio & Speech Watermarking](#-audio--speech-watermarking) (5)
- [Video Watermarking](#-video-watermarking) (3)
- [Model / Dataset Watermarking & Fingerprinting](#-model--dataset-watermarking--fingerprinting) (14)
- [3D, Traditional & Other](#-3d-traditional--other) (3)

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
| 2023 | ACM MM | [SepMark: Deep Separable Watermarking for Unified Source Tracing and Deepfake Detection](https://arxiv.org/abs/2305.06321)<br><sub>Wu et al.</sub> | [sh1newu/SepMark](https://github.com/sh1newu/SepMark) | ![stars](https://img.shields.io/github/stars/sh1newu/SepMark?style=social&label=) | PyTorch | deepfake, semi-fragile |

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

## 🧩 3D, Traditional & Other

### 3D / NeRF

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2023 | ICCV | [CopyRNeRF: Protecting the CopyRight of Neural Radiance Fields](https://arxiv.org/abs/2307.11526)<br><sub>Luo et al.</sub> | [luo-ziyuan/CopyRNeRF](https://github.com/luo-ziyuan/CopyRNeRF) | ![stars](https://img.shields.io/github/stars/luo-ziyuan/CopyRNeRF?style=social&label=) | PyTorch | NeRF |

### Traditional (frequency domain)

| Year | Venue | Paper | Code | Stars | Framework | Notes |
|:---:|:---:|---|---|:---:|:---:|---|
| 2020 | Tool | invisible-watermark (DWT-DCT / DWT-DCT-SVD / RivaGAN) | [ShieldMnt/invisible-watermark](https://github.com/ShieldMnt/invisible-watermark) | ![stars](https://img.shields.io/github/stars/ShieldMnt/invisible-watermark?style=social&label=) | Python / OpenCV | DWT, DCT, SVD, used by Stable Diffusion. Default watermark library used in the original Stable Diffusion release. |
| 2019 | Tool | blind_watermark (DWT-DCT-SVD blind watermarking) | [guofei9987/blind_watermark](https://github.com/guofei9987/blind_watermark) | ![stars](https://img.shields.io/github/stars/guofei9987/blind_watermark?style=social&label=) | Python / NumPy | DWT, DCT, SVD, pip package |


## 🤝 Contributing

New paper? Broken link? Found a better re-implementation? Please open an
[issue](https://github.com/YOUR_GITHUB_ID/Awesome-Watermarking-Code/issues/new/choose) or edit the YAML in `data/papers/` and send a PR —
see [CONTRIBUTING.md](CONTRIBUTING.md). **Do not edit README.md directly**; it is generated by `scripts/build.py`.

## 📄 License

[CC0 1.0](LICENSE) for the list; each linked repository keeps its own license.

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=YOUR_GITHUB_ID/Awesome-Watermarking-Code&type=Date)](https://star-history.com/#YOUR_GITHUB_ID/Awesome-Watermarking-Code&Date)
