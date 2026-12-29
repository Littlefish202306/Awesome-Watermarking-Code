/* Awesome Watermarking with Code - static site (no build step). */
const REPO = document.querySelector('meta[name="repo"]')?.content || '';
const S = { tab: 'curated', lang: localStorage.getItem('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'),
            q: '', cat: '', type: '', year: '', sort: 'year', official: false, tag: '' };
let DATA = { papers: [], categories: {} }, TRACKED = { papers: [] };

const T = {
  en: { subtitle: 'Watermarking papers with open-source code — curated for reproducibility, auto-tracked weekly.',
        tabCurated: 'Curated', tabTracked: 'Latest (auto-tracked)', sortYear: 'Newest first', sortStars: 'Most stars',
        sortTitle: 'Title A–Z', officialOnly: 'Official code only', allCat: 'All modalities', allType: 'All method types',
        allYear: 'All years', search: 'Search title, author, tag, repo…', results: n => `${n} paper(s)`,
        total: 'Total', unofficial: 'unofficial', archived: 'archived', paper: 'Paper', code: 'Code', weights: 'Weights',
        pending: 'Auto-discovered, not yet curated — category is a keyword guess.',
        footer: 'Data lives in <code>data/papers/*.yaml</code>. Missing a paper? Open an issue or PR.', updated: 'Last updated' },
  zh: { subtitle: '开源代码的水印论文合集 —— 面向复现，每周自动追踪最新工作。',
        tabCurated: '精选论文', tabTracked: '最新论文（自动追踪）', sortYear: '最新优先', sortStars: 'Star 最多',
        sortTitle: '标题 A–Z', officialOnly: '仅官方代码', allCat: '全部模态', allType: '全部方法类型',
        allYear: '全部年份', search: '搜索标题、作者、标签、仓库…', results: n => `共 ${n} 篇`,
        total: '总计', unofficial: '非官方', archived: '已归档', paper: '论文', code: '代码', weights: '权重',
        pending: '自动发现、尚未人工审核 —— 类别为关键词推断。',
        footer: '数据位于 <code>data/papers/*.yaml</code>。缺少论文？欢迎提交 Issue 或 PR。', updated: '更新于' },
};
const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catName = k => (DATA.categories[k] ? `${DATA.categories[k].icon} ${DATA.categories[k][S.lang]}` : k);

function current() { return S.tab === 'curated' ? DATA.papers : TRACKED.papers.map(p => ({ ...p, year: +p.date.slice(0, 4), type: '' })); }

function fillSelect(el, label, values, val) {
  el.innerHTML = `<option value="">${label}</option>` + values.map(([v, n]) => `<option value="${esc(v)}" ${v == val ? 'selected' : ''}>${esc(n)}</option>`).join('');
}

function renderControls() {
  document.querySelectorAll('[data-i18n]').forEach(e => { e.innerHTML = t(e.dataset.i18n); });
  $('#q').placeholder = t('search');
  $('#lang').textContent = S.lang === 'en' ? '中文' : 'English';
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'zh-CN';
  const ps = current();
  fillSelect($('#fcat'), t('allCat'), Object.keys(DATA.categories).filter(k => ps.some(p => p.category === k)).map(k => [k, catName(k)]), S.cat);
  const types = [...new Set(ps.filter(p => !S.cat || p.category === S.cat).map(p => p.type).filter(Boolean))].sort();
  $('#ftype').style.display = S.tab === 'curated' ? '' : 'none';
  $('#official').parentElement.style.display = S.tab === 'curated' ? '' : 'none';
  fillSelect($('#ftype'), t('allType'), types.map(x => [x, x]), S.type);
  const years = [...new Set(ps.map(p => p.year))].sort((a, b) => b - a);
  fillSelect($('#fyear'), t('allYear'), years.map(y => [y, y]), S.year);
  // stats
  const counts = {}; ps.forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
  $('#stats').innerHTML = `<div class="stat ${S.cat ? '' : 'on'}" data-cat=""><b>${ps.length}</b><span>${t('total')}</span></div>` +
    Object.keys(DATA.categories).filter(k => counts[k]).map(k =>
      `<div class="stat ${S.cat === k ? 'on' : ''}" data-cat="${k}"><b>${counts[k]}</b><span>${esc(catName(k))}</span></div>`).join('');
  document.querySelectorAll('.stat').forEach(e => e.onclick = () => { S.cat = e.dataset.cat; S.type = ''; update(); });
  $('#updated').textContent = `${t('updated')}: ${S.tab === 'curated' ? DATA.updated : TRACKED.updated}`;
}

function filtered() {
  const q = S.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let ps = current().filter(p =>
    (!S.cat || p.category === S.cat) && (!S.type || p.type === S.type) && (!S.year || p.year == S.year) &&
    (!S.official || p.official !== false) && (!S.tag || (p.tags || []).includes(S.tag)));
  if (q.length) ps = ps.filter(p => {
    const hay = [p.title, p.venue, p.type, p.framework, p.note, p.repo, p.code, p.arxiv,
                 ...(p.tags || []), ...(Array.isArray(p.authors) ? p.authors : [p.authors])].join(' ').toLowerCase();
    return q.every(w => hay.includes(w));
  });
  const by = { year: (a, b) => (b.date || String(b.year)).localeCompare(a.date || String(a.year)) || a.title.localeCompare(b.title),
               stars: (a, b) => (b.stars ?? -1) - (a.stars ?? -1), title: (a, b) => a.title.localeCompare(b.title) };
  return ps.sort(by[S.sort]);
}

function card(p) {
  const authors = Array.isArray(p.authors) ? (p.authors.slice(0, 4).join(', ') + (p.authors.length > 4 ? ' et al.' : '')) : (p.authors || '');
  const paperUrl = p.paper || (p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : '');
  const tags = (p.tags || []).map(x => `<span class="tag chip ${S.tag === x ? 'on' : ''}" data-tag="${esc(x)}">${esc(x)}</span>`).join('');
  return `<article class="card">
    <div class="top"><h3>${paperUrl ? `<a href="${esc(paperUrl)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
      ${p.stars != null ? `<span class="stars">★ ${p.stars.toLocaleString()}</span>` : ''}</div>
    <div class="meta">${[p.venue && `<b>${esc(p.venue)} ${p.year}</b>`, !p.venue && (p.date || p.year), esc(authors)].filter(Boolean).join(' · ')}</div>
    <div class="links">
      <span class="badge">${esc(catName(p.category))}</span>
      ${p.type ? `<span class="badge">${esc(p.type)}</span>` : ''}
      <a href="${esc(p.code)}" target="_blank" rel="noopener">💻 ${esc(p.repo || t('code'))}</a>
      ${p.official === false ? `<span class="badge warn">${t('unofficial')}</span>` : ''}
      ${p.archived ? `<span class="badge warn">${t('archived')}</span>` : ''}
      ${p.weights ? `<a href="${esc(p.weights)}" target="_blank" rel="noopener">🧩 ${t('weights')}</a>` : ''}
      ${p.framework ? `<span class="muted">${esc(p.framework)}</span>` : ''}
      ${p.license ? `<span class="muted">${esc(p.license)}</span>` : ''}
    </div>
    ${tags ? `<div class="tags">${tags}</div>` : ''}
    ${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}
  </article>`;
}

function renderList() {
  const ps = filtered();
  $('#count').innerHTML = t('results')(ps.length) + (S.tab === 'tracked' ? ` · <span class="muted">${t('pending')}</span>` : '');
  $('#chips').innerHTML = S.tag ? `<span class="chip on" id="clear-tag">#${esc(S.tag)} ✕</span>` : '';
  $('#list').innerHTML = ps.map(card).join('');
  document.querySelectorAll('[data-tag]').forEach(e => e.onclick = () => { S.tag = S.tag === e.dataset.tag ? '' : e.dataset.tag; renderList(); });
  const c = $('#clear-tag'); if (c) c.onclick = () => { S.tag = ''; renderList(); };
}

function update() { renderControls(); renderList(); writeHash(); }
function writeHash() {
  const h = new URLSearchParams(); ['tab', 'q', 'cat', 'type', 'year', 'sort', 'tag'].forEach(k => S[k] && h.set(k, S[k]));
  history.replaceState(null, '', '#' + h.toString());
}
function readHash() { new URLSearchParams(location.hash.slice(1)).forEach((v, k) => { if (k in S) S[k] = v; }); }

async function init() {
  readHash();
  [DATA, TRACKED] = await Promise.all(['data/papers.json', 'data/tracked.json'].map(u => fetch(u).then(r => r.json())));
  const repo = DATA.repo && !DATA.repo.startsWith('YOUR_GITHUB_ID') ? `https://github.com/${DATA.repo}`
    : (location.hostname.endsWith('github.io') ? `https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}` : 'https://github.com');
  $('#gh').href = repo;
  $('#q').value = S.q;
  $('#sort').value = S.sort;
  $('#q').oninput = e => { S.q = e.target.value; renderList(); writeHash(); };
  $('#fcat').onchange = e => { S.cat = e.target.value; S.type = ''; update(); };
  $('#ftype').onchange = e => { S.type = e.target.value; update(); };
  $('#fyear').onchange = e => { S.year = e.target.value; update(); };
  $('#sort').onchange = e => { S.sort = e.target.value; update(); };
  $('#official').onchange = e => { S.official = e.target.checked; update(); };
  $('#lang').onclick = () => { S.lang = S.lang === 'en' ? 'zh' : 'en'; localStorage.setItem('lang', S.lang); update(); };
  document.querySelectorAll('#tabs button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === S.tab);
    b.onclick = () => { S.tab = b.dataset.tab; S.type = ''; S.year = ''; S.cat = '';
      document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('active', x === b)); update(); };
  });
  update();
}
init();
