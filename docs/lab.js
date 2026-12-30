/* Watermark Lab: two in-browser demos.
   1) KGW-style green/red-list text watermark (word level, synonym swap stands in for the logit bias)
   2) Blind spread-spectrum image watermark with attacks */
window.WMLab = (() => {
  // ---------- shared ----------
  function fnv(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; }
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const $ = id => document.getElementById(id);

  // ---------- 1. text ----------
  const GROUPS = [
    'big large huge vast', 'small little tiny minor', 'fast quick rapid swift', 'important crucial vital essential',
    'show demonstrate reveal indicate', 'use utilize employ apply', 'help assist aid support', 'many numerous several multiple',
    'method approach technique strategy', 'result outcome finding', 'make create produce build', 'new novel fresh recent',
    'very highly extremely really', 'often frequently commonly regularly', 'begin start commence', 'end finish complete conclude',
    'choose select pick', 'get obtain acquire gain', 'need require demand', 'hard difficult tough challenging', 'easy simple straightforward',
    'clear obvious evident apparent', 'idea concept notion', 'goal aim objective target', 'problem issue challenge', 'way manner means',
    'change alter modify adjust', 'improve enhance boost', 'reduce decrease lower cut', 'increase raise grow expand', 'keep maintain retain preserve',
    'allow enable permit let', 'think believe consider', 'say state claim note', 'find discover detect identify', 'check verify confirm test',
    'hidden invisible concealed', 'strong robust powerful', 'weak fragile feeble', 'model system framework', 'text content writing',
    'people users readers', 'quickly rapidly swiftly fast', 'mostly mainly largely primarily', 'about roughly approximately around',
    'good great excellent fine', 'bad poor weak', 'main primary chief major', 'whole entire full complete', 'part portion piece section',
    'tool instrument utility', 'data information evidence', 'answer reply response', 'question query', 'work function operate',
    'look appear seem', 'similar alike comparable', 'different distinct diverse various', 'often usually typically generally',
    'protect guard secure shield', 'trace track follow', 'spread distribute share', 'mark tag label stamp', 'signal pattern signature',
    'small slight subtle', 'online digital virtual', 'source origin', 'remove erase delete strip', 'attack threat assault',
    'fluent natural smooth', 'now today currently', 'write compose draft', 'essays articles papers reports', 'human person',
    'add insert embed inject', 'meaning sense semantics', 'secret private confidential', 'quality fidelity', 'high top superior',
    'researchers scientists scholars', 'tries attempts seeks', 'can could may', 'news stories headlines', 'code programs software',
    'access entry', 'piece bit fragment', 'whether if', 'written produced generated authored', 'detector checker verifier',
    'against versus', 'but yet', 'this that',
  ].map(g => g.split(' '));
  const SYN = new Map();
  GROUPS.forEach(g => g.forEach(w => { if (!SYN.has(w)) SYN.set(w, g); }));
  // simple plural support: "models" -> ["models", "systems", "frameworks"]
  function groupOf(word) {
    const w = word.toLowerCase();
    if (SYN.has(w)) return SYN.get(w);
    if (w.endsWith('s') && SYN.has(w.slice(0, -1))) return SYN.get(w.slice(0, -1)).map(x => x + 's');
    return null;
  }
  const DEFAULT = 'Large language models can create very fluent text, and many people now use them to write essays, news and code. ' +
    'This makes it hard to find out whether a piece of content was written by a human or by a model. A watermark is a hidden signal ' +
    'that the model adds while it is writing. It does not change the meaning, but a detector with the secret key can quickly check ' +
    'the text and identify the source. A good watermark should be robust to small changes, keep the quality high, and allow ' +
    'users to verify it without access to the model. Researchers often test new methods against an attack that tries to remove the mark.';
  const WORD = /[\p{L}\p{N}']+/gu;

  function tokenize(s) { const out = []; let last = 0; for (const m of s.matchAll(WORD)) { if (m.index > last) out.push({ t: s.slice(last, m.index), w: false }); out.push({ t: m[0], w: true }); last = m.index + m[0].length; } if (last < s.length) out.push({ t: s.slice(last), w: false }); return out; }
  const isGreen = (prev, cur, key, gamma) => fnv(`${key}|${prev.toLowerCase()}|${cur.toLowerCase()}`) / 4294967296 < gamma;
  const matchCase = (src, w) => src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase() ? w[0].toUpperCase() + w.slice(1) : w;

  const TS = { text: DEFAULT, changed: new Set() };
  function params() { return { key: +$('t-key').value || 1, gamma: +$('t-gamma').value, delta: +$('t-delta').value }; }

  function embed() {
    const { key, gamma, delta } = params();
    const rnd = mulberry(key * 7919 + 1), toks = tokenize(TS.text); let prev = '<s>';
    const words = toks.map((tk, i) => tk.w ? i : -1).filter(i => i >= 0);
    TS.changed = new Set();
    words.forEach((i, wi) => {
      const tk = toks[i], g = groupOf(tk.t);
      if (g && rnd() < delta) {
        // candidates: green options for this slot; prefer the one that also turns the next word green (1-step lookahead)
        const next = wi + 1 < words.length ? toks[words[wi + 1]].t : null;
        const nextFixed = next && !groupOf(next);
        const cands = g.filter(w => isGreen(prev, w, key, gamma));
        if (cands.length) {
          const score = w => (nextFixed && isGreen(w, next, key, gamma) ? 1 : 0) + (w === tk.t.toLowerCase() ? 0.5 : 0);
          const best = cands.sort((a, b) => score(b) - score(a))[0];
          if (best !== tk.t.toLowerCase()) { tk.t = matchCase(tk.t, best); TS.changed.add(i); }
        }
      }
      prev = tk.t;
    });
    TS.text = toks.map(t => t.t).join(''); $('t-in').value = TS.text; detect();
  }
  function attack() {
    const { key } = params();
    const rnd = mulberry(Date.now() & 0xffff), toks = tokenize(TS.text);
    TS.changed = new Set();
    toks.forEach((tk, i) => {
      if (!tk.w) return; const g = groupOf(tk.t);
      if (g && rnd() < 0.3) { const alt = g.filter(w => w !== tk.t.toLowerCase()); tk.t = matchCase(tk.t, alt[(rnd() * alt.length) | 0]); TS.changed.add(i); }
    });
    TS.text = toks.map(t => t.t).join(''); $('t-in').value = TS.text; detect();
  }
  function detect() {
    const { key, gamma } = params();
    const toks = tokenize(TS.text); let prev = '<s>', G = 0, T = 0;
    const html = toks.map((tk, i) => {
      if (!tk.w) return tk.t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
      const g = isGreen(prev, tk.t, key, gamma); prev = tk.t; T++; if (g) G++;
      return `<span class="tok ${g ? 'g' : 'r'} ${TS.changed.has(i) ? 'chg' : ''}">${tk.t}</span>`;
    }).join('');
    $('t-out').innerHTML = html;
    const z = T ? (G - gamma * T) / Math.sqrt(T * gamma * (1 - gamma)) : 0;
    const pct = Math.max(0, Math.min(100, (z + 2) / 12 * 100));
    $('t-bar').style.width = pct + '%';
    document.querySelector('.thr').style.left = ((4 + 2) / 12 * 100) + '%';
    $('t-z').textContent = `z = ${z.toFixed(2)}`;
    const zh = document.documentElement.lang.startsWith('zh');
    const yes = z > 4;
    $('t-verdict').className = yes ? 'verdict-ok' : 'verdict-no';
    $('t-verdict').textContent = yes ? (zh ? '✅ 检测到水印 (z > 4)' : '✅ Watermarked (z > 4)') : (zh ? '— 未检测到水印' : '— No watermark detected');
    const p = 0.5 * erfc(z / Math.SQRT2);
    $('t-stats').textContent = zh ? `绿色词 ${G}/${T}（期望 ${(gamma * T).toFixed(1)}）· 单侧 p ≈ ${p.toExponential(1)}`
                                  : `green ${G}/${T} (expected ${(gamma * T).toFixed(1)}) · one-sided p ≈ ${p.toExponential(1)}`;
  }
  function erfc(x) { const t = 1 / (1 + 0.5 * Math.abs(x)); const r = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }

  function initText() {
    $('t-in').value = TS.text;
    $('t-in').addEventListener('input', e => { TS.text = e.target.value; TS.changed = new Set(); detect(); });
    ['t-key', 't-gamma', 't-delta'].forEach(id => $(id).addEventListener('input', () => {
      $('t-gamma-v').textContent = (+$('t-gamma').value).toFixed(2); $('t-delta-v').textContent = (+$('t-delta').value).toFixed(2); detect(); }));
    $('t-wm').onclick = embed; $('t-attack').onclick = attack;
    $('t-reset').onclick = () => { TS.text = DEFAULT; TS.changed = new Set(); $('t-in').value = DEFAULT; detect(); };
    detect();
  }

  // ---------- 2. image ----------
  const N = 256, NB = 32;
  const IS = { orig: null, wm: null, patterns: null, key: 1234, bits: [] };
  function makePatterns() {
    const r = mulberry(IS.key); IS.patterns = [];
    for (let k = 0; k < NB; k++) { const p = new Int8Array(N * N); for (let i = 0; i < p.length; i++) p[i] = r() < 0.5 ? -1 : 1; IS.patterns.push(p); }
  }
  function msgBits(s) { s = (s || '').padEnd(4, ' ').slice(0, 4); const b = []; for (const c of s) { const v = c.charCodeAt(0) & 255; for (let i = 7; i >= 0; i--) b.push((v >> i) & 1); } return b; }
  function bitsMsg(b) { let s = ''; for (let i = 0; i < 4; i++) { let v = 0; for (let j = 0; j < 8; j++) v = v << 1 | b[i * 8 + j]; s += v >= 32 && v < 127 ? String.fromCharCode(v) : '·'; } return s; }

  function defaultImage() {
    const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, N); sky.addColorStop(0, '#1e3a8a'); sky.addColorStop(.55, '#f472b6'); sky.addColorStop(1, '#fbbf24');
    g.fillStyle = sky; g.fillRect(0, 0, N, N);
    g.fillStyle = '#fde68a'; g.beginPath(); g.arc(N * .66, N * .52, 34, 0, 7); g.fill();
    const r = mulberry(7);
    [['#4c1d95', .62, 40], ['#312e81', .72, 30], ['#0f172a', .84, 22]].forEach(([col, base, amp]) => {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, N);
      for (let x = 0; x <= N; x += 8) g.lineTo(x, N * base - amp * Math.abs(Math.sin(x / 37 + base * 9)) - r() * 8);
      g.lineTo(N, N); g.fill(); });
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${r() * .8})`; g.fillRect(r() * N, r() * N * .4, 1.5, 1.5); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.font = '700 18px Inter, sans-serif'; g.fillText('💧 WMCode', 12, N - 14);
    return g.getImageData(0, 0, N, N);
  }
  function fromFile(file) {
    const img = new Image(); img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
      const s = Math.min(img.width, img.height); g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, N, N);
      IS.orig = g.getImageData(0, 0, N, N); embedImg(); }; img.src = URL.createObjectURL(file);
  }
  function put(id, data) { const c = $(id); c.width = c.height = N; c.getContext('2d').putImageData(data, 0, 0); }

  function embedImg() {
    const alpha = +$('i-alpha').value; IS.bits = msgBits($('i-msg').value);
    const o = IS.orig.data, w = new ImageData(N, N), d = w.data, diff = new ImageData(N, N), dd = diff.data;
    const sgn = IS.bits.map(b => b ? 1 : -1), norm = alpha / Math.sqrt(NB);
    let mse = 0;
    for (let i = 0; i < N * N; i++) {
      let s = 0; for (let k = 0; k < NB; k++) s += sgn[k] * IS.patterns[k][i];
      const delta = s * norm;
      for (let c = 0; c < 3; c++) { const v = Math.max(0, Math.min(255, Math.round(o[i * 4 + c] + delta))); d[i * 4 + c] = v; mse += (v - o[i * 4 + c]) ** 2;
        dd[i * 4 + c] = Math.max(0, Math.min(255, 128 + (v - o[i * 4 + c]) * 25)); }
      d[i * 4 + 3] = 255; dd[i * 4 + 3] = 255;
    }
    mse /= N * N * 3; IS.wm = w;
    $('i-psnr').textContent = mse ? (10 * Math.log10(255 * 255 / mse)).toFixed(1) + ' dB' : '∞';
    put('i-orig', IS.orig); put('i-wm', w); put('i-diff', diff);
    attackImg();
  }
  let attackSeq = 0;
  function attackImg() {
    const seq = ++attackSeq;
    const q = +$('a-jpeg').value, sigma = +$('a-noise').value, br = +$('a-bright').value, crop = +$('a-crop').value;
    ['a-jpeg', 'a-noise', 'a-bright', 'a-crop'].forEach(id => $(id + '-v').textContent = $(id).value);
    const a = new ImageData(new Uint8ClampedArray(IS.wm.data), N, N), d = a.data, r = mulberry(99);
    const m = Math.round(N * crop / 200);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4, out = x < m || y < m || x >= N - m || y >= N - m;
      for (let c = 0; c < 3; c++) {
        if (out) { d[i + c] = 40; continue; }
        let v = d[i + c] + br;
        if (sigma) { const u = r() || 1e-9, u2 = r(); v += sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * u2); }
        d[i + c] = v;
      }
    }
    const finish = img => { if (seq !== attackSeq) return; put('i-att', img); decode(img); };
    if (q < 100) {
      const c = document.createElement('canvas'); c.width = c.height = N; c.getContext('2d').putImageData(a, 0, 0);
      const im = new Image(); im.onload = () => { const g = c.getContext('2d'); g.drawImage(im, 0, 0); finish(g.getImageData(0, 0, N, N)); };
      im.src = c.toDataURL('image/jpeg', q / 100);
    } else finish(a);
  }
  function decode(img) {
    const d = img.data, Y = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) Y[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3;
    // high-pass: subtract 3x3 local mean to suppress the host image
    const H = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let s = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < N && xx >= 0 && xx < N) { s += Y[yy * N + xx]; n++; } }
      H[y * N + x] = Y[y * N + x] - s / n;
    }
    const got = [];
    for (let k = 0; k < NB; k++) { let c = 0; const p = IS.patterns[k]; for (let i = 0; i < N * N; i++) c += H[i] * p[i]; got.push(c > 0 ? 1 : 0); }
    let ok = 0; $('i-bits').innerHTML = got.map((b, i) => { const g = b === IS.bits[i]; ok += g; return `<div class="bit ${g ? 'ok' : 'err'}">${b}</div>`; }).join('');
    $('i-acc').textContent = (ok / NB * 100).toFixed(0) + '%';
    $('i-dec').textContent = `"${bitsMsg(got)}"`;
  }
  function initImage() {
    makePatterns(); IS.orig = defaultImage();
    ['i-alpha', 'i-msg'].forEach(id => $(id).addEventListener('input', () => { $('i-alpha-v').textContent = $('i-alpha').value; embedImg(); }));
    ['a-jpeg', 'a-noise', 'a-bright', 'a-crop'].forEach(id => $(id).addEventListener('input', attackImg));
    $('i-file').addEventListener('change', e => e.target.files[0] && fromFile(e.target.files[0]));
    embedImg();
  }

  // ---------- 3. p-value / FPR binomial significance calculator ----------
  function lgamma(z) {
    const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
    z -= 1; let x = c[0];
    for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function binomTail(L, k) {
    if (k <= 0) return 1;
    if (k > L) return 0;
    const lgL = lgamma(L + 1) - L * Math.LN2;
    let maxLog = -Infinity;
    const logs = [];
    for (let i = k; i <= L; i++) {
      const lp = lgL - lgamma(i + 1) - lgamma(L - i + 1);
      logs.push(lp);
      if (lp > maxLog) maxLog = lp;
    }
    let sum = 0;
    for (let i = 0; i < logs.length; i++) sum += Math.exp(logs[i] - maxLog);
    return Math.min(1, Math.exp(maxLog + Math.log(sum)));
  }
  function findThreshold(L, alpha) {
    for (let tau = Math.ceil(L / 2); tau <= L; tau++) {
      if (binomTail(L, tau) <= alpha) return tau;
    }
    return L + 1;
  }
  function fmtP(p) {
    if (p === 0) return '< 1e-300';
    if (p >= 0.01) return p.toFixed(4);
    return p.toExponential(2);
  }
  function updateStats() {
    const elL = $('s-L'); if (!elL) return;
    let L = Math.max(8, Math.min(1024, Math.round(+elL.value || 32)));
    const elK = $('s-k');
    elK.max = L;
    let k = Math.max(0, Math.min(L, Math.round(+elK.value)));
    $('s-k-v').textContent = `${k}/${L}`;
    const targetFpr = +$('s-fpr').value || 1e-4;
    const N = Math.max(1, Math.round(+$('s-N').value || 1));
    const effAlpha = targetFpr / N;
    const p = binomTail(L, k);
    const tau = findThreshold(L, effAlpha);
    const exactAtTau = tau <= L ? binomTail(L, tau) : 0;
    const zh = document.documentElement.lang.startsWith('zh');
    $('s-p').textContent = fmtP(p);
    $('s-tau').textContent = tau <= L ? `${tau} / ${L}` : (zh ? '超出范围' : 'N/A');
    $('s-minacc').textContent = tau <= L ? `${(tau / L * 100).toFixed(1)}%` : '–';
    $('s-curacc').textContent = `${(k / L * 100).toFixed(1)}%`;
    $('s-bar').style.width = `${(k / L * 100).toFixed(1)}%`;
    $('s-thr-mark').style.left = `${Math.min(100, (tau / L * 100)).toFixed(1)}%`;
    const pass = tau <= L && k >= tau;
    $('s-exact-fpr').textContent = tau <= L
      ? (zh ? `阈值 τ=${tau} 对应精确 FPR = ${fmtP(exactAtTau)}${N > 1 ? `（Bonferroni N=${N}）` : ''}`
            : `Exact FPR at τ=${tau}: ${fmtP(exactAtTau)}${N > 1 ? ` (Bonferroni N=${N})` : ''}`)
      : (zh ? 'L 过短，无法达到该目标 FPR' : 'L is too short for this target FPR');
    $('s-verdict').className = pass ? 'verdict-ok' : 'verdict-no';
    $('s-verdict').textContent = pass
      ? (zh ? '✅ 显著通过 (p ≤ α)' : '✅ Significant (p ≤ α)')
      : (zh ? '— 未达显著阈值' : '— Below threshold');
    document.querySelectorAll('[data-sl]').forEach(b => b.classList.toggle('on', +b.dataset.sl === L));
  }
  function initStats() {
    if (!$('s-L')) return;
    $('s-L').addEventListener('input', () => {
      const L = Math.max(8, Math.min(1024, Math.round(+$('s-L').value || 32)));
      const kEl = $('s-k');
      kEl.max = L;
      if (+kEl.value > L) kEl.value = L;
      updateStats();
    });
    ['s-k', 's-fpr', 's-N'].forEach(id => $(id).addEventListener('input', updateStats));
    document.querySelectorAll('[data-sl]').forEach(b => b.onclick = () => {
      const L = +b.dataset.sl;
      $('s-L').value = L;
      $('s-k').max = L;
      $('s-k').value = findThreshold(L, (+$('s-fpr').value || 1e-4) / Math.max(1, +$('s-N').value || 1));
      updateStats();
    });
    $('s-copy-tex').onclick = () => {
      const L = Math.max(8, Math.min(1024, Math.round(+$('s-L').value || 32)));
      const k = Math.max(0, Math.min(L, Math.round(+$('s-k').value)));
      const tex = `p = \\sum_{i=${k}}^{${L}} \\binom{${L}}{i} 0.5^{${L}} = ${fmtP(binomTail(L, k))}`;
      navigator.clipboard?.writeText(tex).then(() => window.toast && window.toast('✓ ' + (document.documentElement.lang.startsWith('zh') ? '已复制 LaTeX 公式' : 'LaTeX formula copied')), () => {});
    };
    updateStats();
  }

  function init() {
    initText();
    initStats();
    let imgReady = false;
    document.querySelectorAll('.lab-tabs button').forEach(b => b.onclick = () => {
      document.querySelectorAll('.lab-tabs button').forEach(x => x.classList.toggle('active', x === b));
      $('lab-text').classList.toggle('hidden', b.dataset.lab !== 'text');
      $('lab-image').classList.toggle('hidden', b.dataset.lab !== 'image');
      $('lab-stats').classList.toggle('hidden', b.dataset.lab !== 'stats');
      if (b.dataset.lab === 'image' && !imgReady) { imgReady = true; initImage(); }
      if (b.dataset.lab === 'stats') updateStats();
    });
  }
  return { init, detect, updateStats };
})();
