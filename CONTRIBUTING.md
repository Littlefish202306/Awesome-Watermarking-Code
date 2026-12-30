# Contributing / 贡献指南

Thanks for helping researchers reproduce watermarking work faster! 感谢你帮助大家更快复现水印工作！

## Inclusion criteria / 收录标准

1. The paper is about **watermarking or fingerprinting** (content, model or dataset), including attacks, benchmarks and toolkits.
   论文与**水印/指纹**相关（内容、模型或数据集），包括攻击、评测与工具包。
2. **Public code is available** (official preferred; high-quality unofficial re-implementations are welcome with `official: false`).
   **必须有公开代码**（优先官方实现；高质量非官方复现需标注 `official: false`）。

## Add a paper / 添加论文

Edit the YAML file of the matching category in [`data/papers/`](data/papers) — **never edit `README.md` directly**.
在 `data/papers/` 下对应类别的 YAML 中添加条目，**不要直接改 README**。

| File | Category |
|---|---|
| `llm_text.yaml` | LLM / text / code watermarking |
| `image.yaml` | Post-hoc image watermarking (encoder–decoder), image attacks & benchmarks |
| `generative.yaml` | Diffusion / GAN / autoregressive generative-model watermarking |
| `audio.yaml` | Audio & speech |
| `video.yaml` | Video |
| `model_data.yaml` | DNN / LLM model watermarking & fingerprinting, dataset watermarking |
| `3d.yaml` | NeRF / 3D Gaussian Splatting / mesh / point cloud watermarking & steganography |
| `other.yaml` | Traditional (DWT/DCT/SVD) tools, other modalities |

```yaml
- title: 'Tree-Ring Watermarks: Fingerprints for Diffusion Images that are Invisible and Robust'  # exact title (quote if it contains ':')
  arxiv: '2305.20030'            # arXiv id (string!) — or use `paper: <url>` for non-arXiv papers
  venue: NeurIPS                 # conference / journal, or arXiv
  year: 2023
  code: https://github.com/YuxinWenRick/tree-ring-watermark
  official: true                 # default true; false for re-implementations
  framework: PyTorch
  type: Initial-noise (semantic) # reuse an existing type in the same file when possible
  tags: [Fourier, DDIM inversion, training-free]
  weights: https://huggingface.co/...   # optional: pretrained checkpoints
  note: Optional reproduction tip (GPU memory, dataset, known issues...)
```

Then run locally / 然后本地运行：

```bash
pip install -r requirements.txt
python scripts/build.py           # validates schema, regenerates README + website data
python scripts/verify.py          # optional: checks arXiv titles and repo links (network needed)
```

## Add a video / 推荐视频

Append an entry to [`data/videos.yaml`](data/videos.yaml) (YouTube or bilibili): `title`, `platform`, `id`
(YouTube video id or bilibili `BV…`), `channel`, `lang` (`en`/`zh`), `kind` (`talk`/`explainer`/`short`/`paper`/`podcast`),
`topic` (a paper category or `general`) and optional `note_zh` / `note_en` / `featured`.
在 `data/videos.yaml` 中追加条目即可，网站与 README 会自动展示。

## Conferences & roadmaps / 会议与入门路线

- **Deadlines**: most venues sync automatically every day from [ccf-deadlines](https://github.com/ccfddl/ccf-deadlines). To track another venue,
  add it to `watch` in [`data/conferences.yaml`](data/conferences.yaml); for venues ccf-deadlines doesn't cover (e.g. ChinaMM, CIHW, WIFS),
  fill the `confs` list under `local` once the official CFP is out. 会议截止日期每日自动同步；ccf-deadlines 未收录的会议请在 `local` 中手动补充。
- **Roadmaps**: [`data/roadmap.yaml`](data/roadmap.yaml) — each step references a curated paper (`arxiv` id) plus a one-line "why read it" in zh/en.
  入门路线的每一步需引用已收录论文，并写一句中英文推荐理由。

## Curate auto-tracked papers / 整理自动追踪的论文

The weekly bot writes candidates into [`data/tracked.yaml`](data/tracked.yaml). To curate one, add it to the right
`data/papers/*.yaml` with venue / type / tags — it will automatically disappear from the tracked list.
每周机器人把候选论文写入 `data/tracked.yaml`；把它整理进对应的 YAML（补全会议、类型、标签）后会自动从追踪列表移除。

## Reproduction notes / 复现经验

Sharing practical tips (environment, checkpoints, bugs and fixes) in the `note` field or in
[docs/REPRODUCTION.md](docs/REPRODUCTION.md) is highly appreciated. 非常欢迎在 `note` 字段或 REPRODUCTION.md 中分享复现经验。
