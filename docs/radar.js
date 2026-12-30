/* Deadline radar + reading roadmap. Relies on helpers from app.js ($, esc, ic, S, T, PALETTE, t, fmt, starHtml). */
Object.assign(T.en, {
  navRadar: 'Deadlines', navRoadmap: 'Roadmap', tickerLbl: 'Next deadlines',
  radarE: 'Deadline radar', radarT: 'Where & when to submit',
  radarD: 'Conferences that publish watermarking work — picked from the venues of the curated papers, plus key Chinese venues. Live countdown in AoE and Beijing time.',
  rOpen: 'Open now', rAll: 'All', rCN: 'China', rWm: 'Only venues with watermark papers here', rAllArea: 'All areas',
  abs: 'Abstract', full: 'Paper', aoe: 'AoE', bj: 'Beijing', days: 'd', site: 'Website', ics: 'Calendar', papersHere: n => `${n} watermark paper${n > 1 ? 's' : ''} here`,
  seePapers: 'See papers', noPapers: 'No watermark papers here yet', tba: 'Next cycle not announced', est: m => `Estimated ~${m} (from last cycle)`,
  confDate: 'Conference', nextUp: 'Next up', closesIn: 'closes in', domestic: 'China',
  note: (d, src) => `Synced weekly from <a href="${src}" target="_blank" rel="noopener">ccf-deadlines</a> (last sync ${d}) plus local additions. CCF ranks follow ccf-deadlines. Always confirm on the official call for papers.`,
  rmE: 'Reading roadmap', rmT: 'New to a sub-field? Start here',
  rmD: 'A hand-picked reading order for each direction — foundations first, then core ideas, attacks and the toolkit to reproduce them.',
  prereq: 'Prerequisites', stage: { foundation: 'Foundation', core: 'Core', advanced: 'Advanced', attack: 'Attack', benchmark: 'Benchmark', toolkit: 'Toolkit' },
});
Object.assign(T.zh, {
  navRadar: '会议截稿', navRoadmap: '入门路线', tickerLbl: '近期截稿',
  radarE: '会议雷达', radarT: '投哪里、何时截稿',
  radarD: '水印论文常投的会议 —— 依据本站收录论文的会议整理，并补充国内重要会议。AoE 与北京时间双时区实时倒计时。',
  rOpen: '征稿中', rAll: '全部', rCN: '国内会议', rWm: '仅看本站收录过水印论文的会议', rAllArea: '全部领域',
  abs: '摘要', full: '全文', aoe: 'AoE', bj: '北京时间', days: '天', site: '官网', ics: '加入日历', papersHere: n => `本站收录 ${n} 篇水印论文`,
  seePapers: '查看论文', noPapers: '本站暂未收录该会水印论文', tba: '下一届尚未公布', est: m => `预计 ~${m}（按上一届推算）`,
  confDate: '会议', nextUp: '即将截稿', closesIn: '距截稿', domestic: '国内',
  note: (d, src) => `每周自动同步自 <a href="${src}" target="_blank" rel="noopener">ccf-deadlines</a>（最近同步 ${d}），并补充本地会议。CCF 等级以 ccf-deadlines 为准。投稿前请务必以官方征稿页为准。`,
  rmE: '入门路线图', rmT: '刚进入一个方向？从这里开始',
  rmD: '为每个方向精选的阅读顺序 —— 先打基础，再读核心思想、攻击方法，最后用工具包动手复现。',
  prereq: '前置知识', stage: { foundation: '基础', core: '核心', advanced: '进阶', attack: '攻击', benchmark: '评测', toolkit: '工具' },
});

const R = { status: 'open', area: '', ccf: '', wm: false, track: 'llm_text' };
let CONF = { venues: [], areas: {} }, ROADMAP = { tracks: [] };
const extrasReady = Promise.all(['data/conferences.json', 'data/roadmap.json'].map(u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}))))
  .then(([c, r]) => { CONF = c.venues ? c : CONF; ROADMAP = r.tracks ? r : ROADMAP; });
const AREA_ICON = { ml: 'generative', cv: 'image', nlp: 'llm_text', sec: 'model_data', mm: 'audio' };
const AREA_COLOR = { ml: '#818cf8', cv: '#22d3ee', nlp: '#34d399', sec: '#fb7185', mm: '#fbbf24' };

// ---------- time helpers ----------
const pad = n => String(n).padStart(2, '0');
const shift = (iso, h) => { const d = new Date(Date.parse(iso) + h * 3600e3); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`; };
const aoe = iso => shift(iso, -12), bj = iso => shift(iso, 8);
function left(iso) {
  let s = Math.max(0, Math.floor((Date.parse(iso) - Date.now()) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60);
  return { d, h, m, s: s - m * 60, total: Date.parse(iso) - Date.now() };
}
const urg = iso => { const ms = Date.parse(iso) - Date.now(); return ms < 7 * 864e5 ? 'hot' : ms < 30 * 864e5 ? 'warm' : 'cool'; };
const ccfBadge = c => `<span class="ccf ccf-${(c || 'N').toLowerCase()}">${c && c !== 'N' ? 'CCF ' + c : 'CCF –'}</span>`;
const areaName = a => (CONF.areas[a] || {})[S.lang] || a;

function cdHtml(iso, big) {
  const l = left(iso);
  if (big) return `<div class="cd" data-cd="${iso}"><div><b>${l.d}</b><span>${S.lang === 'zh' ? '天' : 'days'}</span></div><div><b>${pad(l.h)}</b><span>${S.lang === 'zh' ? '时' : 'hrs'}</span></div><div><b>${pad(l.m)}</b><span>${S.lang === 'zh' ? '分' : 'min'}</span></div><div><b>${pad(l.s)}</b><span>${S.lang === 'zh' ? '秒' : 'sec'}</span></div></div>`;
  return `<span class="cd-s" data-cds="${iso}">${l.d}${t('days')} ${pad(l.h)}:${pad(l.m)}:${pad(l.s)}</span>`;
}
function tick() {
  document.querySelectorAll('[data-cd]').forEach(el => { const l = left(el.dataset.cd); const b = el.querySelectorAll('b'); b[0].textContent = l.d; b[1].textContent = pad(l.h); b[2].textContent = pad(l.m); b[3].textContent = pad(l.s); });
  document.querySelectorAll('[data-cds]').forEach(el => { const l = left(el.dataset.cds); el.textContent = `${l.d}${t('days')} ${pad(l.h)}:${pad(l.m)}:${pad(l.s)}`; });
}
setInterval(tick, 1000);

function ics(v) {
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

// ---------- radar ----------
function rows(v) {
  const cyc = v.next ? v.confs.find(c => c.year === v.next.year) : null;
  const tl = cyc ? cyc.timeline.filter(e => (e.deadline && Date.parse(e.deadline) > Date.now()) || (e.abstract_deadline && Date.parse(e.abstract_deadline) > Date.now())) : [];
  const COM = { 'ARR Submission': 'ARR 投稿', 'Submission Deadline': '投稿截止', 'Cycle 1 Deadline': '第一轮截止', 'Cycle 2 Deadline': '第二轮截止', 'Paper Submission': '论文投稿' };
  const com = c => S.lang === 'zh' && COM[c] ? COM[c] : c;
  return tl.slice(0, 2).map(e => [['abstract_deadline', 'abs'], ['deadline', 'full']].filter(([k]) => e[k]).map(([k, l]) =>
    `<div class="dl ${Date.parse(e[k]) < Date.now() ? 'past' : ''}"><div class="k">${t(l)}${e.comment ? ` · ${esc(com(e.comment))}` : ''}</div><div class="tm"><span>${aoe(e[k])} <em>AoE</em></span><span>${bj(e[k])} <em>${S.lang === 'zh' ? '北京' : 'BJT'}</em></span></div></div>`).join('')).join('');
}
function confCard(v, i) {
  const n = v.next, color = AREA_COLOR[v.area];
  const ex = v.wm_examples.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>`).join('');
  return `<article class="conf spot ${n ? urg(n.utc) : 'tba'}" style="--cc:${color}">
    <div class="conf-h"><div class="conf-t"><h3>${esc(v.title)} <span class="yr">${n ? n.year : ''}</span></h3><div class="conf-d">${esc(v.description || '')}</div></div>${ccfBadge(v.ccf)}</div>
    <div class="conf-tags"><span class="atag">${ic(AREA_ICON[v.area])}${esc(areaName(v.area))}</span>${v.domestic ? `<span class="atag cn">${t('domestic')}</span>` : ''}
      ${v.wm_count ? `<span class="atag wm" title="${esc(v.wm_examples.map(p => p.title).join(' / '))}">${t('papersHere')(v.wm_count)}</span>` : ''}</div>
    ${n ? `<div class="conf-cd"><span class="lbl2">${t('closesIn')} · ${t(n.kind === 'abstract_deadline' ? 'abs' : 'full')}</span>${cdHtml(n.utc)}</div>${rows(v)}
      <div class="conf-meta"><span class="nb">${ic('cal')}${esc(n.date || '')}</span>${n.place ? `<span class="nb">${ic('pin')}${esc(n.place)}</span>` : ''}</div>`
      : `<div class="conf-tba">${ic('clock')}<div><b>${t('tba')}</b><span>${v.estimate ? t('est')(v.estimate) : esc((v.typical || {})[S.lang] || '')}</span></div></div>`}
    ${ex ? `<div class="conf-ex">${ex}</div>` : ''}
    <div class="actions">${(n && n.link) || v.link ? `<a href="${esc((n && n.link) || v.link)}" target="_blank" rel="noopener">${ic('ext')}${t('site')}</a>` : ''}
      ${n ? `<button data-ics="${i}">${ic('cal')}${t('ics')}</button>` : ''}${v.wm_count ? `<button data-vp="${esc(v.title)}">${ic('paper')}${t('seePapers')}</button>` : ''}</div>
  </article>`;
}
let RV = [];
function renderRadar() {
  const vs = CONF.venues || [];
  if (!vs.length) return;
  const open = vs.filter(v => v.next);
  // featured: next three
  $('#radar-feature').innerHTML = open.slice(0, 3).map((v, i) => `<div class="feat spot ${urg(v.next.utc)}" style="--cc:${AREA_COLOR[v.area]}">
      <div class="feat-top"><span class="rank">#${i + 1} ${t('nextUp')}</span>${ccfBadge(v.ccf)}</div>
      <h3>${esc(v.title)} ${v.next.year}</h3><div class="conf-d">${esc(areaName(v.area))} · ${t(v.next.kind === 'abstract_deadline' ? 'abs' : 'full')}</div>
      ${cdHtml(v.next.utc, true)}
      <div class="feat-foot"><span>${aoe(v.next.utc)} AoE</span><span>${bj(v.next.utc)} ${S.lang === 'zh' ? '北京' : 'BJT'}</span></div></div>`).join('');
  // area + ccf chips
  const areas = [...new Set(vs.map(v => v.area))];
  $('#r-filters').innerHTML = `<button class="fchip ${R.area ? '' : 'on'}" data-ra="">${t('rAllArea')}</button>` +
    areas.map(a => `<button class="fchip ${R.area === a ? 'on' : ''}" style="--cc:${AREA_COLOR[a]}" data-ra="${a}">${ic(AREA_ICON[a])}${esc(areaName(a))}</button>`).join('') +
    '<span class="fsep"></span>' + ['A', 'B', 'C'].map(c => `<button class="fchip ${R.ccf === c ? 'on' : ''}" data-rc="${c}">CCF ${c}</button>`).join('');
  document.querySelectorAll('[data-ra]').forEach(b => b.onclick = () => { R.area = b.dataset.ra; renderRadar(); });
  document.querySelectorAll('[data-rc]').forEach(b => b.onclick = () => { R.ccf = R.ccf === b.dataset.rc ? '' : b.dataset.rc; renderRadar(); });
  RV = vs.filter(v => (R.status === 'all' || (R.status === 'open' && v.next) || (R.status === 'cn' && v.domestic)) &&
    (!R.area || v.area === R.area) && (!R.ccf || v.ccf === R.ccf) && (!R.wm || v.wm_count > 0));
  $('#confs').innerHTML = RV.map(confCard).join('') || `<div class="empty">${S.lang === 'zh' ? '没有符合条件的会议' : 'No conferences match these filters'} <button class="btn sm ghost" id="r-reset">${S.lang === 'zh' ? '重置筛选' : 'Reset filters'}</button></div>`;
  const rr = document.getElementById('r-reset'); if (rr) rr.onclick = () => { Object.assign(R, { status: 'all', area: '', ccf: '', wm: false }); document.getElementById('r-wm').checked = false; renderRadar(); };
  document.querySelectorAll('[data-ics]').forEach(b => b.onclick = () => ics(RV[+b.dataset.ics]));
  document.querySelectorAll('[data-vp]').forEach(b => b.onclick = () => {
    S.tab = 'curated'; S.cat = ''; S.type = ''; S.q = b.dataset.vp; $('#q').value = S.q; syncTabs(); update(); $('#papers').scrollIntoView(); });
  $('#r-note').innerHTML = t('note')(CONF.synced || '–', CONF.source || 'https://github.com/ccfddl/ccf-deadlines');
  // ticker
  const items = open.slice(0, 10).map(v => `<span class="tk-item ${urg(v.next.utc)}">${ccfBadge(v.ccf)}<b>${esc(v.title)} ${v.next.year}</b>${cdHtml(v.next.utc)}</span>`).join('');
  $('#ticker-in').innerHTML = items + items;
  document.querySelectorAll('#r-status button').forEach(b => b.classList.toggle('active', b.dataset.s === R.status));
  observeReveal();
}

// ---------- roadmap ----------
function renderRoadmap() {
  const trs = ROADMAP.tracks || [];
  if (!trs.length) return;
  if (!trs.find(x => x.key === R.track)) R.track = trs[0].key;
  const color = k => PALETTE[k] || (k === 'audio_video' ? PALETTE.audio : '#818cf8');
  const icon = k => k === 'audio_video' ? 'audio' : k;
  $('#rm-tabs').innerHTML = trs.map(x => `<button data-tr="${x.key}" class="${x.key === R.track ? 'active' : ''}">${ic(icon(x.key))}<span>${esc(x.title[S.lang])}</span></button>`).join('');
  document.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { R.track = b.dataset.tr; renderRoadmap(); });
  const tr = trs.find(x => x.key === R.track);
  $('#rm-pre').innerHTML = `<span class="lbl">${t('prereq')}</span>` + (tr.prereq[S.lang] || []).map(p => `<span class="pre">${esc(p)}</span>`).join('');
  $('#rm-list').style.setProperty('--cc', color(tr.key));
  $('#rm-list').innerHTML = tr.steps.map((s, i) => `<li class="step reveal" style="--d:${i * 50}ms">
    <div class="node"><span>${i + 1}</span></div>
    <div class="step-card spot">
      <div class="step-h"><span class="stage st-${s.stage}">${esc(t('stage')[s.stage] || s.stage)}</span><span class="muted small">${esc(s.venue)} ${s.year}</span>${starHtml(s.stars)}</div>
      <h4><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></h4>
      <p>${esc(s[S.lang])}</p>
      <div class="actions"><a class="code" href="${esc(s.code)}" target="_blank" rel="noopener">${ic('github')}<span>${esc(s.repo || 'code')}</span></a><a href="${esc(s.url)}" target="_blank" rel="noopener">${ic('paper')}${t('paper')}</a></div>
    </div></li>`).join('');
  observeReveal();
}

window.renderExtras = () => extrasReady.then(() => { renderRadar(); renderRoadmap(); renderI18n(); });
document.querySelectorAll('#r-status button').forEach(b => b.onclick = () => { R.status = b.dataset.s; renderRadar(); });
document.getElementById('r-wm').onchange = e => { R.wm = e.target.checked; renderRadar(); };
