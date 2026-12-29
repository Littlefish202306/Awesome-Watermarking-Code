# Reproduction Guide / 复现指南

Practical notes for reproducing watermarking papers. PRs adding your own experience are very welcome.
复现水印论文的实用笔记，欢迎补充你的经验。

## 1. Use unified toolkits first / 优先使用统一工具包

Re-implementing every baseline wastes time and introduces inconsistencies. 逐个复现基线既费时又容易引入不一致。

| Modality | Toolkit | Algorithms covered (non-exhaustive) |
|---|---|---|
| LLM text | [MarkLLM](https://github.com/THU-BPM/MarkLLM) | KGW, Unigram, SWEET, UPV, EWD, SIR, X-SIR, DiPmark, Unbiased, EXP, EXP-edit, SynthID, ... (see repo for the current list) |
| LLM text | [MarkMyWords](https://github.com/wagner-group/MarkMyWords) | Benchmark for KGW / EXP / distortion-free schemes |
| LLM text | HF `transformers` | `WatermarkingConfig` (KGW) and `SynthIDTextWatermarkingConfig` built into `generate()` |
| Diffusion | [MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) | Tree-Ring, Gaussian Shading, RingID, ROBIN, PRC, ... (image & video; see repo for the current list) |
| Image | [WAVES](https://github.com/umd-huang-lab/WAVES), [W-Bench](https://github.com/Shilin-LU/VINE) | Robustness benchmarks (distortion, regeneration, adversarial, editing) |
| Image / video | [videoseal](https://github.com/facebookresearch/videoseal) | Video Seal plus several image/video baselines behind one API |
| Audio | [AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) | AudioSeal, WavMark, Timbre under many perturbations |
| DNN models | [Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) | Many DNN watermarking schemes and removal attacks (from the S&P'22 SoK) |

## 2. Common pitfalls / 常见坑

**LLM text watermarks**
- Detection z-scores depend heavily on the tokenizer, `gamma`/`delta`, hashing context width and whether repeated n-grams are ignored — report them all.
  检测 z 值强烈依赖分词器、`gamma`/`delta`、哈希上下文长度以及是否忽略重复 n-gram，务必完整报告。
- Distortion-free schemes (EXP, ITS, SynthID) need the same key **and** the same generation length assumptions at detection time.
- Use fixed seeds and the same prompt set (e.g. C4 RealNewsLike, OpenGen, LFQA) for comparable numbers; perplexity must be computed with a fixed oracle model.

**Diffusion watermarks**
- Initial-noise methods (Tree-Ring, Gaussian Shading, PRC) rely on DDIM inversion: detection depends on the scheduler, inversion steps and the *empty* prompt used at inversion.
  初始噪声类方法依赖 DDIM 反演，检测结果与调度器、反演步数和反演时使用的空提示词有关。
- Check the Stable Diffusion version (`stabilityai/stable-diffusion-2-1-base` is the de-facto default) — many HF checkpoints were moved/removed; mirror them early.
- In China, set `HF_ENDPOINT=https://hf-mirror.com` or use a proxy to download checkpoints. 国内可设置 `HF_ENDPOINT=https://hf-mirror.com`。

**Post-hoc image watermarks**
- Report PSNR/SSIM at the *same* resolution as training (most models are trained at 128/256 px and upscale residuals for larger images).
- JPEG simulation: differentiable JPEG vs. real JPEG (MBRS-style mini-batch mixing) gives very different robustness.

**Audio**
- Sampling rate mismatch (16 kHz vs 44.1 kHz) silently breaks detectors — resample first.

## 3. Reporting checklist / 报告清单

- [ ] Code commit hash and checkpoint used / 使用的代码 commit 与权重
- [ ] Message length (bits), key, hyper-parameters / 消息长度、密钥、超参
- [ ] Quality metrics (PPL / PSNR / SSIM / FID / CLIP score / PESQ) and detection metrics (TPR@1%FPR, AUC, bit accuracy)
- [ ] Exact attack parameters / 攻击参数
