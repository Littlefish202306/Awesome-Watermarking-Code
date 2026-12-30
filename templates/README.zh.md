<div align="center">

<a href="{{SITE}}"><img src="docs/assets/banner.svg" width="100%" alt="Awesome Watermarking with Code"></a>

<h3>只收录「开源了代码」的水印论文 —— 面向复现，每周自动追踪最新工作。</h3>

[![Website](https://img.shields.io/badge/🌐_网站-检索_·_筛选_·_演示-6366f1?style=for-the-badge)]({{SITE}})
[![Watermark Lab](https://img.shields.io/badge/🧪_在线实验室-浏览器即玩-22d3ee?style=for-the-badge)]({{SITE}}#lab)
[![Deadlines](https://img.shields.io/badge/⏰_会议倒计时-实时更新-f59e0b?style=for-the-badge)]({{SITE}}#radar)
[![Videos](https://img.shields.io/badge/🎬_视频-{{N_VIDEOS}}-e879f9?style=for-the-badge)](#-视频讲座科普与短视频)

![papers](https://img.shields.io/badge/精选论文-{{N_PAPERS}}-22d3ee)
![repos](https://img.shields.io/badge/代码仓库-{{N_REPOS}}-818cf8)
![stars](https://img.shields.io/badge/累计Star-{{N_STARS}}-fbbf24)
![tracked](https://img.shields.io/badge/自动追踪-{{N_TRACKED}}-e879f9)
[![Track arXiv](https://github.com/{{REPO}}/actions/workflows/track.yml/badge.svg)](https://github.com/{{REPO}}/actions/workflows/track.yml)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[English](README.md) | **简体中文**

{{STATS}}

</div>

## ✨ 为什么做这个仓库？

<table>
<tr>
<td width="50%" valign="top">

### 🔎 几秒找到代码
**只收录有公开代码的论文**，标注会议、框架、是否官方实现、Star 数与复现备注，可在 **[网站]({{SITE}})** 上检索筛选。

</td>
<td width="50%" valign="top">

### 🧪 亲手感受水印原理
**[水印实验室]({{SITE}}#lab)** 在浏览器里运行 KGW 红绿表文本水印与盲扩频图像水印 —— 嵌入、攻击、检测一气呵成。

</td>
</tr>
<tr>
<td valign="top">

### 🤖 不错过任何新工作
GitHub Action 每周扫描 **arXiv + Hugging Face Papers**，自动把带代码的新水印论文加入[「最新论文」](#-最新带代码论文自动追踪)列表。

</td>
<td valign="top">

### 🎬 学习与推广
精选 B 站 / YouTube 上的**学术报告、科普讲解与短视频**，方便新同学入门，也方便向大众推广水印技术。

</td>
</tr>
</table>

## 🚀 复现快速入口

| 研究方向 | 推荐从这个统一代码库入手 |
|---|---|
| 大模型文本水印（KGW、Unigram、SWEET、UPV、SIR、EXP、SynthID 等） | [THU-BPM/MarkLLM](https://github.com/THU-BPM/MarkLLM) |
| 扩散模型图像/视频水印（Tree-Ring、Gaussian Shading、ROBIN、PRC 等） | [THU-BPM/MarkDiffusion](https://github.com/THU-BPM/MarkDiffusion) |
| 图像水印鲁棒性评测 | [WAVES](https://github.com/umd-huang-lab/WAVES)、[W-Bench (VINE)](https://github.com/Shilin-LU/VINE) |
| 视频 / 图像水印（含训练代码） | [facebookresearch/videoseal](https://github.com/facebookresearch/videoseal) |
| 音频水印 | [AudioSeal](https://github.com/facebookresearch/audioseal)、[AudioMarkBench](https://github.com/mileskuo42/AudioMarkBench) |
| 3D 高斯 / NeRF 水印 | [GuardSplat](https://github.com/NarcissusEx/GuardSplat)、[3D-GSW](https://github.com/kuai-lab/cvpr25_3D-GSW)、[CopyRNeRF](https://github.com/luo-ziyuan/CopyRNeRF-code) |
| 模型水印去除攻击 | [Watermark-Robustness-Toolbox](https://github.com/dnn-security/Watermark-Robustness-Toolbox) |

环境配置与常见坑见 [docs/REPRODUCTION.md](docs/REPRODUCTION.md)。

## ⏰ 近期截稿会议

> 水印论文常投的会议（依据本站收录论文的会议整理，并补充国内重要会议）。
> 每周自动同步自 [ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) · 最近同步 {{CONF_SYNCED}} · 剩余天数按构建时计算。
> **实时倒计时、CCF 筛选与日历导出见 [网站]({{SITE}}#radar)。** 投稿前请以官方征稿页为准。

{{DEADLINES}}

## 🧭 入门路线图

> 刚进入某个方向？按顺序读下面的论文 —— 每一步都附论文与代码链接和一句「为什么读」。交互版见 [网站]({{SITE}}#roadmap)。

{{ROADMAP}}

## 📈 领域一览

<p align="center"><img src="docs/assets/trend.svg" width="92%" alt="papers per year"></p>

```mermaid
mindmap
  root((水印))
    大模型文本
      解码时 KGW / Unigram
      无失真 EXP / SynthID
      多比特
      语义 / 句子级
      放射性与蒸馏
    图像
      编解码器 HiDDeN / StegaStamp
      局部水印 WAM
      主动取证
    生成模型
      初始噪声 Tree-Ring / Gaussian Shading / PRC
      微调 Stable Signature / AquaLoRA
      自回归 token
    音频与视频
      AudioSeal / WavMark
      Video Seal / VideoShield
    3D
      NeRF CopyRNeRF / StegaNeRF
      3D 高斯 GuardSplat / 3D-GSW
      网格与点云
    模型与数据集
      白盒权重
      后门 / 触发集
      指纹
      数据集版权
```

## 🆕 最新带代码论文（自动追踪）

> 由脚本从 arXiv / Hugging Face Papers 自动发现，**尚未人工审核**（类别由关键词推断）。
> 下表为最新部分，全部 {{N_TRACKED}} 篇见 [TRACKED.md](TRACKED.md)。欢迎通过 PR 帮忙整理归类！

<details open><summary><b>最新</b></summary>

{{LATEST}}

</details>

## 🎬 视频：讲座、科普与短视频

> 适合新同学入门，也适合向大众推广水印技术。做过相关视频？欢迎加入 [`data/videos.yaml`](data/videos.yaml)！

{{VIDEOS}}

## 📚 目录

{{TOC}}

---

{{TABLES}}

## 🤝 参与贡献

有新论文、视频、失效链接或更好的复现代码？欢迎提交 [Issue](https://github.com/{{REPO}}/issues/new/choose)，
或直接修改 `data/` 下的 YAML 并提交 PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。**请勿直接修改 README**，它由 `scripts/build.py` 自动生成。

## 📌 引用

如果本仓库对你的研究有帮助，欢迎点个 ⭐ 并引用：

```bibtex
@misc{awesome_watermarking_code,
  title        = {Awesome Watermarking with Code: A Reproducibility-Oriented Collection of Watermarking Papers},
  howpublished = {\url{https://github.com/{{REPO}}}},
  year         = {2026}
}
```

## 📄 许可证

列表本身采用 [CC0 1.0](LICENSE)；各链接仓库遵循其自身许可证。
