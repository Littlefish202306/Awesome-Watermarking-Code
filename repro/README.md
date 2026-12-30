# Unified Modality Watermarking Repro Suites / 按载体统一水印复现套件

为了方便科研人员在**同一载体（图像 / 音频 / 3D）**下公平横向对比不同水印基线（如 HiDDeN、StegaStamp、MBRS、TrustMark、WAM、AudioSeal、GuardSplat 等），本目录按载体拆分为三个独立、可直接上传到 **ModelScope（魔搭社区）** 与 **Hugging Face** 的标准化复现仓库：

| 载体套件 | 目录 | 典型基线 | 统一评测指标 | 支持镜像 |
| :--- | :--- | :--- | :--- | :--- |
| **图像水印** | `repro/image/` | HiDDeN, StegaStamp (PyTorch), MBRS, TrustMark, WAM | PSNR, SSIM, Bit-Acc, Exact Binomial p-value | ModelScope / HF + Gradio Space |
| **音频水印** | `repro/audio/` | AudioSeal, WavMark, SilentCipher | SNR (dB), Bit-Acc, Exact Binomial p-value | ModelScope / HF |
| **3D（3DGS / Mesh）** | `repro/3d/` | GuardSplat, GaussianMarker, WaterSplatting, Mesh-WM | PSNR, SSIM, Bit-Acc, Exact Binomial p-value | ModelScope / HF |

---

## 1. 访客快速在服务器复现（以图像套件为例）

```bash
# 方式 A：直接本机 / 服务器 Python 运行
cd repro/image
pip install -r requirements.txt

# 国内服务器推荐 --mirror modelscope（直连高速），海外可换 --mirror hf
python run_benchmark.py \
  --methods hidden,stegastamp,mbrs,trustmark \
  --mirror modelscope \
  --input ./samples \
  --out ./results
```

```bash
# 方式 B：Docker 一键部署（彻底避免 CUDA / TF 1.x / PyTorch 版本冲突）
cd repro/image
docker build -t wm-repro-image:latest .
docker run --gpus all -v $(pwd)/samples:/data/samples -v $(pwd)/results:/data/results \
  wm-repro-image:latest \
  python run_benchmark.py --methods hidden,stegastamp,mbrs --mirror modelscope --input /data/samples --out /data/results
```

运行完成后，会在 `--out` 目录自动生成：
- `benchmark_results.csv`（每张样本 × 每种攻击的原始数据）
- `benchmark_summary.md`（可直接粘贴进论文或 README 的 Markdown 对比表）

---

## 2. 将三大载体套件一键同步上传至 ModelScope & Hugging Face

维护者可以将整理好的各方法预训练权重放入 `repro/<modality>/checkpoints/<method>/`，然后使用内置的 `publish_hub.py` 一键双平台发布：

```bash
pip install modelscope huggingface_hub

# 配置 Token（在 ModelScope / Hugging Face 个人设置中申请 Write Token）
export MODELSCOPE_API_TOKEN="your_modelscope_token"
export HF_TOKEN="your_huggingface_token"

# 同时推送 图像 / 音频 / 3D 三个载体仓库到 ModelScope 和 Hugging Face
python repro/publish_hub.py \
  --platform both \
  --modality all \
  --namespace Littlefish202306
```

生成的双平台仓库命名规范（自动对应）：
- **ModelScope**：`Littlefish202306/wm-repro-image`、`Littlefish202306/wm-repro-audio`、`Littlefish202306/wm-repro-3d`
- **Hugging Face**：`Littlefish202306/wm-repro-image`、`Littlefish202306/wm-repro-audio`、`Littlefish202306/wm-repro-3d`
- **在线试玩（创空间 / HF Spaces）**：`repro/image/app.py` 已内置 Gradio 交互界面，可直接作为 ModelScope 创空间或 Hugging Face Space 入口文件部署。
