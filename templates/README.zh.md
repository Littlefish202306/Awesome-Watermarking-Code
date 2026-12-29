<div align="center">

# 💧 Awesome Watermarking with Code（有代码的水印论文合集）

**只收录「开源了代码」的水印论文，面向复现，并自动追踪最新工作。**

[![Website](https://img.shields.io/badge/🌐_网站-检索与筛选-blue)]({{SITE}})
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![Track arXiv](https://github.com/{{REPO}}/actions/workflows/track.yml/badge.svg)](https://github.com/{{REPO}}/actions/workflows/track.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](LICENSE)

[English](README.md) | **简体中文**

{{STATS}}

</div>

## 为什么做这个仓库？

很多水印论文难以复现：代码分散、非官方实现质量参差、仓库迁移或根本没有开源。本仓库：

- **只收录有公开代码的论文**，并标注框架、是否官方实现、是否被统一工具包支持；
- 🔎 **[检索网站]({{SITE}})**：全文搜索，按模态 / 方法类型 / 年份 / 会议筛选，按 GitHub Star 排序；
- 🗂️ **结构化数据**：所有条目维护在 [`data/papers/*.yaml`](data/papers)，README 与网站均由脚本自动生成；
- 🤖 **自动追踪**：[`track.yml`](.github/workflows/track.yml) 每周扫描 arXiv 与 Hugging Face Papers，自动将带代码的新论文加入「最新论文」列表并创建待整理 Issue；
- 🩺 **链接体检**：[`verify.yml`](.github/workflows/verify.yml) 每月检查所有仓库与 arXiv 编号是否有效并刷新 Star 数。

### 🚀 复现快速入口

| 研究方向 | 推荐从这个统一代码库入手 |
|---|---|
| 大模型文本水印（KGW、Unigram、SWEET、UPV、SIR、EXP、SynthID 等） | [THU-BPM/MarkLLM](https://github.com/THU-BPM/MarkLLM) |
| 扩散模型图像/视频水印（Tree-Ring、Gaussian Shading、ROBIN、PRC 等） | [THU-BPM/MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) |
| 图像水印鲁棒性评测 | [WAVES](https://github.com/umd-huang-lab/WAVES)、[W-Bench (VINE)](https://github.com/Shilin-LU/VINE) |
| 音频水印 | [AudioSeal](https://github.com/facebookresearch/audioseal)、[AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) |
| 模型水印去除攻击 | [Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) |

环境配置与常见坑见 [docs/REPRODUCTION.md](docs/REPRODUCTION.md)。

## 🆕 最新带代码论文（自动追踪）

> 由脚本从 arXiv / Hugging Face Papers 自动发现，**尚未人工审核**（类别由关键词推断）。
> 下表为最新部分，全部 {{N_TRACKED}} 篇见 [TRACKED.md](TRACKED.md)。欢迎通过 PR 帮忙整理归类！

{{LATEST}}

## 📚 目录

{{TOC}}

---

{{TABLES}}

## 🤝 参与贡献

有新论文、失效链接或更好的复现代码？欢迎提交 [Issue](https://github.com/{{REPO}}/issues/new/choose)，
或直接修改 `data/papers/` 下的 YAML 并提交 PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。
**请勿直接修改 README**，它由 `scripts/build.py` 自动生成。

## 📄 许可证

列表本身采用 [CC0 1.0](LICENSE)；各链接仓库遵循其自身许可证。
