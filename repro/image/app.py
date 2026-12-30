"""Gradio Demo for ModelScope Studio (魔搭创空间) & Hugging Face Spaces."""
from __future__ import annotations

import gradio as gr
import numpy as np
from PIL import Image

from attacks import DEFAULT_ATTACKS, bit_accuracy, compute_psnr, compute_ssim, exact_binomial_pvalue
from run_benchmark import SpreadSpectrumBaseline


def run_demo(image: Image.Image, message_bits: str, attack_name: str, alpha: float):
    if image is None:
        return None, None, "Please upload an image."
    wm = SpreadSpectrumBaseline(alpha=alpha)
    clean_bits = [1 if c == "1" else 0 for c in message_bits.strip() if c in "01"]
    if len(clean_bits) < wm.num_bits:
        clean_bits = (clean_bits + [0, 1] * wm.num_bits)[: wm.num_bits]
    bits = np.array(clean_bits[: wm.num_bits], dtype=int)

    wm_img = wm.embed(image.convert("RGB"), bits)
    att_img = DEFAULT_ATTACKS[attack_name](wm_img)
    pred = wm.extract(att_img)
    acc = bit_accuracy(bits, pred)
    matched = int(np.sum(bits == pred))
    pval = exact_binomial_pvalue(wm.num_bits, matched)
    psnr = compute_psnr(image, wm_img)
    ssim = compute_ssim(image, wm_img)
    report = (
        f"**PSNR**: {psnr:.2f} dB  |  **SSIM**: {ssim:.4f}\n\n"
        f"**Attack**: `{attack_name}`  |  **Bit Accuracy**: {acc * 100:.1f}% ({matched}/{wm.num_bits})  |  "
        f"**Exact p-value**: `{pval:.2e}`"
    )
    return wm_img, att_img, report


demo = gr.Interface(
    fn=run_demo,
    inputs=[
        gr.Image(type="pil", label="Input Image / 输入图像"),
        gr.Textbox(value="10110010101101001100101011100101", label="32-bit Payload / 水印比特"),
        gr.Dropdown(choices=list(DEFAULT_ATTACKS.keys()), value="JPEG-70", label="Attack / 模拟攻击"),
        gr.Slider(1.0, 12.0, value=4.0, step=0.5, label="Strength α / 嵌入强度"),
    ],
    outputs=[
        gr.Image(type="pil", label="Watermarked / 含水印图像"),
        gr.Image(type="pil", label="After Attack / 攻击后图像"),
        gr.Markdown(label="Metrics / 评测指标"),
    ],
    title="WMCode · Unified Image Watermarking Demo",
    description="Ready for ModelScope Studio & Hugging Face Spaces. Plug in HiDDeN / StegaStamp / MBRS / TrustMark checkpoints via `run_benchmark.py`.",
)

if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0", server_port=7860)
