/* Dedicated conference page with official website scenic hero banner & indexed papers. */
const VSTATE = {
  lang: localStorage.getItem('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'),
  q: '', cat: '', year: '', sort: 'year',
};
const PALETTE = { llm_text: '#22d3ee', image: '#818cf8', generative: '#e879f9', audio: '#34d399', video: '#fbbf24', '3d': '#fb7185', model_data: '#60a5fa', other: '#94a3b8' };
const AREA_COLOR = { ml: '#818cf8', cv: '#22d3ee', nlp: '#34d399', sec: '#fb7185', mm: '#fbbf24' };
const AREA_ICON = { ml: 'generative', cv: 'image', nlp: 'llm_text', sec: 'model_data', mm: 'audio' };

const VI = {
  en: {
    backRadar: 'Deadlines', backHome: 'Back to Main Site', allPapers: 'All Papers', hallOfFame: 'Hall of Fame',
    switchLbl: 'Jump to another conference', indexedEyebrow: 'Indexed Watermarking Papers',
    sortYear: 'Newest first', sortStars: 'Most stars', sortTitle: 'Title A–Z',
    searchPh: 'Filter title, author, tag, repo…', allCat: 'All modalities', allYear: 'All years',
    site: 'Official Website', ics: 'Add Deadline (.ics)', allSite: 'Browse Full Repo',
    stPapers: 'Indexed papers', stRepos: 'Code repos', stStars: 'GitHub stars', stMods: 'Modalities',
    nextUp: 'Next submission deadline', closesIn: 'Closes in', abs: 'Abstract', full: 'Full paper',
    tba: 'Next cycle TBA', est: m => `Estimated ~${m}`,
    domestic: 'China', officialBanner: 'Scenic backdrop from official conference website',
    hostBanner: 'Scenic backdrop of conference host city',
    count: n => `${n} indexed paper${n === 1 ? '' : 's'}`,
    heading: (name, n) => `${name} · ${n} Watermarking Paper${n === 1 ? '' : 's'} Indexed`,
    empty: 'No watermarking papers indexed for this conference yet.',
    emptyPr: 'Submit a paper via GitHub PR',
    code: 'Code', paper: 'Paper', weights: 'Weights', weightsCn: 'ModelScope', demoLbl: 'Demo', bib: 'BibTeX',
    copied: 'BibTeX copied', unofficial: 'unofficial', archived: 'archived', activeLbl: 'active',
    footer: 'Dedicated conference view · synced with curated watermarking papers.',
    sitePv: 'Views', siteUv: 'Visitors',
  },
  zh: {
    backRadar: '返回会议雷达', backHome: '返回主站', allPapers: '全部论文', hallOfFame: '学者名人堂',
    switchLbl: '快速切换其他会议', indexedEyebrow: '本站已收录水印论文',
    sortYear: '最新优先', sortStars: 'Star 最多', sortTitle: '标题 A–Z',
    searchPh: '在当前会议中搜索标题、作者、标签…', allCat: '全部模态', allYear: '全部年份',
    site: '访问会议官网', ics: '加入截稿日历 (.ics)', allSite: '返回全部论文库',
    stPapers: '本站收录论文', stRepos: '开源代码仓库', stStars: '累计 GitHub Star', stMods: '覆盖模态',
    nextUp: '最近截稿倒计时', closesIn: '距截稿', abs: '摘要截稿', full: '全文截稿',
    tba: '下一届截稿时间待公布', est: m => `预计 ~${m} 截稿`,
    domestic: '国内会议', officialBanner: '背景风景图采自会议官网',
    hostBanner: '背景风景图采自会议举办地官方宣传图',
    count: n => `共 ${n} 篇已收录论文`,
    heading: (name, n) => `${name} · 本站已收录 ${n} 篇水印论文`,
    empty: '本站暂未收录该会议的开源水印论文。',
    emptyPr: '欢迎通过 GitHub PR 补充论文',
    code: '代码', paper: '论文', weights: '权重', weightsCn: '魔搭权重', demoLbl: '在线试玩', bib: 'BibTeX',
    copied: '已复制 BibTeX', unofficial: '非官方', archived: '已归档', activeLbl: '活跃',
    footer: '独立会议专题页 · 与主站精选水印论文库实时同步。',
    sitePv: '总访问', siteUv: '访客',
  },
};

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (name, cls = 'i') => `<svg class="${cls}"><use href="#i-${name}"/></svg>`;
const t = k => VI[VSTATE.lang][k];
const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);
const pad = n => String(n).padStart(2, '0');
const shift = (iso, h) => { const d = new Date(Date.parse(iso) + h * 3600e3); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`; };
const aoe = iso => shift(iso, -12), bj = iso => shift(iso, 8);
const left = iso => { let s = Math.max(0, Math.floor((Date.parse(iso) - Date.now()) / 1000)); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); return { d, h, m, s: s - m * 60 }; };
const isRecent = iso => iso ? (Date.now() - Date.parse(iso)) < 540 * 864e5 : false;
const starHtml = n => n == null ? '' : `<span class="stars">${ic('star')}${fmt(n)}</span>`;
const ccfBadge = c => `<span class="ccf ccf-${(c || 'N').toLowerCase()}">${c && c !== 'N' ? 'CCF ' + c : 'CCF –'}</span>`;

let DATA = { papers: [], categories: {} }, CONF = { venues: [], areas: {} }, VENUE = null, VPAPERS = [];

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.add('hidden'), 1800); }
function openModal(html) { $('#modal-body').innerHTML = html; $('#modal').classList.remove('hidden'); }
function closeModal() { $('#modal').classList.add('hidden'); $('#modal-body').innerHTML = ''; }
function catLabel(k) { return DATA.categories[k] ? DATA.categories[k][VSTATE.lang].replace(/\s*[（(].*$/, '') : k; }
function areaName(a) { return (CONF.areas[a] || {})[VSTATE.lang] || a; }

function bibtex(p) {
  const authors = Array.isArray(p.authors) ? p.authors : String(p.authors || '').replace(/ et al\.$/, '').split(/,\s*/);
  const last = (authors[0] || 'anon').split(' ').pop().toLowerCase().replace(/[^a-z]/g, '');
  const word = p.title.toLowerCase().replace(/[^a-z ]/g, '').split(' ').find(w => w.length > 3) || 'paper';
  const conf = p.venue && !/^(arxiv|tool)$/i.test(p.venue);
  const more = (Array.isArray(p.authors) && p.authors.length >= 6) || /et al/.test(p.authors || '');
  return [`@${conf ? 'inproceedings' : 'article'}{${last}${p.year}${word},`, `  title={${p.title}},`, `  author={${authors.join(' and ')}${more ? ' and others' : ''}},`,
    conf ? `  booktitle={${p.venue}},` : `  journal={arXiv preprint arXiv:${p.arxiv || ''}},`, `  year={${p.year}}`, '}'].join('\n');
}

function downloadIcs(v) {
  const n = v.next; if (!n) return;
  const stamp = iso => iso.replace(/[-:]/g, '').replace('.000', '');
  const ev = [];
  const add = (iso, label) => ev.push(['BEGIN:VEVENT', `UID:${v.title}-${n.year}-${label}@wmcode`, `DTSTAMP:${stamp(new Date().toISOString().slice(0, 19) + 'Z')}`,
    `DTSTART:${stamp(iso)}`, `DTEND:${stamp(iso)}`, `SUMMARY:${v.title} ${n.year} ${label} deadline`, `URL:${n.link || v.link || ''}`,
    `DESCRIPTION:${v.description} — AoE ${aoe(iso)} / Beijing ${bj(iso)}`, 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', `DESCRIPTION:${v.title} deadline in 3 days`, 'END:VALARM', 'END:VEVENT'].join('\r\n'));
  const cyc = v.confs.find(c => c.year === n.year);
  (cyc ? cyc.timeline : []).forEach(e => { if (e.abstract_deadline && Date.parse(e.abstract_deadline) > Date.now()) add(e.abstract_deadline, 'abstract'); if (e.deadline && Date.parse(e.deadline) > Date.now()) add(e.deadline, 'paper'); });
  const blob = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//WMCode//Deadlines//EN', ...ev, 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${v.title.replace(/\W+/g, '_')}_${n.year}.ics`; a.click();
}

function resolveVenue(param) {
  const q = (param || '').trim().toLowerCase();
  if (!q) return CONF.venues.find(v => v.wm_count > 0) || CONF.venues[0];
  return CONF.venues.find(v =>
    v.title.toLowerCase() === q ||
    (v.slug || '').toLowerCase() === q ||
    (v.venues || []).some(alias => alias.toLowerCase() === q)
  ) || CONF.venues.find(v => v.title.toLowerCase().includes(q)) || CONF.venues[0];
}

function matchVenuePapers(v) {
  const aliases = new Set([v.title, ...(v.venues || [])].map(s => s.toLowerCase()));
  return DATA.papers.filter(p => aliases.has(String(p.venue || '').toLowerCase()));
}

function renderI18n() {
  document.querySelectorAll('[data-vi]').forEach(el => {
    const val = t(el.dataset.vi);
    if (typeof val === 'string') el.textContent = val;
  });
  $('#vq').placeholder = t('searchPh');
  $('#lang').textContent = VSTATE.lang === 'en' ? '中文' : 'EN';
  document.documentElement.lang = VSTATE.lang === 'en' ? 'en' : 'zh-CN';
}

function renderHero() {
  const v = VENUE;
  if (!v) return;
  const color = AREA_COLOR[v.area] || '#818cf8';
  $('#venue-hero').style.setProperty('--cc', color);
  document.title = `${v.title} · WMCode · ${VSTATE.lang === 'zh' ? '会议水印论文专题' : 'Watermarking Papers'}`;

  const bg = $('#venue-bg');
  if (v.banner) {
    bg.style.backgroundImage = `url("${v.banner}")`;
    bg.classList.add('has-img');
  } else {
    bg.style.backgroundImage = '';
    bg.classList.remove('has-img');
  }

  $('#venue-badges').innerHTML = [
    ccfBadge(v.ccf),
    `<span class="atag" style="--cc:${color}">${ic(AREA_ICON[v.area] || 'other')}${esc(areaName(v.area))}</span>`,
    v.domestic ? `<span class="atag cn">${t('domestic')}</span>` : '',
  ].join('');

  const latestConf = v.next || (v.confs && v.confs[v.confs.length - 1]);
  $('#venue-title').innerHTML = `${esc(v.title)}${latestConf && latestConf.year ? ` <span class="venue-yr">${latestConf.year}</span>` : ''}`;
  $('#venue-desc').textContent = v.description || '';

  const recentConfs = (v.confs || []).slice(-3).reverse();
  $('#venue-editions').innerHTML = recentConfs.map(c =>
    `<a class="ed-pill" href="${esc(c.link || v.link || '#')}" target="_blank" rel="noopener"><b>${c.year}</b>${c.place ? `<span>${ic('pin')}${esc(c.place)}</span>` : ''}${c.date ? `<span class="ed-date">${ic('cal')}${esc(c.date)}</span>` : ''}</a>`
  ).join('');

  const officialLink = (v.next && v.next.link) || v.link || '';
  $('#venue-cta').innerHTML = [
    officialLink ? `<a class="btn sm" href="${esc(officialLink)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('site')}</span></a>` : '',
    v.next ? `<button class="btn ghost sm" id="v-ics">${ic('cal')}<span>${t('ics')}</span></button>` : '',
    `<a class="btn ghost sm" href="index.html#papers">${ic('paper')}<span>${t('allSite')}</span></a>`,
  ].join('');
  const icsBtn = $('#v-ics');
  if (icsBtn) icsBtn.onclick = () => downloadIcs(v);

  const cdBox = $('#venue-cd-box');
  if (v.next) {
    const l = left(v.next.utc);
    cdBox.classList.remove('hidden');
    cdBox.innerHTML = `<div class="vcd-lbl">${ic('clock')}<span>${t('nextUp')} · ${v.next.year} ${t(v.next.kind === 'abstract_deadline' ? 'abs' : 'full')}</span></div>
      <div class="cd" data-cd="${v.next.utc}"><div><b>${l.d}</b><span>${VSTATE.lang === 'zh' ? '天' : 'days'}</span></div><div><b>${pad(l.h)}</b><span>${VSTATE.lang === 'zh' ? '时' : 'hrs'}</span></div><div><b>${pad(l.m)}</b><span>${VSTATE.lang === 'zh' ? '分' : 'min'}</span></div><div><b>${pad(l.s)}</b><span>${VSTATE.lang === 'zh' ? '秒' : 'sec'}</span></div></div>
      <div class="vcd-times"><span>${aoe(v.next.utc)} <em>AoE</em></span><span>${bj(v.next.utc)} <em>${VSTATE.lang === 'zh' ? '北京' : 'BJT'}</em></span></div>`;
  } else {
    cdBox.classList.remove('hidden');
    cdBox.innerHTML = `<div class="vcd-lbl">${ic('clock')}<span>${t('tba')}</span></div>
      <div class="vcd-est">${v.estimate ? t('est')(v.estimate) : esc((v.typical || {})[VSTATE.lang] || '')}</div>`;
  }

  const repos = new Set(VPAPERS.map(p => p.repo).filter(Boolean));
  const stars = [...repos].reduce((acc, slug) => {
    const item = VPAPERS.find(p => p.repo === slug);
    return acc + (item && item.stars ? item.stars : 0);
  }, 0);
  const mods = new Set(VPAPERS.map(p => p.category));
  $('#venue-stats').innerHTML = [
    [VPAPERS.length, t('stPapers')],
    [repos.size, t('stRepos')],
    [fmt(stars), t('stStars')],
    [mods.size, t('stMods')],
  ].map(([num, lbl]) => `<div class="vstat"><b>${num}</b><span>${lbl}</span></div>`).join('');

  $('#venue-credit').innerHTML = v.banner
    ? `<a href="${esc(v.banner_source || officialLink || '#')}" target="_blank" rel="noopener">${v.banner_origin === 'official' ? t('officialBanner') : t('hostBanner')} ↗</a>`
    : '';
}

function renderSwitcher() {
  const sorted = [...CONF.venues].sort((a, b) => (b.wm_count - a.wm_count) || a.title.localeCompare(b.title));
  $('#venue-switch').innerHTML = sorted.map(v => {
    const active = v.title === VENUE.title;
    return `<a class="vsw-pill ${active ? 'on' : ''} ${v.wm_count ? '' : 'zero'}" href="venue.html?v=${encodeURIComponent(v.title)}"><span>${esc(v.title)}</span><b>${v.wm_count}</b></a>`;
  }).join('');
}

function renderControls() {
  const cats = Object.keys(DATA.categories || {}).filter(k => VPAPERS.some(p => p.category === k));
  $('#vcats').innerHTML = `<button class="fchip ${VSTATE.cat ? '' : 'on'}" data-vc="">${t('allCat')} <b>${VPAPERS.length}</b></button>` +
    cats.map(k => `<button class="fchip ${VSTATE.cat === k ? 'on' : ''}" style="--cc:${PALETTE[k]}" data-vc="${k}">${ic(k)}${esc(catLabel(k))} <b>${VPAPERS.filter(p => p.category === k).length}</b></button>`).join('');
  document.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => { VSTATE.cat = b.dataset.vc; renderControls(); renderPapers(); });

  const years = [...new Set(VPAPERS.map(p => p.year))].sort((a, b) => b - a);
  $('#vyear').innerHTML = `<option value="">${t('allYear')}</option>` + years.map(y => `<option value="${y}" ${String(y) === String(VSTATE.year) ? 'selected' : ''}>${y}</option>`).join('');
  $('#vp-heading').textContent = t('heading')(VENUE.title, VPAPERS.length);
}

let FILTERED = [];
function renderPapers() {
  const q = VSTATE.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let ps = VPAPERS.filter(p => (!VSTATE.cat || p.category === VSTATE.cat) && (!VSTATE.year || String(p.year) === String(VSTATE.year)));
  if (q.length) ps = ps.filter(p => {
    const hay = [p.title, p.venue, p.type, p.framework, p.note, p.repo, p.arxiv, ...(p.tags || []), ...(Array.isArray(p.authors) ? p.authors : [p.authors])].join(' ').toLowerCase();
    return q.every(w => hay.includes(w));
  });
  const by = {
    year: (a, b) => (b.year - a.year) || ((b.stars ?? -1) - (a.stars ?? -1)),
    stars: (a, b) => (b.stars ?? -1) - (a.stars ?? -1),
    title: (a, b) => a.title.localeCompare(b.title),
  };
  FILTERED = ps.sort(by[VSTATE.sort]);
  $('#vcount').textContent = t('count')(FILTERED.length);

  if (!FILTERED.length) {
    const repoUrl = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}` : 'https://github.com/Littlefish202306/Awesome-Watermarking-Code';
    $('#vlist').innerHTML = `<div class="empty"><span>${t('empty')}</span> <a class="btn sm ghost" href="${esc(repoUrl)}" target="_blank" rel="noopener">${t('emptyPr')} ↗</a></div>`;
    return;
  }

  $('#vlist').innerHTML = FILTERED.map((p, i) => {
    const authors = Array.isArray(p.authors) ? (p.authors.slice(0, 3).join(', ') + (p.authors.length > 3 ? ' et al.' : '')) : (p.authors || '');
    const paperUrl = p.paper || (p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : '');
    const tags = (p.tags || []).slice(0, 5).map(x => `<span class="tag">#${esc(x)}</span>`).join('');
    const lic = p.license && !/^(NOASSERTION|Other)$/i.test(p.license) ? p.license : '';
    const pushed = p.pushed_at ? String(p.pushed_at).slice(0, 7) : '';
    return `<article class="card spot" style="--cc:${PALETTE[p.category]}">
      <div class="head"><span class="cat-l">${ic(p.category)}${esc(catLabel(p.category))}</span>${starHtml(p.stars)}</div>
      <h3>${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
      <div class="meta"><span class="venue">${esc(p.venue)} ${p.year}</span> · ${esc(authors)}</div>
      <div class="badges">${p.type ? `<span class="badge">${esc(p.type)}</span>` : ''}
        ${p.official === false ? `<span class="badge warn">${t('unofficial')}</span>` : ''}${p.archived ? `<span class="badge warn">${t('archived')}</span>` : ''}
        ${p.framework ? `<span class="badge">${esc(p.framework)}</span>` : ''}
        ${lic ? `<span class="badge repro">${esc(lic)}</span>` : ''}
        ${pushed ? `<span class="badge repro ${isRecent(p.pushed_at) ? 'live' : ''}">${t('activeLbl')} ${esc(pushed)}</span>` : ''}</div>
      ${tags ? `<div class="tags">${tags}</div>` : ''}
      ${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}
      <div class="actions sc-actions">
        <a class="code" href="${esc(p.code)}" target="_blank" rel="noopener" title="${esc(p.repo || '')}">${ic('github')}<span>${esc(p.repo || t('code'))}</span></a>
        ${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${ic('paper')}${t('paper')}</a>` : ''}
        ${p.weights ? `<a href="${esc(p.weights)}" target="_blank" rel="noopener">${ic('weights')}${t('weights')}</a>` : ''}
        ${p.weights_cn ? `<a href="${esc(p.weights_cn)}" target="_blank" rel="noopener">${ic('weights')}${t('weightsCn')}</a>` : ''}
        ${p.demo ? `<a class="scholar-btn" href="${esc(p.demo)}" target="_blank" rel="noopener">${ic('play')}${t('demoLbl')}</a>` : ''}
        <button data-vbib="${i}">${ic('quote')}${t('bib')}</button>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-vbib]').forEach(b => b.onclick = () => {
    const text = bibtex(FILTERED[+b.dataset.vbib]);
    navigator.clipboard?.writeText(text).then(() => toast('✓ ' + t('copied')), () => {});
    openModal(`<pre>${esc(text)}</pre>`);
  });
}

function tick() {
  document.querySelectorAll('[data-cd]').forEach(el => {
    const l = left(el.dataset.cd), bs = el.querySelectorAll('b');
    if (bs.length === 4) { bs[0].textContent = l.d; bs[1].textContent = pad(l.h); bs[2].textContent = pad(l.m); bs[3].textContent = pad(l.s); }
  });
}
setInterval(tick, 1000);

function renderAll() {
  renderI18n();
  renderHero();
  renderSwitcher();
  renderControls();
  renderPapers();
}

async function init() {
  const get = u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  [DATA, CONF] = await Promise.all(['data/papers.json', 'data/conferences.json'].map(get));
  DATA.papers = DATA.papers || [];
  DATA.categories = DATA.categories || {};
  CONF.venues = CONF.venues || [];
  const repo = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}` : 'https://github.com/Littlefish202306/Awesome-Watermarking-Code';
  $('#gh').href = repo; $('#gh2').href = repo;

  const params = new URLSearchParams(location.search);
  VENUE = resolveVenue(params.get('v') || params.get('venue') || location.hash.slice(1));
  VPAPERS = VENUE ? matchVenuePapers(VENUE) : [];

  $('#vq').oninput = e => { VSTATE.q = e.target.value; renderPapers(); };
  $('#vyear').onchange = e => { VSTATE.year = e.target.value; renderPapers(); };
  $('#vsort').onchange = e => { VSTATE.sort = e.target.value; renderPapers(); };
  $('#lang').onclick = () => { VSTATE.lang = VSTATE.lang === 'en' ? 'zh' : 'en'; localStorage.setItem('lang', VSTATE.lang); renderAll(); };
  $('#modal-close').onclick = closeModal;
  $('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  renderAll();
}
init();
