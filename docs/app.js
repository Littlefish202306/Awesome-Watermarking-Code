/* Awesome Watermarking with Code — site logic (no build step). */
const S = { tab: 'curated', lang: localStorage.getItem('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'),
            q: '', cat: '', type: '', year: '', sort: 'year', official: false, tag: '', limit: 30, v: 'all' };
let DATA = { papers: [], categories: {} }, TRACKED = { papers: [] }, VIDEOS = { videos: [] };

const T = {
  en: {
    navStart: 'Start', navLandscape: 'Landscape', navLab: 'Live Lab', navPapers: 'Papers', navVideos: 'Videos',
    heroPill: 'Auto-tracked weekly from arXiv & Hugging Face', heroT1: 'Every watermarking paper', heroT2: 'that ships code.',
    heroLead: 'LLM text · Image · Diffusion · Audio · Video · 3D / NeRF / 3DGS · Model & Dataset — curated for reproducibility, with live demos and videos.',
    ctaBrowse: 'Browse papers →', ctaLab: 'Try the Watermark Lab', ctaVideos: '▶ Watch videos',
    heroHint: 'Move your mouse over the background — the hidden watermark appears. Click to send a ripple.',
    cPapers: 'curated papers', cRepos: 'code repositories', cStars: 'GitHub stars indexed', cTracked: 'new papers tracked', cVideos: 'videos',
    startT: '🚀 Start here: reproduce faster', startD: "Don't re-implement baselines. These unified codebases cover most published methods.",
    landT: '🗺️ The watermarking landscape', landD: 'Click a modality to explore its papers.',
    trendT: 'Papers with code per year (curated + auto-tracked)', topT: 'Most-starred repositories',
    labT: '🧪 Watermark Lab — feel how it works', labD: 'Two classic ideas, running entirely in your browser. Nothing is uploaded.',
    labText: '📝 LLM text: green / red list', labImage: '🖼️ Image: spread-spectrum watermark',
    txtInput: 'Text (edit me)', txtEmbed: '✨ Embed watermark', txtAttack: '🗡️ Paraphrase attack (30%)', txtReset: '↺ Reset', txtDetect: 'Detector view',
    txtHow: 'How it works: the previous word + a secret key seed a hash that splits the vocabulary into a green list (fraction γ) and a red list. Watermarking prefers green words (here a synonym swap with strength δ stands in for the logit bias of KGW). The detector recomputes the lists and runs a one-proportion z-test — no model needed.',
    imgOrig: 'Original', imgWm: 'Watermarked', imgDiff: 'Difference × 25', imgAtt: 'After attack', imgUpload: '📁 Use my image', imgAttacks: 'Attacks',
    imgAcc: 'Bit accuracy', imgDecoded: 'Decoded',
    imgHow: 'Each of the 32 message bits modulates a secret ±1 pseudo-random pattern (spread spectrum) added to the luminance with strength α. Decoding correlates the image with each pattern — no original needed (blind). Deep watermarks (HiDDeN, StegaStamp, WAM, Video Seal) learn this embedding end-to-end with differentiable attack layers.',
    papersT: '📚 Papers with code', papersD: 'Curated entries are verified (arXiv ID + repository). "Latest" is discovered automatically every week.',
    tabCurated: 'Curated', tabTracked: 'Latest (auto-tracked)', sortYear: 'Newest first', sortStars: 'Most stars', sortTitle: 'Title A–Z',
    officialOnly: 'Official code only', allCat: 'All modalities', allType: 'All method types', allYear: 'All years',
    search: 'Search title, author, tag, repo…', results: n => `${n} paper(s)`, more: 'Show more',
    unofficial: 'unofficial', archived: 'archived', code: 'Code', paper: 'Paper', bib: 'BibTeX', weights: 'Weights', copied: 'BibTeX copied ✓',
    pending: 'Auto-discovered, not yet curated — category is a keyword guess.', fresh: 'new',
    videosT: '🎬 Videos: talks, explainers & shorts', videosD: 'Learn the field in minutes — and share them to spread the word about watermarking.',
    vAll: 'All', vZh: '中文', vEn: 'English', vShort: 'Shorts', vTalk: 'Talks & papers',
    vSubmit: 'Made a video about watermarking? Add it to <code>data/videos.yaml</code> and open a PR — we\'d love to feature it.',
    footer: 'Data lives in <code>data/*.yaml</code> — README and this site are generated from it. Missing a paper or video? Open an issue or PR.',
    updated: 'Last updated', papersN: 'papers', topRepo: 'top',
  },
  zh: {
    navStart: '快速开始', navLandscape: '全景', navLab: '在线实验', navPapers: '论文', navVideos: '视频',
    heroPill: '每周自动追踪 arXiv 与 Hugging Face 最新论文', heroT1: '每一篇开源代码的', heroT2: '水印论文。',
    heroLead: '大模型文本 · 图像 · 扩散模型 · 音频 · 视频 · 3D / NeRF / 3D 高斯 · 模型与数据集 —— 面向复现精选，附在线演示与讲解视频。',
    ctaBrowse: '浏览论文 →', ctaLab: '体验水印实验室', ctaVideos: '▶ 观看视频',
    heroHint: '把鼠标移到背景上 —— 隐藏的水印会显现出来；点击可激起涟漪。',
    cPapers: '篇精选论文', cRepos: '个代码仓库', cStars: '累计 GitHub Star', cTracked: '篇最新追踪论文', cVideos: '个视频',
    startT: '🚀 从这里开始：更快复现', startD: '不要重复造轮子——这些统一代码库已覆盖大多数已发表方法。',
    landT: '🗺️ 水印研究全景', landD: '点击某个模态，查看对应论文。',
    trendT: '每年带代码的论文数（精选 + 自动追踪）', topT: 'Star 最多的代码仓库',
    labT: '🧪 水印实验室 —— 亲手感受原理', labD: '两个经典思想，完全在浏览器本地运行，不上传任何数据。',
    labText: '📝 大模型文本：红绿表水印', labImage: '🖼️ 图像：扩频水印',
    txtInput: '文本（可编辑）', txtEmbed: '✨ 嵌入水印', txtAttack: '🗡️ 改写攻击（30%）', txtReset: '↺ 重置', txtDetect: '检测器视角',
    txtHow: '原理：用「前一个词 + 密钥」做哈希，把词表划分为绿表（比例 γ）和红表。嵌入水印时偏向选择绿色词（本演示用强度 δ 的同义词替换来模拟 KGW 的 logit 偏置）。检测时重算红绿表并做单比例 z 检验——无需访问模型。',
    imgOrig: '原图', imgWm: '含水印', imgDiff: '差异 × 25', imgAtt: '攻击后', imgUpload: '📁 使用我的图片', imgAttacks: '攻击',
    imgAcc: '比特准确率', imgDecoded: '解码结果',
    imgHow: '32 个消息比特各自调制一个秘密的 ±1 伪随机图案（扩频），以强度 α 叠加到亮度上。解码时把图像与每个图案做相关即可，无需原图（盲检测）。深度水印（HiDDeN、StegaStamp、WAM、Video Seal）则用可微攻击层端到端地学习这种嵌入。',
    papersT: '📚 带代码的论文', papersD: '精选条目均已核验（arXiv 编号 + 代码仓库）；「最新」为每周自动发现。',
    tabCurated: '精选论文', tabTracked: '最新论文（自动追踪）', sortYear: '最新优先', sortStars: 'Star 最多', sortTitle: '标题 A–Z',
    officialOnly: '仅官方代码', allCat: '全部模态', allType: '全部方法类型', allYear: '全部年份',
    search: '搜索标题、作者、标签、仓库…', results: n => `共 ${n} 篇`, more: '加载更多',
    unofficial: '非官方', archived: '已归档', code: '代码', paper: '论文', bib: 'BibTeX', weights: '权重', copied: '已复制 BibTeX ✓',
    pending: '自动发现、尚未人工审核 —— 类别为关键词推断。', fresh: '新',
    videosT: '🎬 视频：讲座、科普与短视频', videosD: '几分钟入门水印领域——也欢迎转发，让更多人了解水印技术。',
    vAll: '全部', vZh: '中文', vEn: 'English', vShort: '短视频', vTalk: '讲座与论文解读',
    vSubmit: '做过水印相关的视频？把它加到 <code>data/videos.yaml</code> 并提交 PR，我们很乐意推荐！',
    footer: '数据位于 <code>data/*.yaml</code>，README 与本网站均由其自动生成。缺少论文或视频？欢迎提交 Issue 或 PR。',
    updated: '更新于', papersN: '篇', topRepo: '代表',
  },
};
const TOOLKITS = [
  { repo: 'THU-BPM/MarkLLM', mod: 'llm_text', en: 'Unified implementations of 15+ LLM text watermarks (KGW, Unigram, SWEET, UPV, SIR, EXP, SynthID…) with visualization & evaluation.', zh: '统一实现 15+ 种大模型文本水印（KGW、Unigram、SWEET、UPV、SIR、EXP、SynthID…），含可视化与评测。' },
  { repo: 'THU-BPM/MarkDiffusion', mod: 'generative', en: 'Diffusion image & video watermarks (Tree-Ring, Gaussian Shading, ROBIN, PRC…) in one pipeline.', zh: '扩散模型图像/视频水印工具包（Tree-Ring、Gaussian Shading、ROBIN、PRC…）。' },
  { repo: 'facebookresearch/videoseal', mod: 'video', en: 'Video Seal & image baselines with training code and a unified API.', zh: 'Video Seal 及多种图像水印基线，含训练代码与统一接口。' },
  { repo: 'facebookresearch/audioseal', mod: 'audio', en: 'Localized audio watermarking, pip-installable, with pretrained detector.', zh: '可定位的音频水印，pip 一键安装，附预训练检测器。' },
  { repo: 'umd-huang-lab/WAVES', mod: 'image', en: 'Benchmark for image-watermark robustness: distortions, regeneration & adversarial attacks.', zh: '图像水印鲁棒性评测：失真、再生成与对抗攻击。' },
  { repo: 'Shilin-LU/VINE', mod: 'image', en: 'W-Bench: robustness against image editing (inpainting, I2V, global edits) + VINE.', zh: 'W-Bench：针对图像编辑（修补、图生视频等）的鲁棒性评测 + VINE。' },
  { repo: 'dnn-security/Watermark-Robustness-Toolbox', mod: 'model_data', en: 'DNN model watermarks and 20+ removal attacks under one framework.', zh: '模型水印与多种去除攻击的统一框架。' },
  { repo: 'NarcissusEx/GuardSplat', mod: '3d', en: 'Efficient, robust 3D Gaussian Splatting watermarking (CVPR 2025) — a strong 3DGS baseline.', zh: '高效鲁棒的 3D 高斯水印（CVPR 2025），3DGS 方向的强基线。' },
];
const PALETTE = { llm_text: '#22d3ee', image: '#818cf8', generative: '#e879f9', audio: '#34d399', video: '#fbbf24', '3d': '#fb7185', model_data: '#60a5fa', other: '#94a3b8' };

const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catName = k => (DATA.categories[k] ? `${DATA.categories[k].icon} ${DATA.categories[k][S.lang]}` : k);
const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);
const starsOf = slug => (DATA.papers.find(p => p.repo === slug) || {}).stars;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.add('hidden'), 1800); }

// ---------- static sections ----------
function renderI18n() {
  document.querySelectorAll('[data-i18n]').forEach(e => { const v = t(e.dataset.i18n); if (typeof v === 'string') e.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $('#q').placeholder = t('search');
  $('#lang').textContent = S.lang === 'en' ? '中文' : 'English';
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'zh-CN';
}
function animateCount(el, to) {
  const t0 = performance.now(), dur = 1400;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e).toLocaleString(); if (k < 1) requestAnimationFrame(step); };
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
  $('#toolkits').innerHTML = TOOLKITS.map(k => `<a class="tk reveal" href="https://github.com/${k.repo}" target="_blank" rel="noopener">
    <div class="tk-top"><span class="tk-name">${esc(k.repo.split('/')[1])}</span><span class="stars">★ ${fmt(starsOf(k.repo) || 0)}</span></div>
    <div class="tk-mod">${esc(catName(k.mod))}</div><p>${esc(k[S.lang])}</p>
    <div class="tk-foot"><span>${esc(k.repo)}</span><span>GitHub ↗</span></div></a>`).join('');
}
function renderCats() {
  const all = DATA.papers.concat(TRACKED.papers), max = Math.max(...Object.keys(DATA.categories).map(k => all.filter(p => p.category === k).length));
  $('#cats').innerHTML = Object.keys(DATA.categories).map(k => {
    const cur = DATA.papers.filter(p => p.category === k), tr = TRACKED.papers.filter(p => p.category === k).length;
    const top = cur.slice().sort((a, b) => (b.stars || 0) - (a.stars || 0))[0];
    return `<div class="cat reveal" data-cat="${k}"><div class="ic">${DATA.categories[k].icon}</div><div class="nm">${esc(DATA.categories[k][S.lang])}</div>
      <div class="ct">${cur.length} ${t('papersN')} · +${tr} ${t('fresh')}${top ? ` · ${t('topRepo')}: ${esc(top.repo ? top.repo.split('/')[1] : '')}` : ''}</div>
      <div class="bar"><i style="width:${((cur.length + tr) / max * 100).toFixed(0)}%;background:${PALETTE[k]}"></i></div></div>`;
  }).join('');
  document.querySelectorAll('.cat').forEach(e => e.onclick = () => { S.tab = 'curated'; S.cat = e.dataset.cat; S.type = ''; S.limit = 30; syncTabs(); update(); $('#papers').scrollIntoView(); });
}
function renderTrend() {
  const all = DATA.papers.map(p => ({ y: +p.year, c: p.category })).concat(TRACKED.papers.map(p => ({ y: +p.date.slice(0, 4), c: p.category })));
  const years = []; for (let y = 2017; y <= Math.max(...all.map(a => a.y)); y++) years.push(y);
  const cats = Object.keys(DATA.categories);
  const tab = years.map(y => cats.map(c => all.filter(a => a.y === y && a.c === c).length));
  const maxv = Math.max(...tab.map(r => r.reduce((a, b) => a + b, 0)), 1);
  const Wd = 560, Hd = 240, pad = 26, bw = (Wd - pad * 2) / years.length * 0.7;
  let svg = `<svg viewBox="0 0 ${Wd} ${Hd + 24}" class="chart">`;
  for (let g = 0; g <= 4; g++) { const yy = Hd - (Hd - 20) * g / 4; svg += `<line x1="${pad}" x2="${Wd - 6}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.07)"/><text x="${pad - 6}" y="${yy + 4}" fill="#5d6880" font-size="10" text-anchor="end">${Math.round(maxv * g / 4)}</text>`; }
  years.forEach((y, i) => {
    const x = pad + (Wd - pad * 2) / years.length * (i + 0.15); let acc = 0;
    tab[i].forEach((v, j) => { if (!v) return; const h = (Hd - 20) * v / maxv; svg += `<rect x="${x}" y="${Hd - acc - h}" width="${bw}" height="${h}" rx="2" fill="${PALETTE[cats[j]]}"><title>${y} · ${DATA.categories[cats[j]][S.lang]}: ${v}</title></rect>`; acc += h; });
    svg += `<text x="${x + bw / 2}" y="${Hd + 16}" fill="#8b96ad" font-size="10.5" text-anchor="middle">${String(y).slice(2)}'</text>`;
  });
  svg += '</svg>';
  $('#trend').innerHTML = svg + `<div class="legend">${cats.map(c => `<span><i style="background:${PALETTE[c]}"></i>${esc(DATA.categories[c][S.lang])}</span>`).join('')}</div>`;
}
function renderTop() {
  const seen = new Set(), rows = DATA.papers.filter(p => p.repo && p.stars && !seen.has(p.repo) && seen.add(p.repo)).sort((a, b) => b.stars - a.stars).slice(0, 10);
  const max = rows[0]?.stars || 1;
  $('#toprepos').innerHTML = rows.map(p => `<div class="toprow"><a href="${esc(p.code)}" target="_blank" rel="noopener" title="${esc(p.title)}">${esc(p.repo)}</a>
    <div><div class="tb" style="width:${Math.max(2, Math.sqrt(p.stars / max) * 100)}%;background:${PALETTE[p.category]}"></div></div><span>★ ${fmt(p.stars)}</span></div>`).join('');
}

// ---------- papers ----------
function current() { return S.tab === 'curated' ? DATA.papers : TRACKED.papers.map(p => ({ ...p, year: +p.date.slice(0, 4), type: '', fresh: true })); }
function fillSelect(el, label, values, val) { el.innerHTML = `<option value="">${label}</option>` + values.map(([v, n]) => `<option value="${esc(v)}" ${v == val ? 'selected' : ''}>${esc(n)}</option>`).join(''); }
function renderControls() {
  const ps = current();
  fillSelect($('#fcat'), t('allCat'), Object.keys(DATA.categories).filter(k => ps.some(p => p.category === k)).map(k => [k, catName(k)]), S.cat);
  const types = [...new Set(ps.filter(p => !S.cat || p.category === S.cat).map(p => p.type).filter(Boolean))].sort();
  $('#ftype').style.display = S.tab === 'curated' ? '' : 'none';
  $('#official').parentElement.style.display = S.tab === 'curated' ? '' : 'none';
  fillSelect($('#ftype'), t('allType'), types.map(x => [x, x]), S.type);
  fillSelect($('#fyear'), t('allYear'), [...new Set(ps.map(p => p.year))].sort((a, b) => b - a).map(y => [y, y]), S.year);
  $('#updated').textContent = `${t('updated')}: ${DATA.updated}`;
}
function filtered() {
  const q = S.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let ps = current().filter(p => (!S.cat || p.category === S.cat) && (!S.type || p.type === S.type) && (!S.year || p.year == S.year) &&
    (!S.official || p.official !== false) && (!S.tag || (p.tags || []).includes(S.tag)));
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
  const key = `${last}${p.year}${word}`;
  const conf = p.venue && !/^(arxiv|tool)$/i.test(p.venue);
  const lines = [`@${conf ? 'inproceedings' : 'article'}{${key},`, `  title={${p.title}},`, `  author={${authors.join(' and ')}${(p.authors || []).length >= 6 || /et al/.test(p.authors) ? ' and others' : ''}},`,
    conf ? `  booktitle={${p.venue}},` : `  journal={arXiv preprint arXiv:${p.arxiv || ''}},`, `  year={${p.year}}`, '}'];
  return lines.join('\n');
}
function card(p, i) {
  const authors = Array.isArray(p.authors) ? (p.authors.slice(0, 3).join(', ') + (p.authors.length > 3 ? ' et al.' : '')) : (p.authors || '');
  const paperUrl = p.paper || (p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : '');
  const tags = (p.tags || []).slice(0, 5).map(x => `<span class="tag" data-tag="${esc(x)}">#${esc(x)}</span>`).join('');
  return `<article class="card">
    <div class="top"><h3>${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
      ${p.stars != null ? `<span class="stars">★ ${fmt(p.stars)}</span>` : ''}</div>
    <div class="meta">${p.venue ? `<span class="venue">${esc(p.venue)} ${p.year}</span> · ` : `${esc(p.date || p.year)} · `}${esc(authors)}</div>
    <div class="badges"><span class="badge cat">${esc(catName(p.category))}</span>${p.type ? `<span class="badge">${esc(p.type)}</span>` : ''}
      ${p.fresh ? `<span class="badge new">${t('fresh')}</span>` : ''}${p.official === false ? `<span class="badge warn">${t('unofficial')}</span>` : ''}
      ${p.archived ? `<span class="badge warn">${t('archived')}</span>` : ''}${p.framework ? `<span class="badge">${esc(p.framework)}</span>` : ''}</div>
    ${tags ? `<div class="tags">${tags}</div>` : ''}
    ${p.note ? `<div class="note">💡 ${esc(p.note)}</div>` : ''}
    <div class="actions"><a class="code" href="${esc(p.code)}" target="_blank" rel="noopener">💻 ${esc(p.repo || t('code'))}</a>
      ${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">📄 ${t('paper')}</a>` : ''}
      ${p.weights ? `<a href="${esc(p.weights)}" target="_blank" rel="noopener">🧩 ${t('weights')}</a>` : ''}
      <button data-bib="${i}">❝ ${t('bib')}</button></div>
  </article>`;
}
let LAST = [];
function renderList() {
  LAST = filtered();
  $('#count').innerHTML = t('results')(LAST.length) + (S.tab === 'tracked' ? ` · <span class="muted">${t('pending')}</span>` : '');
  $('#chips').innerHTML = S.tag ? `<span class="chip on" id="clear-tag">#${esc(S.tag)} ✕</span>` : '';
  $('#list').innerHTML = LAST.slice(0, S.limit).map(card).join('');
  $('#more').parentElement.style.display = LAST.length > S.limit ? '' : 'none';
  document.querySelectorAll('[data-tag]').forEach(e => e.onclick = () => { S.tag = S.tag === e.dataset.tag ? '' : e.dataset.tag; renderList(); });
  document.querySelectorAll('[data-bib]').forEach(e => e.onclick = () => {
    const b = bibtex(LAST[+e.dataset.bib]); navigator.clipboard?.writeText(b).then(() => toast(t('copied')), () => {});
    openModal(`<pre>${esc(b)}</pre>`);
  });
  const c = $('#clear-tag'); if (c) c.onclick = () => { S.tag = ''; renderList(); };
}

// ---------- videos ----------
function vthumb(v) {
  if (v.platform === 'youtube') return `<img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="">`;
  return `<img loading="lazy" src="assets/videos/${v.id}.svg" alt="">`;
}
function renderVideos() {
  const vs = VIDEOS.videos.filter(v => S.v === 'all' || v.lang === S.v || v.kind === S.v || (S.v === 'talk' && ['talk', 'paper', 'podcast'].includes(v.kind)))
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  $('#vlist').innerHTML = vs.map(v => `<div class="vid reveal" data-vid="${esc(v.platform)}:${esc(v.id)}">
    <div class="thumb">${vthumb(v)}<span class="plat ${v.platform === 'bilibili' ? 'bili' : 'yt'}">${v.platform === 'bilibili' ? 'bilibili' : 'YouTube'}${v.kind === 'short' ? ' · Short' : ''}</span>${v.platform === 'youtube' ? '<span class="play">▶</span>' : ''}</div>
    <div class="vbody"><h4>${esc(v.title)}</h4><div class="vm">${esc(v.channel)} · ${esc(catName(v.topic) || v.topic)}</div>
    ${v['note_' + S.lang] ? `<div class="vn">${esc(v['note_' + S.lang])}</div>` : ''}</div></div>`).join('');
  document.querySelectorAll('[data-vid]').forEach(e => e.onclick = () => {
    const [pf, id] = e.dataset.vid.split(':');
    const src = pf === 'youtube' ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : `https://player.bilibili.com/player.html?bvid=${id}&autoplay=1&high_quality=1`;
    const ext = pf === 'youtube' ? `https://www.youtube.com/watch?v=${id}` : `https://www.bilibili.com/video/${id}`;
    openModal(`<iframe src="${src}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe><p class="small center"><a href="${ext}" target="_blank" rel="noopener">${ext} ↗</a></p>`);
  });
  observeReveal();
}
function openModal(html) { $('#modal-body').innerHTML = html; $('#modal').classList.remove('hidden'); }
function closeModal() { $('#modal').classList.add('hidden'); $('#modal-body').innerHTML = ''; }

// ---------- glue ----------
function syncTabs() { document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('active', x.dataset.tab === S.tab)); }
function update() { renderControls(); renderList(); writeHash(); }
function writeHash() { const h = new URLSearchParams(); ['tab', 'q', 'cat', 'type', 'year', 'sort', 'tag'].forEach(k => S[k] && S[k] !== 'curated' && S[k] !== 'year' && h.set(k, S[k])); const s = h.toString(); history.replaceState(null, '', s ? '#' + s : location.pathname); }
function readHash() { const h = location.hash.slice(1); if (!h.includes('=')) return; new URLSearchParams(h).forEach((v, k) => { if (k in S) S[k] = v; }); }
let IO;
function observeReveal() {
  IO = IO || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); IO.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => IO.observe(el));
}
function renderAll(first) {
  renderI18n(); renderCounters(first); renderToolkits(); renderCats(); renderTrend(); renderTop(); renderVideos(); update(); observeReveal();
  window.WMLab && WMLab.detect && document.getElementById('t-out').innerHTML && WMLab.detect();
}

async function init() {
  readHash();
  const get = u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  [DATA, TRACKED, VIDEOS] = await Promise.all(['data/papers.json', 'data/tracked.json', 'data/videos.json'].map(get));
  TRACKED.papers = TRACKED.papers || []; VIDEOS.videos = VIDEOS.videos || [];
  const repo = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}`
    : (location.hostname.endsWith('github.io') ? `https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}` : 'https://github.com');
  $('#gh').href = repo;
  $('#q').value = S.q; $('#sort').value = S.sort;
  $('#q').oninput = e => { S.q = e.target.value; S.limit = 30; renderList(); writeHash(); };
  $('#fcat').onchange = e => { S.cat = e.target.value; S.type = ''; S.limit = 30; update(); };
  $('#ftype').onchange = e => { S.type = e.target.value; update(); };
  $('#fyear').onchange = e => { S.year = e.target.value; update(); };
  $('#sort').onchange = e => { S.sort = e.target.value; update(); };
  $('#official').onchange = e => { S.official = e.target.checked; update(); };
  $('#more').onclick = () => { S.limit += 30; renderList(); };
  $('#lang').onclick = () => { S.lang = S.lang === 'en' ? 'zh' : 'en'; localStorage.setItem('lang', S.lang); renderAll(false); };
  $('#modal-close').onclick = closeModal; $('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); $('#q').focus(); } });
  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; S.type = ''; S.year = ''; S.cat = ''; S.limit = 30; syncTabs(); update(); });
  document.querySelectorAll('#vtabs button').forEach(b => b.onclick = () => { S.v = b.dataset.v; document.querySelectorAll('#vtabs button').forEach(x => x.classList.toggle('active', x === b)); renderVideos(); });
  syncTabs();
  renderAll(true);
  window.WMLab && WMLab.init();
}
init();
