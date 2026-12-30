/* Hall of Fame & Research groups (08) + Policy, standards & reports (09).
   Relies on helpers from app.js ($, esc, ic, S, T, PALETTE, t, catLabel, toast, openModal, observeReveal). */
Object.assign(T.en, {
  navLabs: 'Hall of Fame', navReports: 'Reports',
  labsE: 'Hall of Fame & Groups', labsT: 'Watermarking Hall of Fame & Research Groups',
  labsD: 'Directory of renowned watermarking scholars (personal homepages & Google Scholar profiles) and leading academic/industry groups with representative top-venue publications.',
  lvScholars: 'Hall of Fame', lvGroups: 'Research Groups',
  lAll: 'All', lCN: 'China', lIntl: 'International', lAcad: 'Academic', lInd: 'Industry', lAllMod: 'All modalities',
  lPapers: n => `${n} in repo`, lFilter: 'Filter repo', lHome: 'Homepage', lScholar: 'Scholar', lDblp: 'DBLP',
  lPubs: n => `Representative papers (${n})`,
  lSubmit: 'Want to add a scholar, homepage, or lab publications? Edit <code>data/labs.yaml</code> and open a PR.',
  repE: 'Policy & reports', repT: 'Regulations, standards & technical reports',
  repD: 'Authoritative domestic and international governance frameworks, mandatory standards, and technical reports — ready to cite in papers and proposals.',
  repAll: 'All', repCN: 'China', repEU: 'EU', repUS: 'US', repGlobal: 'Global',
  repMand: 'Mandatory', repVol: 'Voluntary / Standard', repTech: 'Technical report',
  repKind: { regulation: 'Regulation', standard: 'Standard', report: 'Technical report' },
  repBind: { mandatory: 'Mandatory', voluntary: 'Voluntary', technical: 'Technical' },
  repIssued: 'Issued', repEff: 'Effective', repRead: 'Official doc',
  repSubmit: 'Missing a policy or whitepaper? Add it to <code>data/reports.yaml</code> and open a PR.',
});
Object.assign(T.zh, {
  navLabs: '名人堂', navReports: '政策报告',
  labsE: '名人堂与研究团队', labsT: '国内外水印学术名人堂与研究团队',
  labsD: '汇总国内外数字水印与 AIGC 溯源领域的知名学者（含个人主页 / Google Scholar / DBLP 直达）及代表性研究团队与顶会顶刊论文清单。',
  lvScholars: '学者名人堂', lvGroups: '研究团队',
  lAll: '全部', lCN: '国内', lIntl: '国际', lAcad: '高校 / 院所', lInd: '工业界', lAllMod: '全部模态',
  lPapers: n => `本站收录 ${n} 篇`, lFilter: '联动筛选', lHome: '个人主页', lScholar: 'Google Scholar', lDblp: 'DBLP',
  lPubs: n => `代表论文清单（${n} 篇）`,
  lSubmit: '欢迎补充国内外水印学者主页、Google Scholar 或团队代表论文：编辑 <code>data/labs.yaml</code> 并提交 PR。',
  repE: '政策与报告', repT: '国内外水印法规、国家标准与权威报告',
  repD: '汇总国内外 AIGC 内容标识强制法规、国际事实标准与官方技术报告 —— 方便论文 Introduction、基金申报与合规调研一键引用。',
  repAll: '全部', repCN: '中国', repEU: '欧盟', repUS: '美国', repGlobal: '国际组织 / 产业',
  repMand: '强制性', repVol: '标准 / 指南', repTech: '技术报告',
  repKind: { regulation: '法律法规', standard: '技术标准', report: '技术报告' },
  repBind: { mandatory: '强制实施', voluntary: '自愿 / 推荐', technical: '技术报告' },
  repIssued: '发布', repEff: '生效', repRead: '官方原文',
  repSubmit: '有新的国内外水印标准或白皮书？欢迎加入 <code>data/reports.yaml</code> 并提交 PR。',
});

const C = { lView: 'scholars', lReg: 'all', lMod: '', rReg: 'all', rKind: '' };
let LABS = [], SCHOLARS = [], REPORTS = [];
const communityReady = Promise.all(['data/labs.json', 'data/reports.json'].map(u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}))))
  .then(([l, r]) => { LABS = l.labs || []; SCHOLARS = l.scholars || []; REPORTS = r.reports || []; });

function scholarAvatarText(sc) {
  if (sc.region === 'cn' && sc.name_zh) {
    const clean = sc.name_zh.replace(/（.*?）|\(.*?\)/g, '').trim();
    return clean.slice(0, 3);
  }
  const cleanEn = (sc.name_en || '').replace(/&.*$/, '').replace(/\(.*?\)/g, '').trim();
  const parts = cleanEn.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    const last = parts[parts.length - 1];
    return last.length <= 7 ? last : (parts[0][0] + last[0]).toUpperCase();
  }
  return (parts[0] || '?').slice(0, 6);
}

function scholarPhotoUrl(sc) {
  const m = String(sc.scholar || '').match(/[?&]user=([^&]+)/i);
  return m ? `https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=${encodeURIComponent(m[1])}` : '';
}

function venuePageUrl(venueStr) {
  if (!venueStr || typeof CONF === 'undefined' || !CONF.venues) return '';
  const raw = String(venueStr).replace(/\s*\(.*?\)\s*/g, '').trim().toLowerCase();
  const hit = CONF.venues.find(v =>
    v.title.toLowerCase() === raw ||
    (v.venues || []).some(a => a.toLowerCase() === raw) ||
    raw.startsWith(v.title.toLowerCase() + ' ')
  );
  return hit ? `venue.html?v=${encodeURIComponent(hit.title)}` : '';
}

function renderPubItem(p) {
  const href = p.url || (p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : '');
  const titleHtml = href
    ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(p.title)}</a>`
    : `<span>${esc(p.title)}</span>`;
  const vUrl = venuePageUrl(p.venue);
  const vLabel = `${esc(p.venue || 'Paper')} ${esc(p.year || '')}`.trim();
  const venueHtml = vUrl
    ? `<a class="pub-v pub-v-link" href="${vUrl}" title="${S.lang === 'zh' ? '进入会议专题页' : 'Open conference page'}">${vLabel}</a>`
    : `<span class="pub-v">${vLabel}</span>`;
  return `<li>
    ${venueHtml}
    <span class="pub-t">${titleHtml}</span>
    ${p.code ? `<a class="pub-c" href="${esc(p.code)}" target="_blank" rel="noopener" title="Code">${ic('github')}</a>` : ''}
  </li>`;
}

function renderLabs() {
  const el = $('#labs-list');
  if (!el || (!LABS.length && !SCHOLARS.length)) return;
  const lang = S.lang === 'zh' ? 'zh' : 'en';
  const source = C.lView === 'scholars' ? SCHOLARS : LABS;

  document.querySelectorAll('#l-view button').forEach(b => b.classList.toggle('active', b.dataset.lv === C.lView));
  document.querySelectorAll('#l-reg button').forEach(b => {
    const hideKind = C.lView === 'scholars' && (b.dataset.lr === 'academic' || b.dataset.lr === 'industry');
    b.classList.toggle('hidden', hideKind);
    b.classList.toggle('active', b.dataset.lr === C.lReg);
  });
  if (C.lView === 'scholars' && (C.lReg === 'academic' || C.lReg === 'industry')) {
    C.lReg = 'all';
    document.querySelector('#l-reg button[data-lr="all"]')?.classList.add('active');
  }

  const mods = Object.keys(DATA.categories || {}).filter(k => source.some(x => (x.focus || []).includes(k)));
  $('#l-mods').innerHTML = `<button class="fchip ${C.lMod ? '' : 'on'}" data-lm="">${t('lAllMod')}</button>` +
    mods.map(m => `<button class="fchip ${C.lMod === m ? 'on' : ''}" style="--cc:${PALETTE[m]}" data-lm="${m}">${ic(m)}${esc(catLabel(m))}</button>`).join('');
  document.querySelectorAll('[data-lm]').forEach(b => b.onclick = () => { C.lMod = b.dataset.lm; renderLabs(); });

  const list = source.filter(x => {
    if (C.lReg === 'cn' && x.region !== 'cn') return false;
    if (C.lReg === 'intl' && x.region !== 'intl') return false;
    if (C.lView === 'groups' && C.lReg === 'academic' && x.kind !== 'academic') return false;
    if (C.lView === 'groups' && C.lReg === 'industry' && x.kind !== 'industry') return false;
    if (C.lMod && !(x.focus || []).includes(C.lMod)) return false;
    return true;
  });

  if (C.lView === 'scholars') {
    el.className = 'grid scholars-grid';
    el.innerHTML = list.map((sc, i) => {
      const focus = (sc.focus || []).map(m => `<span class="atag" style="--cc:${PALETTE[m] || '#818cf8'}">${ic(m)}${esc(catLabel(m))}</span>`).join('');
      const primaryName = sc['name_' + lang];
      const altName = lang === 'zh' && sc.name_en && sc.name_en !== sc.name_zh ? sc.name_en : '';
      const photo = scholarPhotoUrl(sc);
      const avTxt = scholarAvatarText(sc);
      return `<article class="scholar-card spot reveal" style="--d:${(i % 8) * 30}ms">
        <div class="sc-top">
          <div class="sc-avatar ${sc.region === 'cn' ? 'cn' : 'intl'}${avTxt.length >= 3 ? ' long' : ''}">
            <span class="sc-av-txt">${esc(avTxt)}</span>
            ${photo ? `<img class="sc-av-img" src="${esc(photo)}" alt="${esc(primaryName)}" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth<=1||this.naturalHeight<=1)this.remove()" onerror="this.remove()">` : ''}
          </div>
          <div class="sc-id">
            <div class="sc-name-row">
              <h3>${esc(primaryName)}</h3>
              <span class="rbadge ${sc.region === 'cn' ? 'cn' : 'intl'}">${sc.region === 'cn' ? (S.lang === 'zh' ? '国内' : 'CN') : (S.lang === 'zh' ? '国际' : 'INTL')}</span>
            </div>
            ${altName ? `<div class="sc-en">${esc(altName)}</div>` : ''}
            <div class="sc-org">${esc(sc['org_' + lang])}${sc['role_' + lang] ? ` · <span>${esc(sc['role_' + lang])}</span>` : ''}</div>
          </div>
        </div>
        <p class="lab-sum">${esc(sc['bio_' + lang])}</p>
        <div class="conf-tags">${focus}${sc.paper_count ? `<button type="button" class="atag wm wm-link" data-et="scholar" data-eid="${esc(sc.id)}" title="${S.lang === 'zh' ? '点击跳转查看本站收录的论文' : 'Click to view indexed papers'}">${t('lPapers')(sc.paper_count)} ↗</button>` : ''}</div>
        <div class="actions sc-actions">
          ${sc.homepage ? `<a class="code" href="${esc(sc.homepage)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('lHome')}</span></a>` : ''}
          ${sc.scholar ? `<a class="scholar-btn" href="${esc(sc.scholar)}" target="_blank" rel="noopener">${ic('paper')}<span>${t('lScholar')}</span></a>` : ''}
          ${sc.github ? `<a href="${esc(sc.github)}" target="_blank" rel="noopener">${ic('github')}<span>GitHub</span></a>` : ''}
          ${sc.dblp ? `<a href="${esc(sc.dblp)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('lDblp')}</span></a>` : ''}
          ${sc.paper_count ? `<button type="button" data-et="scholar" data-eid="${esc(sc.id)}">${ic('search')}${t('lFilter')}</button>` : ''}
        </div>
      </article>`;
    }).join('') || `<div class="empty">${S.lang === 'zh' ? '没有符合条件的学者' : 'No matching scholars'}</div>`;
  } else {
    el.className = 'grid labs-grid';
    el.innerHTML = list.map((l, i) => {
      const focus = (l.focus || []).map(m => `<span class="atag" style="--cc:${PALETTE[m] || '#818cf8'}">${ic(m)}${esc(catLabel(m))}</span>`).join('');
      const pubs = l.publications || [];
      return `<article class="lab-card spot reveal" style="--d:${(i % 6) * 35}ms">
        <div class="lab-h">
          <div>
            <div class="lab-org">${esc(l['org_' + lang])}</div>
            <h3>${esc(l['name_' + lang])}</h3>
          </div>
          <span class="rbadge ${l.region === 'cn' ? 'cn' : 'intl'}">${l.region === 'cn' ? (S.lang === 'zh' ? '国内' : 'CN') : (S.lang === 'zh' ? '国际' : 'INTL')}</span>
        </div>
        <div class="lab-leaders">${ic('users')}<span>${esc(l['leaders_' + lang])}</span></div>
        <p class="lab-sum">${esc(l['summary_' + lang])}</p>
        <div class="conf-tags">${focus}${l.paper_count ? `<button type="button" class="atag wm wm-link" data-et="lab" data-eid="${esc(l.id)}" title="${S.lang === 'zh' ? '点击跳转查看本站收录的论文' : 'Click to view indexed papers'}">${t('lPapers')(l.paper_count)} ↗</button>` : ''}</div>
        ${pubs.length ? `<details class="pub-drawer">
          <summary>${ic('paper')}<span>${t('lPubs')(pubs.length)}</span></summary>
          <ul class="pub-list">${pubs.map(renderPubItem).join('')}</ul>
        </details>` : ''}
        <div class="actions sc-actions">
          ${l.paper_count ? `<button type="button" data-et="lab" data-eid="${esc(l.id)}">${ic('search')}${t('lFilter')}</button>` : ''}
          ${l.homepage ? `<a class="code" href="${esc(l.homepage)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('lHome')}</span></a>` : ''}
          ${l.scholar ? `<a class="scholar-btn" href="${esc(l.scholar)}" target="_blank" rel="noopener">${ic('paper')}<span>${t('lScholar')}</span></a>` : ''}
          ${l.github ? `<a href="${esc(l.github)}" target="_blank" rel="noopener">${ic('github')}<span>GitHub</span></a>` : ''}
          ${l.dblp ? `<a href="${esc(l.dblp)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('lDblp')}</span></a>` : ''}
        </div>
      </article>`;
    }).join('') || `<div class="empty">${S.lang === 'zh' ? '没有符合条件的团队' : 'No matching research groups'}</div>`;
  }

  document.querySelectorAll('[data-eid]').forEach(b => b.onclick = () => {
    const pool = b.dataset.et === 'scholar' ? SCHOLARS : LABS;
    const item = pool.find(x => x.id === b.dataset.eid);
    if (!item) return;
    const lbl = item['name_' + lang] || item.name_en || item.id;
    S.tab = 'curated'; S.cat = ''; S.type = ''; S.year = ''; S.tag = ''; S.q = '';
    S.entity = { label: lbl, keywords: item.keywords || (item.match_query ? [item.match_query] : [lbl]) };
    $('#q').value = '';
    syncTabs(); update();
    $('#papers').scrollIntoView({ behavior: 'smooth' });
  });
  observeReveal();
}

function renderReports() {
  const el = $('#reports-list');
  if (!el || !REPORTS.length) return;
  const regLabel = { cn: S.lang === 'zh' ? '中国' : 'China', eu: S.lang === 'zh' ? '欧盟' : 'EU', us: S.lang === 'zh' ? '美国' : 'US', global: S.lang === 'zh' ? '国际' : 'Global' };
  const list = REPORTS.filter(r => (C.rReg === 'all' || r.region === C.rReg) && (!C.rKind || r.kind === C.rKind || r.binding === C.rKind));

  el.innerHTML = list.map((r, i) => {
    const lang = S.lang === 'zh' ? 'zh' : 'en';
    const mods = (r.modalities || []).map(m => `<span class="atag" style="--cc:${PALETTE[m] || '#818cf8'}">${ic(m)}${esc(catLabel(m))}</span>`).join('');
    return `<article class="rep-card spot reveal ${r.binding}" style="--d:${(i % 6) * 40}ms">
      <div class="rep-top">
        <div class="rep-badges">
          <span class="rbadge ${r.region}">${esc(regLabel[r.region] || r.region)}</span>
          <span class="badge ${r.binding === 'mandatory' ? 'mand' : ''}">${esc((t('repBind') || {})[r.binding] || r.binding)}</span>
          <span class="badge">${esc((t('repKind') || {})[r.kind] || r.kind)}</span>
        </div>
        <div class="rep-dates">
          <span>${t('repIssued')} ${esc(r.date)}</span>
          ${r.effective ? `<b>${t('repEff')} ${esc(r.effective)}</b>` : ''}
        </div>
      </div>
      <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r['title_' + lang])}</a></h3>
      <div class="rep-issuer">${ic('shield')}<span>${esc(r['issuer_' + lang])}</span></div>
      <p class="lab-sum">${esc(r['summary_' + lang])}</p>
      <div class="conf-tags">${mods}</div>
      <div class="actions">
        <a class="code" href="${esc(r.url)}" target="_blank" rel="noopener">${ic('ext')}<span>${t('repRead')}</span></a>
        ${r.bibtex ? `<button data-rbib="${i}">${ic('quote')}${t('bib')}</button>` : ''}
      </div>
    </article>`;
  }).join('') || `<div class="empty">${S.lang === 'zh' ? '没有符合条件的报告或标准' : 'No matching policies or reports'}</div>`;

  document.querySelectorAll('[data-rbib]').forEach(b => b.onclick = () => {
    const item = list[+b.dataset.rbib];
    if (!item || !item.bibtex) return;
    navigator.clipboard?.writeText(item.bibtex.trim()).then(() => toast('✓ ' + t('copied')), () => {});
    openModal(`<pre>${esc(item.bibtex.trim())}</pre>`);
  });
  document.querySelectorAll('#r-reg button').forEach(b => b.classList.toggle('active', b.dataset.rr === C.rReg));
  document.querySelectorAll('[data-rk]').forEach(b => b.classList.toggle('on', b.dataset.rk === C.rKind));
  observeReveal();
}

const prevRenderExtras = window.renderExtras;
window.renderExtras = () => Promise.all([
  prevRenderExtras ? prevRenderExtras() : Promise.resolve(),
  communityReady.then(() => { renderLabs(); renderReports(); renderI18n(); }),
]);

document.querySelectorAll('#l-view button').forEach(b => b.onclick = () => { C.lView = b.dataset.lv; renderLabs(); });
document.querySelectorAll('#l-reg button').forEach(b => b.onclick = () => { C.lReg = b.dataset.lr; renderLabs(); });
document.querySelectorAll('#r-reg button').forEach(b => b.onclick = () => { C.rReg = b.dataset.rr; renderReports(); });
document.querySelectorAll('[data-rk]').forEach(b => b.onclick = () => { C.rKind = C.rKind === b.dataset.rk ? '' : b.dataset.rk; renderReports(); });
