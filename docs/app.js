/* WMCode — Awesome Watermarking with Code: site logic (no build step). */
const S = { tab: 'curated', lang: localStorage.getItem('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'),
            q: '', cat: '', type: '', year: '', sort: 'year', official: false, tag: '', entity: null, limit: 30, v: 'all' };
let DATA = { papers: [], categories: {} }, TRACKED = { papers: [] }, VIDEOS = { videos: [] };

const T = {
  en: {
    navStart: 'Start', navLandscape: 'Landscape', navLab: 'Live Lab', navPapers: 'Papers', navVideos: 'Videos',
    heroPill: 'Auto-tracked weekly from arXiv & Hugging Face', heroT1: 'Every watermarking paper', heroT2: 'that ships code.',
    heroLead: 'LLM text · Image · Diffusion · Audio · Video · 3D / NeRF / 3DGS · Model & Dataset — curated for reproducibility, with live demos and videos.',
    ctaBrowse: 'Browse papers', ctaLab: 'Try the Watermark Lab', ctaVideos: 'Watch videos',
    heroHint: 'Move your cursor — the hidden watermark appears. Click to send a ripple.',
    cPapers: 'Curated papers', cRepos: 'Code repositories', cStars: 'GitHub stars indexed', cTracked: 'New papers tracked', cVideos: 'Videos',
    startE: 'Start here', startT: 'Reproduce faster with unified codebases', startD: "Don't re-implement baselines. These toolkits already cover most published methods.",
    reproT: 'Unified Modality Repro Suites (ModelScope / Hugging Face)',
    reproD: 'Fair side-by-side comparison within the same carrier (Image, Audio, 3D) — one Docker/Python interface with ModelScope (China) & Hugging Face weight mirrors.',
    reproBtn: 'Copy server command', reproCode: 'Browse suite', reproCopied: 'Repro command copied', sitePv: 'Views', siteUv: 'Visitors', demoLbl: 'Demo', weightsCn: 'ModelScope', reproLbl: 'Repro',
    landE: 'Landscape', landT: 'Eight modalities, one map', landD: 'Hover to reveal the hidden watermark; click a modality to explore its papers.',
    trendT: 'Papers with code per year', trendS: 'curated + auto-tracked', topT: 'Most-starred repositories',
    labE: 'Watermark Lab', labT: 'Feel how a watermark works', labD: 'Classic demos & a binomial significance calculator, running entirely in your browser. Nothing is uploaded.',
    labText: 'LLM text · green/red list', labImage: 'Image · spread spectrum', labStats: 'p-value / FPR calculator',
    stParams: 'Multi-bit watermark parameters', stLen: 'Message length L', stMatched: 'Matched k', stFpr: 'Target FPR', stTrials: 'Null trials N',
    stHow: 'Under H0 (random unmarked content, bit match prob = 0.5), the exact one-sided p-value follows the binomial tail. Use this to compute exact detection thresholds τ for papers and experiments.',
    stResult: 'Exact binomial significance', stPval: 'One-sided p-value', stThr: 'Threshold τ (bits)', stMinAcc: 'Min bit acc (τ/L)', stCurAcc: 'Observed acc (k/L)', stCopyTex: 'Copy LaTeX formula',
    citeAdd: 'Compare', citeAdded: 'Selected', trayCount: n => `${n} selected`, trayBib: 'Copy all BibTeX', trayCmp: 'Compare table', trayClear: 'Clear', trayMd: 'Copy Markdown table', mdCopied: 'Markdown table copied', activeLbl: 'active',
    txtInput: 'Text — edit me', txtEmbed: 'Embed watermark', txtAttack: 'Paraphrase attack (30%)', txtReset: 'Reset', txtDetect: 'Detector view',
    txtHow: 'The previous word + a secret key seed a hash that splits the vocabulary into a green list (fraction γ) and a red list. Watermarking prefers green words (a synonym swap with strength δ stands in for the logit bias of KGW). The detector recomputes the lists and runs a one-proportion z-test — no model needed.',
    imgOrig: 'Original', imgWm: 'Watermarked', imgDiff: 'Difference × 25', imgAtt: 'After attack', imgUpload: 'Use my image', imgAttacks: 'Attacks',
    imgAcc: 'Bit accuracy', imgDecoded: 'Decoded',
    imgHow: 'Each of the 32 message bits modulates a secret ±1 pseudo-random pattern (spread spectrum) added to the luminance with strength α. Decoding correlates the image with each pattern — no original needed (blind). Deep watermarks (HiDDeN, StegaStamp, WAM, Video Seal) learn this end-to-end with differentiable attack layers.',
    papersE: 'Papers', papersT: 'Papers with code', papersD: 'Curated entries are verified (arXiv ID + repository). "Latest" is discovered automatically every week.',
    tabCurated: 'Curated', tabTracked: 'Latest · auto-tracked', sortYear: 'Newest first', sortStars: 'Most stars', sortTitle: 'Title A–Z',
    officialOnly: 'Official code only', allCat: 'All', allType: 'All method types', allYear: 'All years',
    search: 'Search title, author, tag, repo…', results: n => `${n} papers`, more: 'Show more',
    unofficial: 'unofficial', archived: 'archived', code: 'Code', paper: 'Paper', bib: 'BibTeX', weights: 'Weights', copied: 'BibTeX copied',
    pending: 'auto-discovered, category guessed', fresh: 'new', classic: 'Classic',
    videosE: 'Videos', videosT: 'Talks, explainers & shorts', videosD: 'Learn the field in minutes — and share them to spread the word about watermarking.',
    vAll: 'All', vZh: '中文', vEn: 'English', vShort: 'Shorts', vTalk: 'Talks & papers',
    kind: { talk: 'Talk', explainer: 'Explainer', short: 'Short', paper: 'Paper reading', podcast: 'Podcast' },
    vSubmit: 'Made a video about watermarking? Add it to <code>data/videos.yaml</code> and open a PR — we\'d love to feature it.',
    footer: 'Data lives in <code>data/*.yaml</code>; README and this site are generated from it. CC0.',
    updated: 'Updated', papersN: 'papers', fresh2: 'new this year',
    desc: { llm_text: 'Decoding-time, distortion-free, multi-bit, semantic', image: 'Encoder–decoder, localized, forensics', generative: 'Initial-noise, fine-tuning, autoregressive',
            audio: 'Speech & music, localized detection', video: 'Frame & temporal, video diffusion', '3d': 'NeRF, Gaussian Splatting, mesh & point cloud',
            model_data: 'Weights, backdoors, fingerprints, datasets', other: 'Frequency-domain tools & misc.' },
  },
  zh: {
    navStart: '快速开始', navLandscape: '全景', navLab: '在线实验', navPapers: '论文', navVideos: '视频',
    heroPill: '每周自动追踪 arXiv 与 Hugging Face 最新论文', heroT1: '每一篇开源代码的', heroT2: '水印论文。',
    heroLead: '大模型文本 · 图像 · 扩散模型 · 音频 · 视频 · 3D / NeRF / 3D 高斯 · 模型与数据集 —— 面向复现精选，附在线演示与讲解视频。',
    ctaBrowse: '浏览论文', ctaLab: '体验水印实验室', ctaVideos: '观看视频',
    heroHint: '移动鼠标 —— 隐藏的水印会显现出来；点击可激起涟漪。',
    cPapers: '精选论文', cRepos: '代码仓库', cStars: '累计 GitHub Star', cTracked: '最新追踪论文', cVideos: '讲解视频',
    startE: '快速开始', startT: '用统一代码库，更快复现', startD: '不要重复造轮子 —— 这些工具包已覆盖大多数已发表方法。',
    reproT: '按载体统一复现套件（支持 ModelScope 魔搭 / Hugging Face）',
    reproD: '同载体横向对比（图像 / 音频 / 3D）：统一 Docker 环境、标准攻击集与评测指标，支持魔搭国内高速下载与 Hugging Face 双平台同步。',
    reproBtn: '复制服务器复现命令', reproCode: '查看套件源码', reproCopied: '已复制复现命令', sitePv: '总访问', siteUv: '访客', demoLbl: '在线试玩', weightsCn: '魔搭权重', reproLbl: '一键复现',
    landE: '研究全景', landT: '八大模态，一图尽览', landD: '鼠标悬停可显出隐藏水印；点击模态查看对应论文。',
    trendT: '每年带代码的论文数', trendS: '精选 + 自动追踪', topT: 'Star 最多的代码仓库',
    labE: '水印实验室', labT: '亲手感受水印如何工作', labD: '经典水印交互演示 + 统计显著性计算器，完全在浏览器本地运行，不上传任何数据。',
    labText: '大模型文本 · 红绿表', labImage: '图像 · 扩频水印', labStats: 'p-value / FPR 计算器',
    stParams: '多比特水印参数设置', stLen: '消息比特数 L', stMatched: '匹配比特数 k', stFpr: '目标 FPR', stTrials: '零假设测试次数 N',
    stHow: '在零假设 H0（无水印随机内容，单比特匹配概率 0.5）下，单侧 p-value 服从精确二项分布尾概率。可用于直接计算论文实验所需的检测阈值 τ 与最低比特准确率。',
    stResult: '精确二项显著性结果', stPval: '单侧 p-value', stThr: '判定阈值 τ (bits)', stMinAcc: '最低比特准确率 (τ/L)', stCurAcc: '当前准确率 (k/L)', stCopyTex: '复制 LaTeX 公式',
    citeAdd: '对比/引用', citeAdded: '已选', trayCount: n => `已选 ${n} 篇`, trayBib: '批量复制 BibTeX', trayCmp: '横向对比表', trayClear: '清空', trayMd: '复制 Markdown 表格', mdCopied: '已复制 Markdown 表格', activeLbl: '活跃',
    txtInput: '文本 —— 可编辑', txtEmbed: '嵌入水印', txtAttack: '改写攻击（30%）', txtReset: '重置', txtDetect: '检测器视角',
    txtHow: '用「前一个词 + 密钥」做哈希，把词表划分为绿表（比例 γ）和红表。嵌入时偏向选择绿色词（本演示用强度 δ 的同义词替换模拟 KGW 的 logit 偏置）。检测时重算红绿表并做单比例 z 检验 —— 无需访问模型。',
    imgOrig: '原图', imgWm: '含水印', imgDiff: '差异 × 25', imgAtt: '攻击后', imgUpload: '使用我的图片', imgAttacks: '攻击',
    imgAcc: '比特准确率', imgDecoded: '解码结果',
    imgHow: '32 个消息比特各自调制一个秘密的 ±1 伪随机图案（扩频），以强度 α 叠加到亮度上。解码时把图像与每个图案做相关即可，无需原图（盲检测）。深度水印（HiDDeN、StegaStamp、WAM、Video Seal）用可微攻击层端到端地学习这种嵌入。',
    papersE: '论文', papersT: '带代码的论文', papersD: '精选条目均已核验（arXiv 编号 + 代码仓库）；「最新」为每周自动发现。',
    tabCurated: '精选论文', tabTracked: '最新 · 自动追踪', sortYear: '最新优先', sortStars: 'Star 最多', sortTitle: '标题 A–Z',
    officialOnly: '仅官方代码', allCat: '全部', allType: '全部方法类型', allYear: '全部年份',
    search: '搜索标题、作者、标签、仓库…', results: n => `共 ${n} 篇`, more: '加载更多',
    unofficial: '非官方', archived: '已归档', code: '代码', paper: '论文', bib: 'BibTeX', weights: '权重', copied: '已复制 BibTeX',
    pending: '自动发现，类别为推断', fresh: '新', classic: '经典补录',
    videosE: '视频', videosT: '讲座、科普与短视频', videosD: '几分钟入门水印领域 —— 也欢迎转发，让更多人了解水印技术。',
    vAll: '全部', vZh: '中文', vEn: 'English', vShort: '短视频', vTalk: '讲座与论文解读',
    kind: { talk: '学术报告', explainer: '科普讲解', short: '短视频', paper: '论文解读', podcast: '播客' },
    vSubmit: '做过水印相关的视频？把它加到 <code>data/videos.yaml</code> 并提交 PR，我们很乐意推荐！',
    footer: '数据位于 <code>data/*.yaml</code>，README 与本网站均由其自动生成。CC0 协议。',
    updated: '更新于', papersN: '篇', fresh2: '今年新增',
    desc: { llm_text: '解码时、无失真、多比特、语义水印', image: '编解码器、局部水印、主动取证', generative: '初始噪声、模型微调、自回归',
            audio: '语音与音乐、可定位检测', video: '帧级与时序、视频扩散模型', '3d': 'NeRF、3D 高斯、网格与点云',
            model_data: '权重、后门、指纹、数据集版权', other: '频域工具与其他' },
  },
};
const TOOLKITS = [
  { repo: 'THU-BPM/MarkLLM', mod: 'llm_text', en: 'Unified implementations of 15+ LLM text watermarks (KGW, Unigram, SWEET, UPV, SIR, EXP, SynthID…) with visualization & evaluation.', zh: '统一实现 15+ 种大模型文本水印（KGW、Unigram、SWEET、UPV、SIR、EXP、SynthID…），含可视化与评测。' },
  { repo: 'THU-BPM/MarkDiffusion', mod: 'generative', en: 'Diffusion image & video watermarks (Tree-Ring, Gaussian Shading, ROBIN, PRC…) in one pipeline.', zh: '扩散模型图像/视频水印工具包（Tree-Ring、Gaussian Shading、ROBIN、PRC…）。' },
  { repo: 'facebookresearch/videoseal', mod: 'video', en: 'Video Seal & image baselines with training code and a unified API.', zh: 'Video Seal 及多种图像水印基线，含训练代码与统一接口。' },
  { repo: 'facebookresearch/audioseal', mod: 'audio', en: 'Localized audio watermarking, pip-installable, with a pretrained detector.', zh: '可定位的音频水印，pip 一键安装，附预训练检测器。' },
  { repo: 'umd-huang-lab/WAVES', mod: 'image', en: 'Benchmark for image-watermark robustness: distortions, regeneration & adversarial attacks.', zh: '图像水印鲁棒性评测：失真、再生成与对抗攻击。' },
  { repo: 'Shilin-LU/VINE', mod: 'image', en: 'W-Bench: robustness against image editing (inpainting, I2V, global edits) + the VINE watermark.', zh: 'W-Bench：针对图像编辑（修补、图生视频等）的鲁棒性评测 + VINE 水印。' },
  { repo: 'dnn-security/Watermark-Robustness-Toolbox', mod: 'model_data', en: 'DNN model watermarks and many removal attacks under one framework.', zh: '模型水印与多种去除攻击的统一框架。' },
  { repo: 'NarcissusEx/GuardSplat', mod: '3d', en: 'Efficient, robust 3D Gaussian Splatting watermarking (CVPR 2025) — a strong 3DGS baseline.', zh: '高效鲁棒的 3D 高斯水印（CVPR 2025），3DGS 方向的强基线。' },
];
const REPRO_SUITES = [
  { id: 'image', mod: 'image', title_zh: '图像水印统一对比套件', title_en: 'Unified Image Watermark Suite',
    methods: ['HiDDeN', 'StegaStamp (PyTorch)', 'MBRS', 'TrustMark', 'WAM'],
    desc_zh: '解决 TF 1.x / 老版 PyTorch 环境冲突，统一 JPEG、裁剪、噪声、模糊攻击与 PSNR / SSIM / Bit-Acc / p-value 评测，自带 Gradio 创空间 Demo。',
    desc_en: 'Unified CUDA 12 / PyTorch environment with standardized JPEG, crop, noise, blur attacks, PSNR/SSIM/Bit-Acc/p-value metrics, and a Gradio Space app.',
    cmd: 'git clone https://github.com/Littlefish202306/Awesome-Watermarking-Code.git\ncd Awesome-Watermarking-Code/repro/image\n# 国内推荐 ModelScope 镜像；海外可换 --mirror hf\npython run_benchmark.py --methods hidden,stegastamp,mbrs,trustmark --mirror modelscope --input ./samples --out ./results' },
  { id: 'audio', mod: 'audio', title_zh: '音频水印统一对比套件', title_en: 'Unified Audio Watermark Suite',
    methods: ['AudioSeal', 'WavMark', 'SilentCipher'],
    desc_zh: '统一 16kHz/24kHz 音频载入、加噪、重采样、低通滤波、变速与有损压缩攻击，输出 SNR、比特准确率与显著性 p-value 对比表。',
    desc_en: 'Unified 16kHz/24kHz audio loader with noise, resampling, lowpass, speed perturbation, and compression attacks + SNR / Bit-Acc / p-value table.',
    cmd: 'git clone https://github.com/Littlefish202306/Awesome-Watermarking-Code.git\ncd Awesome-Watermarking-Code/repro/audio\npython run_benchmark.py --methods audioseal,wavmark --mirror modelscope --input ./samples --out ./results' },
  { id: '3d', mod: '3d', title_zh: '3D（3DGS / Mesh）统一对比套件', title_en: 'Unified 3D (3DGS / Mesh) Suite',
    methods: ['GuardSplat', 'GaussianMarker', 'WaterSplatting', 'Mesh-WM'],
    desc_zh: '针对 3D Gaussian Splatting 与网格载体，统一高斯剪枝、点云加噪、量化、视角渲染攻击，一键导出 PSNR / SSIM / Bit-Acc 对比表。',
    desc_en: 'Unified 3DGS & Mesh benchmark covering Gaussian pruning, vertex/attribute noise, quantization, and multi-view rendering metrics.',
    cmd: 'git clone https://github.com/Littlefish202306/Awesome-Watermarking-Code.git\ncd Awesome-Watermarking-Code/repro/3d\npython run_benchmark.py --methods guardsplat,gaussianmarker --mirror modelscope --input ./samples --out ./results' },
];
const PALETTE = { llm_text: '#22d3ee', image: '#818cf8', generative: '#e879f9', audio: '#34d399', video: '#fbbf24', '3d': '#fb7185', model_data: '#60a5fa', other: '#94a3b8' };

const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (name, cls = 'i') => `<svg class="${cls}"><use href="#i-${name}"/></svg>`;
const catLabel = k => DATA.categories[k] ? DATA.categories[k][S.lang].replace(/\s*[（(].*$/, '') : k;
const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);
const starsOf = slug => (DATA.papers.find(p => p.repo === slug) || {}).stars;
const avatar = repo => `https://github.com/${repo.split('/')[0]}.png?size=80`;
const starHtml = n => n == null ? '' : `<span class="stars">${ic('star')}${fmt(n)}</span>`;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.add('hidden'), 1800); }

// ---------- static sections ----------
function renderI18n() {
  document.querySelectorAll('[data-i18n]').forEach(e => { const v = t(e.dataset.i18n); if (typeof v === 'string') e.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $('#q').placeholder = t('search');
  $('#lang').textContent = S.lang === 'en' ? '中文' : 'EN';
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'zh-CN';
}
function animateCount(el, to) {
  const t0 = performance.now(), dur = 1600;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e).toLocaleString(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function renderCounters(first) {
  const repos = new Set(DATA.papers.map(p => p.repo).filter(Boolean));
  const stars = [...repos].reduce((s, r) => s + (starsOf(r) || 0), 0);
  const items = [[DATA.papers.length, 'cPapers'], [repos.size, 'cRepos'], [stars, 'cStars'], [TRACKED.papers.length, 'cTracked'], [VIDEOS.videos.length, 'cVideos']];
  $('#counters').innerHTML = items.map(([n, k]) => `<div class="counter"><b data-n="${n}">${first ? 0 : n.toLocaleString()}</b><span>${t(k)}</span></div>`).join('');
  if (first) document.querySelectorAll('.counter b').forEach(b => animateCount(b, +b.dataset.n));
}
function renderToolkits() {
  $('#toolkits').innerHTML = TOOLKITS.map((k, i) => `<a class="tk spot reveal" style="--d:${i * 40}ms" href="https://github.com/${k.repo}" target="_blank" rel="noopener">
    <div class="tk-top"><img src="${avatar(k.repo)}" alt="" loading="lazy"><div><div class="tk-name">${esc(k.repo.split('/')[1])}</div><div class="tk-owner">${esc(k.repo.split('/')[0])}</div></div></div>
    <p>${esc(k[S.lang])}</p>
    <div class="tk-foot"><span class="mod">${ic(k.mod)}${esc(catLabel(k.mod))}</span>${starHtml(starsOf(k.repo) || 0)}</div></a>`).join('');
  const rs = $('#repro-suites');
  if (rs) {
    const lang = S.lang === 'zh' ? 'zh' : 'en';
    const baseRepo = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}` : 'https://github.com/Littlefish202306/Awesome-Watermarking-Code';
    rs.innerHTML = REPRO_SUITES.map((s, i) => `<article class="repro-card spot reveal" style="--cc:${PALETTE[s.mod]};--d:${i * 45}ms">
      <div class="repro-top"><span class="cat-l">${ic(s.mod)}${esc(catLabel(s.mod))}</span><span class="badge repro live">ModelScope · HF</span></div>
      <h4>${esc(s['title_' + lang])}</h4>
      <p class="lab-sum">${esc(s['desc_' + lang])}</p>
      <div class="badges">${s.methods.map(m => `<span class="badge">${esc(m)}</span>`).join('')}</div>
      <div class="actions sc-actions">
        <button class="code" data-repro-idx="${i}">${ic('quote')}<span>${t('reproBtn')}</span></button>
        <a href="${esc(baseRepo)}/tree/main/repro/${esc(s.id)}" target="_blank" rel="noopener">${ic('github')}<span>${t('reproCode')}</span></a>
      </div>
    </article>`).join('');
    rs.querySelectorAll('[data-repro-idx]').forEach(b => b.onclick = () => {
      const s = REPRO_SUITES[+b.dataset.reproIdx];
      navigator.clipboard?.writeText(s.cmd).then(() => toast('✓ ' + t('reproCopied')), () => {});
      openModal(`<pre>${esc(s.cmd)}</pre>`);
    });
  }
}
function renderCats() {
  const all = DATA.papers.concat(TRACKED.papers), keys = Object.keys(DATA.categories);
  const max = Math.max(...keys.map(k => all.filter(p => p.category === k).length));
  const yr = new Date().getFullYear();
  $('#cats').innerHTML = keys.map((k, i) => {
    const cur = DATA.papers.filter(p => p.category === k).length, tr = TRACKED.papers.filter(p => p.category === k).length;
    const fresh = all.filter(p => p.category === k && +(p.date || p.year || '').toString().slice(0, 4) === yr).length;
    return `<div class="cat spot reveal" style="--cc:${PALETTE[k]};--d:${i * 40}ms" data-cat="${k}">
      <div class="tile">${ic(k)}</div>
      <div class="nm">${esc(catLabel(k))}</div><div class="ds">${esc(t('desc')[k] || '')}</div>
      <div class="ct"><div><b>${cur + tr}</b> <span>${t('papersN')}</span></div><span><em>+${fresh}</em> ${t('fresh2')}</span></div>
      <div class="bar"><i style="width:${((cur + tr) / max * 100).toFixed(0)}%"></i></div></div>`;
  }).join('');
  document.querySelectorAll('.cat').forEach(e => e.onclick = () => { S.tab = 'curated'; S.cat = e.dataset.cat; S.type = ''; S.limit = 30; syncTabs(); update(); $('#papers').scrollIntoView(); });
}
function renderTrend() {
  const all = DATA.papers.map(p => ({ y: +p.year, c: p.category })).concat(TRACKED.papers.map(p => ({ y: +p.date.slice(0, 4), c: p.category })));
  const years = []; for (let y = 2017; y <= Math.max(...all.map(a => a.y)); y++) years.push(y);
  const cats = Object.keys(DATA.categories);
  const tab = years.map(y => cats.map(c => all.filter(a => a.y === y && a.c === c).length));
  const maxv = Math.max(...tab.map(r => r.reduce((a, b) => a + b, 0)), 1);
  const Wd = 600, Hd = 230, pad = 28, step = (Wd - pad - 8) / years.length, bw = step * 0.62;
  let svg = `<svg viewBox="0 0 ${Wd} ${Hd + 24}" class="chart"><defs>${cats.map(c => `<linearGradient id="g-${c}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${PALETTE[c]}"/><stop offset="1" stop-color="${PALETTE[c]}" stop-opacity=".55"/></linearGradient>`).join('')}</defs>`;
  for (let g = 0; g <= 4; g++) { const yy = Hd - (Hd - 20) * g / 4; svg += `<line x1="${pad}" x2="${Wd - 4}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.06)" stroke-dasharray="${g ? '3 4' : ''}"/><text x="${pad - 8}" y="${yy + 4}" fill="#545e75" font-size="10" text-anchor="end">${Math.round(maxv * g / 4)}</text>`; }
  years.forEach((y, i) => {
    const x = pad + step * i + (step - bw) / 2; let acc = 0, tot = 0;
    tab[i].forEach((v, j) => { if (!v) return; const h = (Hd - 20) * v / maxv; tot += v; svg += `<rect class="b" x="${x}" y="${Hd - acc - h}" width="${bw}" height="${h + .5}" fill="url(#g-${cats[j]})"><title>${y} · ${catLabel(cats[j])}: ${v}</title></rect>`; acc += h; });
    if (tot) svg += `<text x="${x + bw / 2}" y="${Hd - acc - 6}" fill="#c3cbdc" font-size="10" text-anchor="middle">${tot}</text>`;
    svg += `<text x="${x + bw / 2}" y="${Hd + 16}" fill="#8590a8" font-size="10.5" text-anchor="middle">${String(y).slice(2)}'</text>`;
  });
  svg += '</svg>';
  $('#trend').innerHTML = svg + `<div class="legend">${cats.map(c => `<span><i style="background:${PALETTE[c]}"></i>${esc(catLabel(c))}</span>`).join('')}</div>`;
}
function renderTop() {
  const seen = new Set(), rows = DATA.papers.filter(p => p.repo && p.stars && !seen.has(p.repo) && seen.add(p.repo)).sort((a, b) => b.stars - a.stars).slice(0, 9);
  const max = rows[0]?.stars || 1;
  $('#toprepos').innerHTML = rows.map(p => `<div class="toprow"><img src="${avatar(p.repo)}" alt="" loading="lazy">
    <div class="nm"><a href="${esc(p.code)}" target="_blank" rel="noopener" title="${esc(p.title)}">${esc(p.repo)}</a>
    <div class="tb" style="width:${Math.max(6, Math.log(p.stars) / Math.log(max) * 100)}%;background:linear-gradient(90deg, ${PALETTE[p.category]}, transparent)"></div></div>${starHtml(p.stars)}</div>`).join('');
}

// ---------- papers ----------
function current() { return S.tab === 'curated' ? DATA.papers : TRACKED.papers.map(p => ({ ...p, year: +p.date.slice(0, 4), type: '', fresh: true })); }
function fillSelect(el, label, values, val) { el.innerHTML = `<option value="">${label}</option>` + values.map(([v, n]) => `<option value="${esc(v)}" ${v == val ? 'selected' : ''}>${esc(n)}</option>`).join(''); }
function renderControls() {
  const ps = current();
  const keys = Object.keys(DATA.categories).filter(k => ps.some(p => p.category === k));
  $('#catchips').innerHTML = `<button class="fchip ${S.cat ? '' : 'on'}" data-c="">${t('allCat')} <b>${ps.length}</b></button>` +
    keys.map(k => `<button class="fchip ${S.cat === k ? 'on' : ''}" style="--cc:${PALETTE[k]}" data-c="${k}">${ic(k)}${esc(catLabel(k))} <b>${ps.filter(p => p.category === k).length}</b></button>`).join('');
  document.querySelectorAll('.fchip').forEach(b => b.onclick = () => { S.cat = b.dataset.c; S.type = ''; S.limit = 30; update(); });
  const types = [...new Set(ps.filter(p => !S.cat || p.category === S.cat).map(p => p.type).filter(Boolean))].sort();
  $('#ftype').style.display = S.tab === 'curated' ? '' : 'none';
  $('#official').parentElement.style.display = S.tab === 'curated' ? '' : 'none';
  fillSelect($('#ftype'), t('allType'), types.map(x => [x, x]), S.type);
  fillSelect($('#fyear'), t('allYear'), [...new Set(ps.map(p => p.year))].sort((a, b) => b - a).map(y => [y, y]), S.year);
  $('#updated').textContent = `${t('updated')} ${DATA.updated}`;
}
function filtered() {
  const q = S.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let ps = current().filter(p => (!S.cat || p.category === S.cat) && (!S.type || p.type === S.type) && (!S.year || p.year == S.year) &&
    (!S.official || p.official !== false) && (!S.tag || (p.tags || []).includes(S.tag)));
  if (S.entity && S.entity.keywords && S.entity.keywords.length) {
    const kws = S.entity.keywords.map(k => k.toLowerCase());
    ps = ps.filter(p => {
      const hay = [p.title, p.repo || '', ...(Array.isArray(p.authors) ? p.authors : [p.authors])].join(' ').toLowerCase();
      return kws.some(k => hay.includes(k));
    });
  }
  if (q.length) ps = ps.filter(p => {
    const hay = [p.title, p.venue, p.type, p.framework, p.note, p.repo, p.code, p.arxiv, ...(p.tags || []), ...(Array.isArray(p.authors) ? p.authors : [p.authors])].join(' ').toLowerCase();
    return q.every(w => hay.includes(w));
  });
  const by = { year: (a, b) => (b.date || String(b.year)).localeCompare(a.date || String(a.year)) || a.title.localeCompare(b.title),
               stars: (a, b) => (b.stars ?? -1) - (a.stars ?? -1), title: (a, b) => a.title.localeCompare(b.title) };
  return ps.sort(by[S.sort]);
}
function bibtex(p) {
  const authors = Array.isArray(p.authors) ? p.authors : String(p.authors || '').replace(/ et al\.$/, '').split(/,\s*/);
  const last = (authors[0] || 'anon').split(' ').pop().toLowerCase().replace(/[^a-z]/g, '');
  const word = p.title.toLowerCase().replace(/[^a-z ]/g, '').split(' ').find(w => w.length > 3) || 'paper';
  const conf = p.venue && !/^(arxiv|tool)$/i.test(p.venue);
  const more = (Array.isArray(p.authors) && p.authors.length >= 6) || /et al/.test(p.authors || '');
  return [`@${conf ? 'inproceedings' : 'article'}{${last}${p.year}${word},`, `  title={${p.title}},`, `  author={${authors.join(' and ')}${more ? ' and others' : ''}},`,
    conf ? `  booktitle={${p.venue}},` : `  journal={arXiv preprint arXiv:${p.arxiv || ''}},`, `  year={${p.year}}`, '}'].join('\n');
}
const SELECTED = new Map();
const paperKey = p => p.arxiv || p.code || p.title;
function isRecent(iso) { if (!iso) return false; return (Date.now() - Date.parse(iso)) < 540 * 864e5; }
function renderTray() {
  const el = $('#tray'); if (!el) return;
  const n = SELECTED.size;
  el.classList.toggle('hidden', n === 0);
  if (!n) return;
  el.innerHTML = `<span class="tray-n">${t('trayCount')(n)}</span>` +
    `<button class="btn sm" id="tr-bib">${ic('quote')}<span>${t('trayBib')}</span></button>` +
    `<button class="btn sm ghost" id="tr-cmp">${ic('paper')}<span>${t('trayCmp')}</span></button>` +
    `<button class="btn sm ghost" id="tr-clr">${t('trayClear')}</button>`;
  $('#tr-bib').onclick = () => {
    const all = [...SELECTED.values()].map(bibtex).join('\n\n');
    navigator.clipboard?.writeText(all).then(() => toast('✓ ' + t('copied')), () => {});
    openModal(`<pre>${esc(all)}</pre>`);
  };
  $('#tr-cmp').onclick = () => {
    const rows = [...SELECTED.values()];
    const zh = S.lang === 'zh';
    const hdr = zh ? ['论文', '会议/年份', '模态', '方法类型', '框架 / 开源状态', 'Stars'] : ['Paper', 'Venue / Year', 'Modality', 'Method', 'Framework / Repro', 'Stars'];
    const trs = rows.map(p => {
      const repro = [p.framework, p.official === false ? t('unofficial') : (zh ? '官方' : 'Official'), p.weights ? t('weights') : '', p.license && p.license !== 'NOASSERTION' ? p.license : ''].filter(Boolean).join(' · ');
      return `<tr><td><a href="${esc(p.paper || p.code)}" target="_blank" rel="noopener">${esc(p.title)}</a></td><td>${esc(p.venue || 'arXiv')} ${p.year}</td><td>${esc(catLabel(p.category))}</td><td>${esc(p.type || '–')}</td><td>${esc(repro || '–')}</td><td>${p.stars != null ? fmt(p.stars) : '–'}</td></tr>`;
    }).join('');
    const md = `| ${hdr.join(' | ')} |\n|${hdr.map(() => '---').join('|')}|\n` + rows.map(p => `| [${p.title}](${p.paper || p.code}) | ${p.venue || 'arXiv'} ${p.year} | ${catLabel(p.category)} | ${p.type || '-'} | ${[p.framework, p.license && p.license !== 'NOASSERTION' ? p.license : ''].filter(Boolean).join(' / ') || '-'} | ${p.stars ?? '-'} |`).join('\n');
    openModal(`<div class="cmp-wrap"><table class="cmp-tbl"><thead><tr>${hdr.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${trs}</tbody></table></div><div class="row" style="margin-top:14px"><button class="btn sm" id="cmp-md">${ic('quote')}<span>${t('trayMd')}</span></button></div>`);
    $('#cmp-md').onclick = () => navigator.clipboard?.writeText(md).then(() => toast('✓ ' + t('mdCopied')), () => {});
  };
  $('#tr-clr').onclick = () => { SELECTED.clear(); renderList(); renderTray(); };
}
function card(p, i) {
  const authors = Array.isArray(p.authors) ? (p.authors.slice(0, 3).join(', ') + (p.authors.length > 3 ? ' et al.' : '')) : (p.authors || '');
  const paperUrl = p.paper || (p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : '');
  const tags = (p.tags || []).slice(0, 5).map(x => `<span class="tag" data-tag="${esc(x)}">#${esc(x)}</span>`).join('');
  const lic = p.license && !/^(NOASSERTION|Other)$/i.test(p.license) ? p.license : '';
  const pushed = p.pushed_at ? String(p.pushed_at).slice(0, 7) : '';
  const sel = SELECTED.has(paperKey(p));
  const vMatch = p.venue && typeof CONF !== 'undefined' && CONF.venues ? CONF.venues.find(v => v.title.toLowerCase() === p.venue.toLowerCase() || (v.venues || []).some(a => a.toLowerCase() === p.venue.toLowerCase())) : null;
  const venueHtml = p.venue ? (vMatch ? `<a class="venue venue-link" href="venue.html?v=${encodeURIComponent(vMatch.title)}">${esc(p.venue)} ${p.year}</a> · ` : `<span class="venue">${esc(p.venue)} ${p.year}</span> · `) : `${esc(p.date || p.year)} · `;
  return `<article class="card spot ${sel ? 'selected' : ''}" style="--cc:${PALETTE[p.category]}">
    <div class="head"><span class="cat-l">${ic(p.category)}${esc(catLabel(p.category))}</span>${starHtml(p.stars)}</div>
    <h3>${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
    <div class="meta">${venueHtml}${esc(authors)}</div>
    <div class="badges">${p.type ? `<span class="badge">${esc(p.type)}</span>` : ''}${p.fresh ? (p.discovery === 'classic' ? `<span class="badge classic">${t('classic')}</span>` : `<span class="badge new">${t('fresh')}</span>`) : ''}
      ${p.official === false ? `<span class="badge warn">${t('unofficial')}</span>` : ''}${p.archived ? `<span class="badge warn">${t('archived')}</span>` : ''}
      ${p.framework ? `<span class="badge">${esc(p.framework)}</span>` : ''}
      ${lic ? `<span class="badge repro">${esc(lic)}</span>` : ''}
      ${pushed ? `<span class="badge repro ${isRecent(p.pushed_at) ? 'live' : ''}">${t('activeLbl')} ${esc(pushed)}</span>` : ''}</div>
    ${tags ? `<div class="tags">${tags}</div>` : ''}
    ${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}
    <div class="actions sc-actions"><a class="code" href="${esc(p.code)}" target="_blank" rel="noopener" title="${esc(p.repo || '')}">${ic('github')}<span>${esc(p.repo || t('code'))}</span></a>
      ${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${ic('paper')}${t('paper')}</a>` : ''}
      ${p.weights ? `<a href="${esc(p.weights)}" target="_blank" rel="noopener">${ic('weights')}${t('weights')}</a>` : ''}
      ${p.weights_cn ? `<a href="${esc(p.weights_cn)}" target="_blank" rel="noopener">${ic('weights')}${t('weightsCn')}</a>` : ''}
      ${p.demo ? `<a class="scholar-btn" href="${esc(p.demo)}" target="_blank" rel="noopener">${ic('play')}${t('demoLbl')}</a>` : ''}
      <button data-bib="${i}">${ic('quote')}${t('bib')}</button>
      <button class="sel-btn ${sel ? 'on' : ''}" data-sel="${i}">${ic('check')}${sel ? t('citeAdded') : t('citeAdd')}</button></div>
  </article>`;
}
let LAST = [];
function renderList() {
  LAST = filtered();
  $('#count').innerHTML = t('results')(LAST.length) + (S.tab === 'tracked' ? ` · ${t('pending')}` : '');
  const chips = [];
  if (S.entity) chips.push(`<span class="chip" id="clear-entity">${esc(S.entity.label)} ✕</span>`);
  if (S.tag) chips.push(`<span class="chip" id="clear-tag">#${esc(S.tag)} ✕</span>`);
  $('#chips').innerHTML = chips.join('');
  $('#list').innerHTML = LAST.slice(0, S.limit).map(card).join('');
  $('#more').parentElement.style.display = LAST.length > S.limit ? '' : 'none';
  document.querySelectorAll('[data-tag]').forEach(e => e.onclick = () => { S.tag = S.tag === e.dataset.tag ? '' : e.dataset.tag; renderList(); });
  document.querySelectorAll('[data-bib]').forEach(e => e.onclick = () => {
    const b = bibtex(LAST[+e.dataset.bib]); navigator.clipboard?.writeText(b).then(() => toast('✓ ' + t('copied')), () => {});
    openModal(`<pre>${esc(b)}</pre>`);
  });
  document.querySelectorAll('[data-sel]').forEach(e => e.onclick = () => {
    const p = LAST[+e.dataset.sel], k = paperKey(p);
    if (SELECTED.has(k)) SELECTED.delete(k); else SELECTED.set(k, p);
    renderList(); renderTray();
  });
  const c = $('#clear-tag'); if (c) c.onclick = () => { S.tag = ''; renderList(); };
  const ce = $('#clear-entity'); if (ce) ce.onclick = () => { S.entity = null; renderList(); };
}

// ---------- videos ----------
function vthumb(v) {
  const src = v.platform === 'youtube' ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : (v.thumb || `assets/videos/${v.id}.svg`);
  return `<img loading="lazy" src="${src}" alt="" referrerpolicy="no-referrer">`;
}
function renderVideos() {
  const vs = VIDEOS.videos.filter(v => S.v === 'all' || v.lang === S.v || v.kind === S.v || (S.v === 'talk' && ['talk', 'paper', 'podcast'].includes(v.kind)))
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.lang === (S.lang === 'zh' ? 'zh' : 'en') ? -1 : 1));
  $('#vlist').innerHTML = vs.map((v, i) => `<div class="vid spot reveal" style="--d:${(i % 4) * 50}ms" data-vid="${esc(v.platform)}:${esc(v.id)}">
    <div class="thumb">${vthumb(v)}<span class="plat ${v.platform === 'bilibili' ? 'bili' : 'yt'}">${v.platform === 'bilibili' ? 'bilibili' : 'YouTube'}</span>
      <span class="kind">${esc(t('kind')[v.kind] || v.kind)}</span><span class="play">${ic('play')}</span></div>
    <div class="vbody"><h4>${esc(v.title)}</h4><div class="vm">${esc(v.channel)}<i></i>${v.lang === 'zh' ? '中文' : 'English'}</div>${v['note_' + S.lang] ? `<div class="vn">${esc(v['note_' + S.lang])}</div>` : ''}</div></div>`).join('');
  document.querySelectorAll('[data-vid]').forEach(e => e.onclick = () => {
    const [pf, id] = e.dataset.vid.split(':');
    const src = pf === 'youtube' ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : `https://player.bilibili.com/player.html?bvid=${id}&autoplay=1&high_quality=1`;
    const ext = pf === 'youtube' ? `https://www.youtube.com/watch?v=${id}` : `https://www.bilibili.com/video/${id}`;
    openModal(`<div class="player"><iframe src="${src}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div><p class="small center">${S.lang === 'zh' ? '加载缓慢或被拦截？' : 'Slow or blocked?'} <a href="${ext}" target="_blank" rel="noopener">${S.lang === 'zh' ? '在新窗口打开' : 'Open on the platform'} ↗</a></p>`);
  });
  observeReveal();
}
function openModal(html) { $('#modal-body').innerHTML = html; $('#modal').classList.remove('hidden'); }
function closeModal() { $('#modal').classList.add('hidden'); $('#modal-body').innerHTML = ''; }

// ---------- glue ----------
function syncTabs() { document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('active', x.dataset.tab === S.tab)); }
function update() { renderControls(); renderList(); writeHash(); }
function writeHash() { const h = new URLSearchParams(); ['tab', 'q', 'cat', 'type', 'year', 'sort', 'tag'].forEach(k => S[k] && S[k] !== 'curated' && S[k] !== 'year' && h.set(k, S[k])); const s = h.toString(); if (s || location.hash.includes('=')) history.replaceState(null, '', s ? '#' + s : location.pathname); }
function readHash() { const h = location.hash.slice(1); if (!h.includes('=')) return; new URLSearchParams(h).forEach((v, k) => { if (k in S) S[k] = v; }); }
let IO;
function observeReveal() {
  IO = IO || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); IO.unobserve(e.target); } }), { threshold: 0.06 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => IO.observe(el));
}
function renderAll(first) {
  renderI18n(); renderCounters(first); renderToolkits(); renderCats(); renderTrend(); renderTop(); renderVideos(); update(); renderTray(); observeReveal();
  window.renderExtras && window.renderExtras();
  if (window.WMLab && document.getElementById('t-out').innerHTML) { WMLab.detect(); WMLab.updateStats && WMLab.updateStats(); }
}

async function init() {
  readHash();
  const get = u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  [DATA, TRACKED, VIDEOS] = await Promise.all(['data/papers.json', 'data/tracked.json', 'data/videos.json'].map(get));
  DATA.papers = DATA.papers || []; DATA.categories = DATA.categories || {}; TRACKED.papers = TRACKED.papers || []; VIDEOS.videos = VIDEOS.videos || [];
  const repo = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}` : 'https://github.com';
  $('#gh').href = repo; $('#gh2').href = repo;
  $('#q').value = S.q; $('#sort').value = S.sort;
  $('#q').oninput = e => { S.q = e.target.value; S.limit = 30; renderList(); writeHash(); };
  $('#ftype').onchange = e => { S.type = e.target.value; update(); };
  $('#fyear').onchange = e => { S.year = e.target.value; update(); };
  $('#sort').onchange = e => { S.sort = e.target.value; update(); };
  $('#official').onchange = e => { S.official = e.target.checked; update(); };
  $('#more').onclick = () => { S.limit += 30; renderList(); };
  $('#lang').onclick = () => { S.lang = S.lang === 'en' ? 'zh' : 'en'; localStorage.setItem('lang', S.lang); renderAll(false); };
  $('#modal-close').onclick = closeModal; $('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); } });
  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; S.type = ''; S.year = ''; S.cat = ''; S.limit = 30; syncTabs(); update(); });
  document.querySelectorAll('#vtabs button').forEach(b => b.onclick = () => { S.v = b.dataset.v; document.querySelectorAll('#vtabs button').forEach(x => x.classList.toggle('active', x === b)); renderVideos(); });
  syncTabs();
  renderAll(true);
  window.WMLab && WMLab.init();
}
init();
