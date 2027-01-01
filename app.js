/* Swiss Threat Watch — rendu à partir de exploitwatch.net/swiss.json et aithreatwatch.net/summary.json */
'use strict';
const EW = 'https://exploitwatch.net', AI = 'https://aithreatwatch.net';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const LOC = window.LOC || 'en-GB', TT = window.TR || (s => s);   // pages /fr/, /de/ et /it/ : lang.js
const fmt = n => n == null ? '–' : Number(n).toLocaleString(LOC);
const CV = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const CAT = {incident: 'Incident', claim: 'Claimed · not confirmed', law: 'Law enforcement', advisory: 'Advisory', threat: 'Threat intel', policy: 'Policy', other: 'Other'};
const CANTONS = {AG: 'Aargau', AI: 'Appenzell I.', AR: 'Appenzell A.', BE: 'Bern', BL: 'Basel-Land', BS: 'Basel-Stadt', FR: 'Fribourg', GE: 'Geneva', GL: 'Glarus', GR: 'Graubünden', JU: 'Jura', LU: 'Lucerne', NE: 'Neuchâtel', NW: 'Nidwalden', OW: 'Obwalden', SG: 'St. Gallen', SH: 'Schaffhausen', SO: 'Solothurn', SZ: 'Schwyz', TG: 'Thurgau', TI: 'Ticino', UR: 'Uri', VD: 'Vaud', VS: 'Valais', ZG: 'Zug', ZH: 'Zurich'};
let D = null, A = null, CMAP = null, PERIOD = 7, METRIC = 'news', KIND = 'incident', CANTON = null, LIM = 7;
const SRC = s => ((D && D.source_names) || {})[s] || s;
const span = (d = PERIOD) => d === 1 ? '24 hours' : `${d} days`;
/* fenêtres de comptage : l'heure des données, pas celle du navigateur, pour le même chiffre que les dashboards et le Command Center */
const refNow = () => Date.parse((D || {}).generated) || Date.now();
const inP = (iso, days = PERIOD) => { const s = String(iso || '');   // a date without an hour (CISA KEV): whole calendar days, same count as The Threat Watch
  return s.length === 10 ? s >= new Date(refNow() - days * 864e5).toISOString().slice(0, 10) : refNow() - new Date(s) <= days * 864e5; };
const PL = n => (D.place_index || {})[n];

/* lien « vérifier sur VirusTotal » (simple lien vers leur site, aucune donnée de leur API) */
function vtUrl(v) {
  v = String(v || '').trim().replace(/\[\.\]|\(\.\)|\[dot\]/gi, '.').replace(/^hxxp/i, 'http'); if (!v) return '';   // adresses « désarmées » (evil[.]ch)
  const h = v.replace(/:\d+$/, '');
  let p;
  if (/^[a-f0-9]{32}$|^[a-f0-9]{40}$|^[a-f0-9]{64}$/i.test(v)) p = 'file/' + v;
  else if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) p = 'ip-address/' + h;
  else if (/^https?:\/\//i.test(v)) p = 'search/' + encodeURIComponent(v);
  else if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(h)) p = 'domain/' + h.toLowerCase();
  else return '';
  return 'https://www.virustotal.com/gui/' + p;
}
function vt(v) { const u = vtUrl(v); return u ? ` <a class="vt" href="${esc(u)}" target="_blank" rel="noopener nofollow" title="Check on VirusTotal">VT ↗</a>` : ''; }

function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  const d = Math.round(s / 86400); return d === 1 ? 'yesterday' : `${d} days ago`;
}

/* données en retard (R6) : la collecte tourne toutes les 30 min ; au-delà de LATE_H heures sans mise à jour, le site le dit,
   pour que « aucun incident » ne soit jamais confondu avec « collecte arrêtée » */
const LATE_H = 2;
const isLate = () => !!(D && D.generated) && Date.now() - Date.parse(D.generated) > LATE_H * 3600e3;
const lateWhen = () => new Date(D.generated).toLocaleString(LOC, {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'});
const emptyOrLate = msg => isLate() ? `<div class="empty"><b>Data late</b>: last update ${lateWhen()}. ${msg} (in the data we have)</div>` : `<div class="empty">${msg}</div>`;
const dshort = iso => new Date(iso).toLocaleDateString(LOC, {day: 'numeric', month: 'short'});
const kpi = (l, v, s = '', c = 'var(--violet)') => `<div class="kpi" style="--c:${c}"><div class="l">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
function hbars(rows) {
  if (!rows || !rows.length) return '<div class="empty">No data</div>';
  const max = Math.max(...rows.map(r => r[1]), 1);
  return rows.map(([n, v]) => `<div class="hbar"><span class="n" title="${esc(n)}">${esc(n)}</span><span class="t"><i style="width:${(v / max * 100).toFixed(1)}%"></i></span><span class="c">${fmt(v)}</span></div>`).join('');
}
function delta(cur, prev) {
  if (prev == null || cur == null) return '';
  const d = cur - prev; if (!d) return '<span class="delta off">=</span>';
  return `<span class="delta ${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}</span>`;
}
function barChart(el, labels, stacks, colors, {h = 180, yfmt = v => v, ref = 0} = {}) {
  const W = 760, H = h, pl = 34, pb = 22, pt = 8, n = labels.length;
  const tot = labels.map((_, i) => stacks.reduce((a, s) => a + (s[i] || 0), 0));
  const max = Math.max(...tot, 1) * 1.1, bw = (W - pl) / n;
  const intData = stacks.every(s => s.every(v => Number.isInteger(v || 0)));
  let g = '';
  for (let k = 0; k <= 4; k++) {
    const v = intData ? Math.round(max * k / 4) : max * k / 4, y = H - pb - (H - pb - pt) * k / 4;
    g += `<line class="grid" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text x="${pl - 6}" y="${y + 3}" text-anchor="end">${yfmt(intData ? v : +v.toFixed(max < 3 ? 2 : 1))}</text>`;
  }
  labels.forEach((lab, i) => {
    let y = H - pb;
    stacks.forEach((s, j) => { const v = s[i] || 0, bh = (H - pb - pt) * v / max; y -= bh;
      if (v) g += `<rect x="${pl + i * bw + bw * .15}" y="${y}" width="${bw * .7}" height="${bh}" rx="2" fill="${typeof colors[j] === 'function' ? colors[j](i) : colors[j]}"><title>${esc(lab)} : ${yfmt(+v.toFixed(3))}</title></rect>`; });
    if (i % Math.ceil(n / 8) === 0) g += `<text x="${pl + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${esc(lab)}</text>`;
  });
  if (ref) { const y = H - pb - (H - pb - pt) * ref / max; g += `<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"><title>Usual level: ${yfmt(+ref.toFixed(2))}</title></line>`; }
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
const sevC = v => v >= 9 ? 'crit' : v >= 7 ? 'high' : '';

/* ---------- en-tête et chiffres clés ---------- */
function renderHead() {
  const p = $('#pulse'), st = D.status || {};
  p.className = 'pulse ' + (isLate() ? 'degraded' : (st.state || 'operational'));
  p.title = st.sources_blocked ? `${st.sources_blocked} more sources refuse robots and are not read` : '';
  $('span', p).textContent = isLate() ? `Data late · last update ${ago(D.generated)}` : `${st.sources_fresh ?? st.sources_ok}/${st.sources_total} sources OK · ${ago(D.generated)}`;
  const s30 = D.stories.filter(c => inP(c.first, 30)), inc30 = s30.filter(c => c.category === 'incident').length;
  const rw = D.ransomware || {}, w = rw.world || {}, cf = D.cloudflare || {}, ph = (D.phishing || {}).ch || {};
  $('#kpis').innerHTML =
    kpi('Cyber incidents · 30 d', fmt(inc30), `${fmt(s30.length)} Swiss cyber stories`, 'var(--red)') +
    kpi('Ransomware claims · 30 d', fmt(rw.count30), w.ch_rank ? `#${w.ch_rank} of ${w.covered} countries` : `${fmt(rw.year)} this year`, 'var(--amber)') +
    kpi('Official alerts · 30 d', fmt(s30.filter(c => c.official).length), 'NCSC/BACS, police, authorities', 'var(--violet)') +
    kpi('Phishing domains · active', fmt(ph.active), `${fmt(ph.count7)} new in 7 days`, 'var(--violet)') +
    kpi('Share of web attacks · 30 d', cf.share30 != null ? cf.share30.toFixed(2) + ' %' : '–', cf.rank30 ? `#${cf.rank30} worldwide` : '', 'var(--violet)');
  const LISTS = countLists(s30, rw, cf, ph);
  $$('#kpis .kpi').forEach((el, i) => {
    if (!LISTS[i]) return;
    el.setAttribute('role', 'button'); el.setAttribute('aria-haspopup', 'dialog'); el.tabIndex = 0; el.title = 'Show what is counted';
    el.onclick = () => openCount($('.l', el).textContent, $('.v', el).textContent, ...LISTS[i]);
    el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.onclick(); } };
  });
}

/* ---------- détail d'un compteur ---------- */
function openCount(label, value, rows, more, moreTxt, note = '') {
  let d = $('#cnt-dlg'), n = 50;
  if (!d) {
    d = document.createElement('dialog'); d.id = 'cnt-dlg'; d.setAttribute('aria-labelledby', 'cnt-h'); document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('a[href^="#"],.cnt-x')) d.close(); });
  }
  const li = r => `<li><time>${new Date(r[0]).toLocaleDateString(LOC, {day: '2-digit', month: 'short'})}</time><div>${/^https?:/.test(r[1]) ? `<a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[2])}</a>` : `<b>${esc(r[2])}</b>`}<span>${esc(r[3])}</span></div></li>`;
  const draw = () => {
    d.innerHTML = `<button class="cnt-x" type="button" aria-label="Close">✕</button><h3 id="cnt-h">${esc(label)}: ${esc(value)}</h3>${note ? `<p class="hint">${esc(note)}</p>` : ''}
      ${rows.length ? `<ol>${rows.slice(0, n).map(li).join('')}</ol>` : '<p class="hint">Nothing counted in this period.</p>'}
      <div class="cnt-act">${rows.length > n ? `<button class="more cnt-more" type="button">Show more (${fmt(rows.length - n)} left)</button>` : ''}<a class="more" href="${esc(more)}">${esc(moreTxt)} →</a></div>`;
    const b = $('.cnt-more', d); if (b) b.onclick = () => { const y = $('ol', d).scrollTop; n += 100; draw(); $('ol', d).scrollTop = y; };
  };
  draw(); d.showModal();
}
/* un clic sur un chiffre ouvre exactement ce qui a été compté */
function countLists(s30, rw, cf, ph) {
  const story = c => [c.first, c.link, c.title, (c.sources || []).map(SRC).slice(0, 3).join(', ')], byDate = (a, b) => b[0].localeCompare(a[0]);
  const dom = ((D.phishing || {}).items || []).filter(x => x.scope === 'ch'), days = (cf.series || []).slice(-30).reverse();
  return [
    [s30.filter(c => c.category === 'incident').map(story).sort(byDate), '/register.html', 'Register of attacks'],
    rw.last30 && [rw.last30.map(x => [x.when, '', x.group, x.sector && !/^not\s/i.test(x.sector) ? x.sector : 'sector not stated']), '#ransomware', 'Ransomware section', 'Claims by the gangs, not confirmed. Victims are never named here.'],
    [s30.filter(c => c.official).map(story).sort(byDate), '#incidents', 'All Swiss stories'],
    dom.length && [dom.map(x => [x.first, '', x.domain, `${x.brand} · first seen`]), '#phishing', 'Phishing section', dom.length < ph.active ? `The ${dom.length} most recent of ${fmt(ph.active)} are listed here. Do not visit these addresses.` : 'Do not visit these addresses.'],
    days.length && [days.map(x => [x.date, '', `${x.share.toFixed(2)} %`, `#${x.rank} worldwide that day${x.unusual ? ' · unusual' : ''}`]), '#web', 'Web attacks section', 'Share of the world’s web attacks aimed at Switzerland, day by day (Cloudflare Radar).'],
  ];
}

/* ---------- cantons ---------- */
function storyCantons(c) {
  const set = new Set((c.places || []).map(p => (PL(p) || [])[2]).filter(Boolean));
  if (c.valais) set.add('VS');
  return set;
}
function placesFor() {
  const m = {};
  D.stories.filter(c => inP(c.first) && MFILT(c)).forEach(c => (c.places || []).forEach(p => {
    const ix = PL(p); if (!ix) return;
    m[p] = m[p] || {name: p, lat: ix[0], lon: ix[1], canton: ix[2], count: 0, incidents: 0, new: false};
    m[p].count++; if (c.category === 'incident') m[p].incidents++;
    if (refNow() - new Date(c.first) < 864e5) m[p].new = true;   // the incident began in the last 24 h (not one more article on an old one)
  }));
  return Object.values(m).sort((a, b) => b.count - a.count);
}
const MFILT = c => METRIC === 'inc' ? c.category === 'incident' : METRIC === 'ai' ? c.ai : true;
function cantonCounts() {
  const counts = {};
  D.stories.filter(c => inP(c.first) && MFILT(c)).forEach(c => storyCantons(c).forEach(k => {
    counts[k] = counts[k] || {stories: 0, incidents: 0, places: new Set()};
    counts[k].stories++; if (c.category === 'incident') counts[k].incidents++;
    (c.places || []).forEach(p => { if ((PL(p) || [])[2] === k) counts[k].places.add(p); });
  }));
  return counts;
}
function pickCanton(k) { CANTON = k; KIND = METRIC === 'inc' ? 'incident' : METRIC === 'ai' ? 'ai' : 'all'; LIM = 7; renderFeed(); $('#incidents').scrollIntoView({behavior: 'smooth'}); }
function cantonMap(counts, places) {
  const el = $('#cmap');
  if (!CMAP) { el.innerHTML = '<div class="empty">Map loading…</div>'; return; }
  const M = CMAP, P = (lat, lon) => [(lon - M.lon0) * M.k * M.S, (M.lat1 - lat) * M.S];
  const max = Math.max(1, ...Object.values(counts).map(v => v.stories));
  const fill = n => n ? `rgba(248,81,73,${(.22 + .72 * Math.sqrt(n / max)).toFixed(2)})` : 'var(--panel2,#161b22)';
  const paths = Object.entries(M.cantons).map(([k, d]) => { const v = counts[k];
    return `<path class="cn${CANTON === k ? ' sel' : ''}" data-c="${k}" d="${d}" fill="${fill(v ? v.stories : 0)}"><title>${esc(CANTONS[k] || k)} · ${v ? `${v.stories} stor${v.stories > 1 ? 'ies' : 'y'}${v.incidents ? `, ${v.incidents} incident${v.incidents > 1 ? 's' : ''}` : ''}` : 'no story'} · ${PERIOD} days</title></path>`; }).join('');
  const pins = places.filter(p => p.incidents).slice(0, 40).map(p => { const [x, y] = P(p.lat, p.lon);
    return `<g class="pin" data-c="${p.canton}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.new ? 6 : 4.5}" fill="var(--bg,#0a0d12)" stroke="#fff" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="#fff"/><title>${esc(p.name)} (${p.canton}) · ${p.incidents} incident${p.incidents > 1 ? 's' : ''}${p.new ? ' · new in the last 24 h' : ''}</title></g>`; }).join('');
  el.innerHTML = `<svg class="cantonmap" viewBox="0 0 ${M.W} ${M.H}" role="img" aria-label="Cyber news by Swiss canton"><g>${paths}</g><path d="${M.lakes}" fill="var(--bg,#0a0d12)" opacity=".85" pointer-events="none"/><g class="lbl"></g>${pins}</svg>`;
  const svg = $('svg', el), lbl = $('.lbl', svg);
  $$('.cn', svg).forEach(pa => { const k = pa.dataset.c, v = counts[k];
    pa.onclick = () => pickCanton(k);
    if (!v) return;
    const b = pa.getBBox(); if (b.width < 28 && v.stories < max / 3) return;
    lbl.insertAdjacentHTML('beforeend', `<text x="${(b.x + b.width / 2).toFixed(0)}" y="${(b.y + b.height / 2 + 5).toFixed(0)}" text-anchor="middle">${k} · ${v.stories}</text>`); });
  $$('.pin', svg).forEach(g => g.onclick = () => pickCanton(g.dataset.c));
  $('#cmap-legend').innerHTML = `<span class="grad"><i></i> fewer → more stories · ${span()}</span><span><i class="pinlg"></i> organisation attacked</span><span class="off">click a canton to see its news · map © swisstopo</span>`;
}
function renderCantons() {
  const counts = cantonCounts();
  cantonMap(counts, placesFor());
  const rw = D.ransomware || {}, cf = D.cloudflare || {};
  if (METRIC === 'rw') {
    const g = rw.groups90 || [], sc = (rw.sectors90 || []).filter(x => !/^not\s/i.test(x[0]));
    $('#ctable').innerHTML = `<thead><tr><th>#</th><th>Group · 90d</th><th class="num">Claims</th><th>Sector · 90d</th><th class="num">Claims</th></tr></thead><tbody>${
      Array.from({length: Math.max(g.length, sc.length, 1)}).slice(0, 7).map((_, i) => `<tr><td class="num">${g[i] ? i + 1 : ''}</td><td>${g[i] ? esc(g[i][0]) : ''}</td><td class="num">${g[i] ? g[i][1] : ''}</td><td>${sc[i] ? esc(sc[i][0]) : ''}</td><td class="num">${sc[i] ? sc[i][1] : ''}</td></tr>`).join('')}</tbody>
      <tbody><tr><td colspan="5"><p class="hint" style="margin:8px 0 0">${fmt(rw.count30)} claims against Swiss organisations in the last 30 days (${fmt(rw.year)} this year). Leak-site claims, not verified breaches.</p></td></tr></tbody>`;
    return;
  }
  if (METRIC === 'cf') {
    const s = (cf.series || []).slice(-14).reverse();
    $('#ctable').innerHTML = `<thead><tr><th>Day</th><th class="num">Share of world web attacks</th><th class="num">World rank</th></tr></thead><tbody>${
      s.map(r => `<tr><td>${esc(dshort(r.date))}</td><td class="num">${(r.share ?? 0).toFixed(2)} %</td><td class="num">#${r.rank ?? '–'}</td></tr>`).join('') || '<tr><td colspan="3"><div class="empty">No data</div></td></tr>'}</tbody>
      <tbody><tr><td colspan="3"><p class="hint" style="margin:8px 0 0">Mitigated web attacks aimed at Switzerland, as a share of the world total (Cloudflare Radar).</p></td></tr></tbody>`;
    return;
  }
  const rows = Object.entries(counts).sort((a, b) => b[1].stories - a[1].stories);
  const what = METRIC === 'inc' ? 'Attacks' : METRIC === 'ai' ? 'AI stories' : 'Stories';
  $('#ctable').innerHTML = `<thead><tr><th>#</th><th>Canton</th><th class="num">${what} · ${PERIOD === 1 ? '24h' : PERIOD + 'd'}</th><th class="num">Incidents</th><th>Locations named</th></tr></thead><tbody>${
    rows.length ? rows.map(([k, v], i) => `<tr class="crow" data-c="${k}" style="cursor:pointer"><td class="num">${i + 1}</td><td>${esc(CANTONS[k] || k)} <span class="off">${k}</span></td><td class="num">${v.stories}</td><td class="num">${v.incidents || '–'}</td><td class="desc">${esc([...v.places].join(', ') || '–')}</td></tr>`).join('')
    : `<tr><td colspan="5"><div class="empty">No canton named in the last ${span()}${METRIC === 'ai' ? ' for AI-driven attacks: try 30 or 90 days' : ''}.</div></td></tr>`}</tbody>`;
  const all = D.stories.filter(c => inP(c.first) && MFILT(c)), loc = all.filter(c => storyCantons(c).size).length, w1 = METRIC === 'inc' ? ['incident', 'incidents'] : METRIC === 'ai' ? ['AI-related story', 'AI-related stories'] : ['story', 'stories'];
  clip($('#ctable'));
  $('#ctable').insertAdjacentHTML('beforeend', `<tbody><tr><td colspan="5"><p class="hint" style="margin:8px 0 0">${loc} of ${all.length} Swiss ${w1[all.length === 1 ? 0 : 1]} name${loc === 1 ? 's' : ''} a canton or a place · ${span()}.${loc < all.length ? ' The others concern the whole country or give no location, so they are not on the map.' : ''}</p></td></tr></tbody>`);
  $$('#ctable .crow').forEach(r => r.onclick = () => pickCanton(r.dataset.c));
}

/* ---------- incidents ---------- */
// an older incident with a new article: dated by its first article, with a quiet "covered again" mark
const againTag = c => c.category === 'incident' && new Date(c.last) - new Date(c.first) > 3 * 864e5 ? `<span class="tag" title="The incident began on ${esc(dshort(c.first))}; this is a new article about it">covered again · began ${esc(dshort(c.first))}</span>` : '';
// a place given only as the organisation's head office (not where it was hit)
const placeTxt = c => (c.places || []).map(p => (c.places_hq || []).includes(p) ? p + ' (head office)' : p).join(', ');
function storyItem(c) {
  const srcs = (c.sources || []).map(SRC), arts = c.articles || [];
  const more = arts.length > 1 ? `<details><summary>${arts.length} articles · ${srcs.length} sources</summary><ul>${arts.map(a => `<li><a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.title)}</a> · ${esc(SRC(a.source))} · ${ago(a.published)}</li>`).join('')}</ul></details>` : '';
  const tags = (c.official ? '<span class="tag off">official</span>' : '') + (c.status ? `<span class="tag ${c.status === 'suspected' ? 'w' : 'off'}">${{confirmed: 'Confirmed', reported: 'Reported', suspected: 'Suspected'}[c.status]}</span>` : '') + (c.ai ? '<span class="tag w">AI</span>' : '') + (c.zeroday ? '<span class="tag zd">0-day</span>' : '') + againTag(c);
  return `<div class="it" id="s-${esc(c.id)}"><span class="cat ${c.category}">${CAT[c.category] || 'Other'}</span>
    <div><a class="title" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.title)}</a><span class="lang">${esc((c.lang || '').toUpperCase())}</span>${tags}
    <div class="sub">${esc(srcs.slice(0, 4).join(', '))}${srcs.length > 4 ? ` +${srcs.length - 4}` : ''}${(c.places || []).length ? ' · ' + esc(placeTxt(c)) : ''}</div>${more}</div>
    <span class="when">${ago(c.last)}</span></div>`;
}
// secteur reconnu sur le titre et le résumé (FR, DE, IT, EN) ; une histoire peut en toucher plusieurs
const SECTORS = [
  ['health', 'Hospitals & health', /hospital|clinic|medical|patient|h[oô]pita|h[oô]pitaux|clinique|m[eé]dic|spital|klinik|arztpraxis|gesundheit|ospedal|clinica|\bCHUV\b|\bHUG\b/i],
  ['finance', 'Banks & insurance', /\bbank|banqu|banca|insur|assuranc|versicher|assicuraz|finma|raiffeisen|postfinance|\bUBS\b|fintech|crypto/i],
  ['public', 'Communes & administration', /commune|municipal|gemeinde|comune|canton|kanton|cantone|administration|verwaltung|amministraz|government|[eé]tat\b|staat|fonctionnaire|police|polizei|polizia|federal|f[eé]d[eé]ral|bundes|parlement|tribunal|justice|justiz/i],
  ['infra', 'Critical infrastructure', /energ|[eé]lectri|strom|power grid|water|wasserversorg|transports?\b|railway|\bSBB\b|\bCFF\b|airport|a[eé]roport|flughafen|tunnel|telecom|swisscom|sunrise|infrastru/i],
  ['education', 'Schools & research', /school|universit|[eé]cole|schule|hochschule|scuola|\bEPFL\b|\bETH\b|\bHES\b|research|recherche|forschung/i],
  ['it', 'IT providers', /IT-Dienstleister|prestataire|it (service )?provider|service informatique|h[eé]bergeur|hosting|software|fornitore it/i],
  ['business', 'Companies', /rolex|nestl[eé]|restaurant|gastro|hotel|h[oô]tel|shop|boutique|group\b|company|entreprise|soci[eé]t[eé]|firma|unternehmen|azienda|\bPME\b|\bKMU\b|\bSA\b|\bAG\b|retail|galaxus|industri/i],
];
let SECTOR = null;
const inSector = (c, k) => SECTORS.find(s => s[0] === k)[2].test(`${c.title} ${c.summary || ''}`);
function renderSectors() {
  const base = D.stories.filter(c => inP(c.first, 30) && (KIND === 'all' || (KIND === 'incident' ? c.category === 'incident' : KIND === 'official' ? c.official : c.ai)));
  $('#f-sector').innerHTML = `<button class="${SECTOR ? '' : 'on'}" data-v="">All sectors</button>` + SECTORS.map(([k, l]) => `<button class="${SECTOR === k ? 'on' : ''}" data-v="${k}">${l} · ${base.filter(c => inSector(c, k)).length}</button>`).join('');
  $$('#f-sector button').forEach(b => b.onclick = () => { SECTOR = b.dataset.v || null; LIM = 7; renderFeed(); });
}
function renderMonths() {
  const now = {}, prev = {};
  D.stories.filter(c => inP(c.first, 60)).forEach(c => storyCantons(c).forEach(k => { const m = inP(c.first, 30) ? now : prev; m[k] = (m[k] || 0) + 1; }));
  const keys = [...new Set([...Object.keys(now), ...Object.keys(prev)])].sort((a, b) => (now[b] || 0) - (now[a] || 0));
  // pas de comparaison tant que l'historique ne couvre pas la période précédente
  const enough = D.stories.some(c => !inP(c.first, 45));
  $('#cmonth').innerHTML = `<thead><tr><th>Canton</th><th class="num">Last 30 d</th><th class="num">30 d before</th><th class="num">Change</th></tr></thead><tbody>${keys.slice(0, 26).map(k => { const d = (now[k] || 0) - (prev[k] || 0); return `<tr><td>${esc(CANTONS[k] || k)}</td><td class="num">${now[k] || 0}</td><td class="num">${enough ? prev[k] || 0 : '–'}</td><td class="num">${!enough ? '–' : d > 0 ? '▲ +' + d : d < 0 ? '▼ ' + d : '='}</td></tr>`; }).join('')}</tbody>`;
  const Q = {ZH:'Kantonspolizei Zürich',BE:'Kantonspolizei Bern',LU:'Luzerner Polizei',UR:'Kantonspolizei Uri',SZ:'Kantonspolizei Schwyz',OW:'Kantonspolizei Obwalden',NW:'Kantonspolizei Nidwalden',GL:'Kantonspolizei Glarus',ZG:'Zuger Polizei',FR:'police fribourgeoise',SO:'Kantonspolizei Solothurn',BS:'Kantonspolizei Basel-Stadt',BL:'Polizei Basel-Landschaft',SH:'Schaffhauser Polizei',AR:'Kantonspolizei Appenzell Ausserrhoden',AI:'Kantonspolizei Appenzell Innerrhoden',SG:'Kantonspolizei St.Gallen',GR:'Kantonspolizei Graubünden',AG:'Kantonspolizei Aargau',TG:'Kantonspolizei Thurgau',TI:'polizia cantonale Ticino',VD:'police cantonale vaudoise',VS:'police cantonale valaisanne',NE:'police neuchâteloise',GE:'police genevoise',JU:'police cantonale jurassienne'};
  const last = {};
  D.stories.forEach(c => storyCantons(c).forEach(x => { if (!last[x] || c.first > last[x].first) last[x] = c; }));
  $('#call').innerHTML = `<thead><tr><th>Canton</th><th class="num">Last publication</th><th>Title</th><th>Police</th></tr></thead><tbody>${Object.keys(Q).sort((a, b) => String((last[b] || {}).first || '').localeCompare(String((last[a] || {}).first || '')) || (CANTONS[a] || a).localeCompare(CANTONS[b] || b)).map(x => { const c = last[x], l = x === 'TI' ? 'it' : ['FR','VD','VS','NE','GE','JU'].includes(x) ? 'fr' : 'de';
    return `<tr><td>${esc(CANTONS[x] || x)} <span class="off">${x}</span></td><td class="num">${c ? esc(dshort(c.first)) : '–'}</td><td class="desc">${c ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.title)}</a>` : 'nothing in the data we hold'}</td><td><a href="https://news.google.com/search?q=${encodeURIComponent('"' + Q[x] + '" cyber')}&hl=${l}&gl=CH&ceid=CH:${l}" target="_blank" rel="noopener">search ↗</a></td></tr>`; }).join('')}</tbody>`;
  clip($('#cmonth'), 3); clip($('#call'), 3);
}
/* tableau sans bouton à lui : 7 lignes, puis « Show more » */
function clip(t, n = 7) {
  [...t.tBodies].forEach(tb => { const l = [...tb.rows].filter(x => !x.querySelector('h4')); if (l.length <= n) return;
    l.forEach((x, i) => { x.hidden = i >= n; });
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="${l[0].cells.length}"><button class="more" style="margin:8px auto">Show more · ${l.length - n} more</button></td>`;
    tr.querySelector('button').onclick = () => { l.forEach(x => { x.hidden = false; }); tr.remove(); };
    tb.append(tr); });
}
function feedStories() {
  let s = D.stories.slice();
  if (KIND === 'incident') s = s.filter(c => c.category === 'incident');
  else if (KIND === 'official') s = s.filter(c => c.official);
  else if (KIND === 'ai') s = s.filter(c => c.ai);
  if (CANTON) s = s.filter(c => storyCantons(c).has(CANTON));
  if (SECTOR) s = s.filter(c => inSector(c, SECTOR));
  return s.sort((a, b) => (b.last || '').localeCompare(a.last || ''));
}
function renderFeed() {
  $$('#f-kind button').forEach(b => b.classList.toggle('on', b.dataset.v === KIND));
  const ch = $('#f-canton'); ch.hidden = !CANTON;
  if (CANTON) { ch.innerHTML = `📍 ${esc(CANTONS[CANTON] || CANTON)} <button aria-label="Remove canton filter">✕</button>`; $('button', ch).onclick = () => { CANTON = null; renderFeed(); renderCantons(); }; }
  renderSectors();
  const s = feedStories();
  $('#feed').innerHTML = s.length ? s.slice(0, LIM).map(storyItem).join('') : emptyOrLate('Nothing in the last 90 days for this filter.');
  const b = $('#feed-more'); b.hidden = s.length <= 12;
  b.textContent = LIM >= s.length ? 'Show fewer' : `Show more (${s.length - LIM} left)`;
  b.onclick = () => { LIM = LIM >= s.length ? 7 : LIM + 24; renderFeed(); };
  if (CMAP) renderCantons();
  const days = (D.per_day || []).slice(-30);
  barChart($('#chart-days'), days.map(d => dshort(d.date)), [days.map(d => d.incident || 0), days.map(d => d.other || 0)], [CV('--red'), CV('--violet2')], {h: 200});
}

/* ---------- attaques maintenant ---------- */
/* a major story: at least 4 articles from 3 different sources in the last days, however old the attack is */
const fresh = (c, days) => (c.articles || []).filter(x => x.published && inP(x.published, days));
const big = (c, days = 3) => { const a = fresh(c, days); return a.length > 3 && new Set(a.map(x => x.source)).size > 2; };
function renderAttacks() {
  const row = (title, href, ext, date, sub) => `<div class="row"><div><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(title)}</a><small>${esc(sub)}</small></div><span class="when">${date ? ago(date) : ''}</span></div>`;
  // an older attack with a major new development (at least 4 articles from 3 sources in 3 days) stays in this list; the counters still ignore it
  const inc = D.stories.filter(c => c.category === 'incident' && (inP(c.first, 14) || (inP(c.first, 90) && big(c)))).sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 6);
  const infra = D.stories.filter(c => inP(c.first, 30) && inSector(c, 'infra')).sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 6);
  $('#infra-list').innerHTML = infra.length ? infra.map(c => row(c.title, c.link, true, c.last, [(c.places || []).join(', '), `${(c.sources || []).length} source${(c.sources || []).length > 1 ? 's' : ''}`].filter(Boolean).join(' · '))).join('') : '<div class="empty">No story on critical infrastructure in the last 30 days.</div>';
  const sub = c => [placeTxt(c), new Date(c.last) - new Date(c.first) > 3 * 864e5 ? `began ${dshort(c.first)}, covered again` : '', `${(c.sources || []).length} source${(c.sources || []).length > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
  $('#att-ew').innerHTML = inc.length ? inc.map(c => row(c.title, c.link, true, c.last, sub(c))).join('')
    : emptyOrLate('No Swiss cyberattack reported in the last 14 days.');
  if (inc.length < 3) {   // a quiet fortnight: the last incidents before it, shown below and never counted
    const early = D.stories.filter(c => c.category === 'incident' && !inP(c.first, 14)).sort((a, b) => (b.first || '').localeCompare(a.first || '')).slice(0, 3);
    if (early.length) $('#att-ew').insertAdjacentHTML('beforeend', '<p class="hint" style="margin:12px 0 4px">Earlier · not counted in the last 14 days</p>' +
      early.map(c => row(c.title, c.link, true, c.first, placeTxt(c))).join(''));
  }
  const ew = D.stories.filter(c => c.ai && ['incident', 'claim'].includes(c.category) && inP(c.first, 14)).map(c => ({t: c.title, h: c.link, d: c.last, s: (c.sources || []).map(SRC).slice(0, 2).join(', ')}));
  const ai = ((A && A.attacks && A.attacks.ch) || []).map(x => ({t: x.title, h: x.link, d: x.date || x.published, s: 'AI Threat Watch'}));
  const all = oneEach([...ew, ...ai]).sort((a, b) => String(b.d || '').localeCompare(String(a.d || ''))).slice(0, 6);
  $('#att-ai').innerHTML = all.length ? all.map(x => row(x.t, x.h, true, x.d, x.s)).join('') : '<div class="empty">No AI-driven attack reported in Switzerland in the last 14 days.</div>';
}

/* same attack told by both feeds (« La Vaudoise… » / « Cyberattaque Vaudoise… »): one line. Same organisation name within 5 days */
const NOT_ORG = /^(cyber.*|hacker.*|hack.*|angriff.*|attacke|attaque.*|attack.*|daten.*|donn.*|data|mehr|opfer|europa|europe|swiss|suisse|schweiz.*|switzerland|svizzera|assurances?|versicherung|banks?|banque|insurance|threats?|breaks|record|assisted|intensify|artificial|intelligence|lausanne|gen[eè]ve|geneva|genf|zurich|z[uü]rich|basel|b[aâ]le|bern|berne|valais|wallis|luzern|lucerne|lugano|ticino|tessin|vaud|winterthur|anche|nach|kunden|unternehmen)$/i;
const orgNames = t => new Set((String(t).match(/[A-ZÀ-Ý][A-Za-zÀ-ÿ&]{3,}/g) || []).filter(w => !NOT_ORG.test(w)).map(w => w.toLowerCase()));
function oneEach(rows) {   // rows: {t, d}; the first one wins
  const kept = [];
  rows.forEach(x => {
    const n = orgNames(x.t), k = x.t.toLowerCase().slice(0, 60);
    if (!kept.some(y => y.k === k || (Math.abs(new Date(x.d) - new Date(y.x.d)) < 5 * 864e5 && [...n].some(w => y.n.has(w))))) kept.push({x, n, k});
  });
  return kept.map(y => y.x);
}

/* ---------- IA ---------- */
function renderAI() {
  const ew = D.stories.filter(c => c.ai && ['incident', 'claim'].includes(c.category)).map(c => ({title: c.title, link: c.link, ext: true, date: c.last, src: (c.sources || []).map(SRC).slice(0, 2).join(', ')}));
  const ai = ((A && A.attacks && A.attacks.ch) || []).map(x => ({title: x.title, link: x.link, ext: true, date: x.date || x.published, src: 'AI Threat Watch'}));
  const rows = oneEach([...ew, ...ai].map(x => ({...x, t: x.title, d: x.date})))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).slice(0, 7);
  $('#ai-ch').innerHTML = rows.length ? rows.map(x => `<div class="row"><div><a href="${esc(x.link)}"${x.ext ? ' target="_blank" rel="noopener"' : ` onclick="KIND='ai';CANTON=null;LIM=7;renderFeed()"`}>${esc(x.title)}</a><small>${esc(x.src)}</small></div><span class="when">${x.date ? ago(x.date) : ''}</span></div>`).join('')
    : '<div class="empty">No AI-related Swiss story in the last 90 days.</div>';
  const cv = (A && A.cves && A.cves.dangerous) || [];
  $('#ai-cves').innerHTML = cv.length ? cv.slice(0, 6).map(r => `<div class="row"><div><a href="${AI}/?cve=${encodeURIComponent(r.cve)}" target="_blank" rel="noopener"><b>${esc(r.cve)}</b></a><small>${esc(r.what)}</small></div><span><span class="badge-c ${sevC(r.cvss)}">${r.cvss ?? '–'}</span> <small class="off">EPSS ${r.epss ?? '–'} %</small></span></div>`).join('')
    : '<div class="empty">AI Threat Watch data unavailable right now.</div>';
}

/* ---------- ransomware ---------- */
function renderRansomware() {
  const rw = D.ransomware || {}, w = rw.world || {};
  if (!rw.ok) { $('#chart-rw').innerHTML = '<div class="empty">Temporarily unavailable, retrying at the next update (every 30 minutes).</div>'; return; }
  $('#rw-kpis').innerHTML = kpi('Claims · 30 d', fmt(rw.count30), `${delta(rw.count30, rw.prev30)} vs previous 30 days`, 'var(--amber)') +
    kpi('Claims · this year', fmt(rw.year), '', 'var(--amber)') +
    kpi('World rank · 30 d', w.ch_rank ? '#' + w.ch_rank : '–', w.covered ? `of ${w.covered} countries` : '', 'var(--violet)') +
    kpi('Most active group · 30 d', esc((rw.top30 || {}).group || '–'), (rw.top30 || {}).count ? `${rw.top30.count} claims` : '', 'var(--violet)');
  const wk = rw.weeks || [];
  barChart($('#chart-rw'), wk.map(x => dshort(x.week)), [wk.map(x => x.count)], [CV('--amber')], {h: 220});
  const l24 = (rw.last24 || []).filter(x => refNow() - new Date(x.when) < 864e5), r24 = $('#rw-24h');
  if (r24) {
    r24.hidden = !l24.length;
    r24.innerHTML = l24.length ? `<span class="tag w" style="margin:0 6px 0 0">${l24.length} new · 24 h</span>` +
      l24.map(x => `${esc(x.group)}${x.sector && !/^not\s/i.test(x.sector) ? ' · ' + esc(x.sector) : ''} (${ago(x.when)})`).join(', ') : '';
  }
  $('#rw-groups').innerHTML = hbars((rw.groups90 || []).slice(0, 7));
  $('#rw-sectors').innerHTML = hbars((rw.sectors90 || []).filter(x => !/^not\s/i.test(x[0])).slice(0, 7));
  const gs = (D.groups || []).slice().sort((a, b) => b.ch90 - a.ch90).slice(0, 9);
  $('#groups').innerHTML = gs.length ? gs.map(g => `<div class="card"><h3>${esc(g.name)}</h3><p><b style="color:var(--amber)">${g.ch90}</b> Swiss claim${g.ch90 > 1 ? 's' : ''} · 90 days · ${fmt(g.world30)} worldwide · 30 days</p>${(g.sectors_ch || []).length ? `<p>Swiss sectors: ${esc(g.sectors_ch.slice(0, 3).map(x => x[0]).join(', '))}</p>` : ''}${g.url ? `<p><a href="${esc(g.url)}" target="_blank" rel="noopener">Group profile →</a></p>` : ''}</div>`).join('')
    : '<div class="empty">No group claimed a Swiss victim in the last 90 days.</div>';
}

/* ---------- phishing ---------- */
let phAll = false;
function renderPhishing() {
  const ph = D.phishing || {}, agg = ph.ch || {}, items = ph.items || [];
  const fresh = i => i.baseline ? '<span class="off">listed</span>' : ago(i.first);
  const src = i => String(i.issuer || '').startsWith('reported') ? String(i.issuer).split('· ').pop() : 'new certificate';
  $('#ph-table').innerHTML = `<thead><tr><th>Domain (defanged)</th><th>Imitates</th><th>Source</th><th class="num">Seen</th></tr></thead><tbody>${
    items.length ? items.slice(0, phAll ? 40 : 7).map(i => `<tr><td><code>${esc(i.domain)}</code>${vt(i.domain)}</td><td>${esc(i.brand)}</td><td class="desc">${esc(src(i))}</td><td class="num">${fresh(i)}</td></tr>`).join('')
    : '<tr><td colspan="4"><div class="empty">No new domain imitating a Swiss brand right now.</div></td></tr>'}</tbody>` +
    (items.length > 7 ? `<tbody><tr><td colspan="4"><button class="more" id="ph-more" style="margin:8px auto">${phAll ? 'Show fewer' : `Show all ${items.length}`}</button></td></tr></tbody>` : '');
  const b = $('#ph-more'); if (b) b.onclick = () => { phAll = !phAll; renderPhishing(); };
  $('#ph-brands').innerHTML = `<p class="big"><b>${fmt(agg.active)}</b> active phishing domains imitating Swiss brands</p><p class="hint">${fmt(agg.count7)} new in the last 7 days</p>` + hbars((agg.by_brand || []).slice(0, 12));
}

/* ---------- exposition ---------- */
function spark(series) {
  const v = (series || []).map(x => x[1]); if (v.length < 2) return '';
  const min = Math.min(...v), max = Math.max(...v), W = 110, H = 26;
  const pts = v.map((y, i) => `${(i / (v.length - 1) * W).toFixed(1)},${(H - 3 - (max === min ? .5 : (y - min) / (max - min)) * (H - 6)).toFixed(1)}`).join(' ');
  return `<svg class="spark" width="${W}" height="${H}"><polyline points="${pts}" fill="none" stroke="${CV('--violet')}" stroke-width="1.5"/></svg>`;
}
function renderExposure() {
  const ex = D.exposure || {};
  if (!ex.ok || !(ex.rows || []).length) { $('#exposure').hidden = true; $('#nav a[href="#exposure"]').hidden = true; return; }
  $('#ex-table').innerHTML = `<thead><tr><th>Product / service</th><th class="num">Swiss hosts</th><th class="num">vs 1 week ago</th><th>Trend</th><th class="num">World rank</th></tr></thead><tbody>${
    ex.rows.map(r => `<tr><td>${esc(r.label)}</td><td class="num">${fmt(r.total)}</td><td class="num">${r.week_ago == null ? '<span class="off">building history</span>' : delta(r.total, r.week_ago)}</td><td>${spark(r.series) || '<span class="off">–</span>'}</td><td class="num">${r.world_rank ? '#' + r.world_rank : '<span class="off">–</span>'}</td></tr>`).join('')}</tbody>`; clip($('#ex-table'));
}

/* ---------- failles ---------- */
function renderVulns() {
  const ep = r => r.epss && r.epss.epss != null ? (r.epss.epss * 100).toFixed(1) + ' %' : '–';
  const row = (r, what) => `<div class="row"><div><a href="${EW}/?cve=${encodeURIComponent(r.cve)}" target="_blank" rel="noopener"><b>${esc(r.cve)}</b></a>${r.ransomware ? ' <span class="tag zd">ransomware</span>' : ''}<small>${esc(what)}</small></div><span><span class="badge-c ${sevC(r.cvss || 0)}">${r.cvss ?? '–'}</span> <small class="off">EPSS ${ep(r)}</small></span></div>`;
  const kev = ((D.kev || {}).latest || []).slice(0, 7);
  $('#kev').innerHTML = kev.length ? kev.map(r => row(r, [r.vendor, r.product].filter(Boolean).join(' ') + (r.added ? ' · added to KEV ' + r.added : ''))).join('') : '<div class="empty">No data</div>';
  const AUTH = s => s === 'ncsc' || s === 'admin' || s.startsWith('gnews-police');
  const CYB = /cyber|hack|phish|ransom|malware|fraud|betrug|escroq|truffa|piratage|attaque|angriff|attacco|sécurité|sicherheit|sicurezza|vulnerab|faille|lücke|ncsc|bacs|daten|données|dati|password|mot de passe|deepfake|\bia\b|\bki\b|\bai\b/i;
  const w = D.stories.filter(c => (c.sources || []).some(AUTH) && CYB.test(c.title)).sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 7);
  $('#warn').innerHTML = w.length ? w.map(c => `<div class="row"><div><a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.title)}</a><small>${esc((c.sources || []).map(SRC).slice(0, 2).join(', '))}</small></div><span class="when">${ago(c.last)}</span></div>`).join('')
    : '<div class="empty">No warning from Swiss authorities in the last 90 days.</div>';
}

/* ---------- web et malware ---------- */
let CFDAYS = 30;
function renderWeb() {
  const cf = D.cloudflare || {}, s = (cf.series || []).slice(-CFDAYS), usual = cf.median || 0;
  if (cf.ok && s.length) {
    const avg = s.reduce((a, x) => a + (x.share || 0), 0) / s.length, odd = s.filter(x => x.unusual);
    $('#cf-big').innerHTML = CFDAYS === 30 ? `<b>${(cf.share30 ?? avg).toFixed(2)} %</b> of the world’s mitigated web attacks · 30 days · <span class="off">#${cf.rank30 ?? '–'} worldwide</span>`
      : `<b>${avg.toFixed(2)} %</b> of the world’s mitigated web attacks · ${s.length} days · <span class="off">daily average</span>`;
    barChart($('#chart-cf'), s.map(x => dshort(x.date)), [s.map(x => +(x.share || 0).toFixed(3))], [i => CV(s[i].unusual ? '--amber' : '--violet2')], {h: 200, yfmt: v => v + ' %', ref: usual});
    $('#cf-odd').textContent = (usual ? `Usual level: ${usual.toFixed(2)} % · ` : '') + (odd.length ? `${odd.length} unusual day${odd.length > 1 ? 's' : ''}: ${odd.map(x => dshort(x.date)).join(', ')}` : 'No unusual day in this period.');
  } else $('#chart-cf').innerHTML = '<div class="empty">Temporarily unavailable.</div>';
  const tf = (D.threatfox || {}).swiss || [], fam = {};
  tf.forEach(x => { fam[x.malware] = (fam[x.malware] || 0) + 1; });
  $('#tf-big').innerHTML = `<b>${fmt(tf.length)}</b> malware indicators on Swiss domains`;
  $('#tf-fam').innerHTML = hbars(Object.entries(fam).sort((a, b) => b[1] - a[1]).slice(0, 7));
}


/* ---------- bandeau LIVE ---------- */
function renderTicker() {
  const items = [];
  D.stories.filter(c => c.category === 'incident').slice().sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 8)
    .forEach(c => items.push({k: 'incident', l: 'INCIDENT', t: c.title, u: c.link, d: c.last}));
  D.stories.filter(c => (c.sources || []).some(s => s === 'ncsc' || s === 'admin' || String(s).startsWith('gnews-police')) && c.category !== 'incident').slice().sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 4)
    .forEach(c => items.push({k: 'advisory', l: 'AUTHORITY', t: c.title, u: c.link, d: c.last}));
  const rw = D.ransomware || {};
  if (rw.ok && rw.top30) items.push({k: 'rw', l: 'RANSOMWARE', t: `${rw.count30} Swiss claims in 30 days · most active: ${rw.top30.group}`, u: '#ransomware', d: D.generated});
  ((D.kev || {}).latest || []).slice(0, 4).forEach(r => items.push({k: 'kev', l: 'EXPLOITED', t: `${r.cve} · ${r.vendor} ${r.product}`, u: `${EW}/?cve=${encodeURIComponent(r.cve)}`, d: (r.added || '') + 'T12:00:00Z'}));
  ((A && A.attacks && A.attacks.ch) || []).slice(0, 3).forEach(x => items.push({k: 'alert', l: 'AI ATTACK', t: x.title, u: x.link, d: x.date || x.published || D.generated}));
  D.stories.filter(c => c.ai && ['incident', 'claim'].includes(c.category)).slice().sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 2)
    .forEach(c => items.push({k: 'alert', l: 'AI', t: c.title, u: c.link, d: c.last}));
  ((D.phishing || {}).items || []).slice(0, 3).forEach(i => items.push({k: 'alert', l: 'PHISHING', t: `${i.domain} imitates ${i.brand}`, u: '#phishing', d: i.first || D.generated}));
  const ph = (D.phishing || {}).ch || {};
  if (ph.active) items.push({k: 'alert', l: 'PHISHING', t: `${ph.active} active domains imitating Swiss brands`, u: '#phishing', d: D.generated});
  // the same attack never runs twice in the band
  const news = oneEach(items.filter(i => ['INCIDENT', 'AI', 'AI ATTACK'].includes(i.l)));
  items.splice(0, items.length, ...items.filter(i => !['INCIDENT', 'AI', 'AI ATTACK'].includes(i.l) || news.includes(i)));
  items.sort((a, b) => String(b.d).localeCompare(String(a.d)));
  if (!items.length) { $('#ticker').hidden = true; return; }
  const h = items.map(i => `<a href="${esc(i.u)}"${i.u.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}><span class="k ${i.k}">${esc(i.l)}</span>${esc(i.t)}</a>`).join('');
  const mv = $('#tk-move'); mv.innerHTML = h + h; mv.style.setProperty('--tk-dur', `${Math.max(40, items.length * 7)}s`);
}

/* ---------- recherche (Ctrl K) ---------- */
let SIDX = [], sSel = 0;
function buildIndex() {
  SIDX = [];
  D.stories.forEach(c => SIDX.push({t: c.title, s: `${CAT[c.category] || ''} · ${(c.places || []).join(', ')} · ${ago(c.last)}`, u: c.link, ext: true}));
  Object.entries(CANTONS).forEach(([k, n]) => SIDX.push({t: `${n} (${k})`, s: 'Canton · show its news', act: () => pickCanton(k)}));
  ((D.kev || {}).latest || []).forEach(r => SIDX.push({t: `${r.cve} · ${r.vendor} ${r.product}`, s: 'Exploited vulnerability', u: `${EW}/?cve=${encodeURIComponent(r.cve)}`, ext: true}));
  (D.groups || []).forEach(g => SIDX.push({t: g.name, s: `Ransomware group · ${g.ch90} Swiss claims · 90 days`, u: g.url, ext: true}));
  ((D.phishing || {}).items || []).forEach(i => SIDX.push({t: i.domain, s: `Phishing · imitates ${i.brand}`, u: '#phishing'}));
  ((D.rvm || {}).rows || []).forEach(r => SIDX.push({t: `${r.cves.join(', ')} · ${r.product}`, s: `Used by ransomware: ${r.groups.slice(0, 3).join(', ')}`, u: `${EW}/#entrypoints`, ext: true}));
}
function runSearch() {
  const q = $('#sq').value.trim().toLowerCase(), terms = q.split(/\s+/).filter(Boolean);
  const res = terms.length ? SIDX.filter(x => terms.every(t => (x.t + ' ' + x.s).toLowerCase().includes(t))).slice(0, 40) : [];
  sSel = 0;
  $('#sres').innerHTML = res.length ? res.map((x, i) => `<a class="sr${i ? '' : ' on'}" data-i="${i}" href="${esc(x.u || '#')}"${x.ext ? ' target="_blank" rel="noopener"' : ''}>${esc(x.t)}<small>${esc(x.s)}</small></a>`).join('') : (q ? '<div class="empty">No result.</div>' : '');
  $$('#sres .sr').forEach((a, i) => a.onclick = e => { const x = res[i]; if (x.act) { e.preventDefault(); x.act(); } $('#sdlg').close(); });
  $('#sres')._res = res;
}
function openSearch() { if (!SIDX.length) buildIndex(); $('#sdlg').showModal(); $('#sq').value = ''; runSearch(); $('#sq').focus(); }
$('#sbtn').onclick = openSearch;
if (location.hash === '#search') { let n = 0; const t = setInterval(() => { if (D) { clearInterval(t); openSearch(); } else if (++n > 40) clearInterval(t); }, 250); }
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (D) openSearch(); } });
$('#sq').addEventListener('input', runSearch);
$('#sq').addEventListener('keydown', e => {
  const a = $$('#sres .sr'); if (!a.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sSel = (sSel + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length; a.forEach((x, i) => x.classList.toggle('on', i === sSel)); a[sSel].scrollIntoView({block: 'nearest'}); }
  if (e.key === 'Enter') { e.preventDefault(); a[sSel].click(); }
});

/* ---------- mode mur ---------- */
let wallT = null;
function wall(on) {
  document.body.classList.toggle('wall', on); clearInterval(wallT);
  if (!on) { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); return; }
  try { document.documentElement.requestFullscreen(); } catch (e) {}
  const views = ['#overview', '#attacks', '#cantons', '#ransomware', '#phishing', '#vulnerabilities'];
  let i = 0; const go = () => { $(views[i % views.length]).scrollIntoView({behavior: 'smooth'}); i++; };
  go(); wallT = setInterval(go, 20000);
}
$('#wallbtn').onclick = () => wall(!document.body.classList.contains('wall'));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('wall')) wall(false); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('wall')) wall(false); });

/* ---------- retour en haut ---------- */
(() => { const b = $('#totop'); if (!b) return; const upd = () => b.classList.toggle('show', scrollY > 900); addEventListener('scroll', upd, {passive: true}); upd(); b.onclick = () => scrollTo({top: 0, behavior: 'smooth'}); })();


/* ---------- maintenant (panneau du haut) ---------- */
function renderNow() {
  const by = (f) => D.stories.filter(f).sort((a, b) => (b.last || '').localeCompare(a.last || ''))[0];
  const AUTHS = s => s === 'ncsc' || s === 'admin' || String(s).startsWith('gnews-police');
  // the two most covered attacks of the last 24 hours; on a quiet day, the latest one
  const lead = D.stories.filter(c => c.category === 'incident' && big(c, 1)).sort((a, b) => fresh(b, 1).length - fresh(a, 1).length || (b.last || '').localeCompare(a.last || '')).slice(0, 2);
  const inc = by(c => c.category === 'incident'), off = by(c => (c.sources || []).some(AUTHS) && c.category !== 'incident'), ai = by(c => c.ai);
  const day = D.stories.filter(c => c.category === 'incident' && refNow() - new Date(c.first) < 864e5).length;
  const rw = D.ransomware || {}, wk = (rw.weeks || []).slice(-1)[0], ph = ((D.phishing || {}).items || [])[0];
  const rows = [
    `<a class="row" href="#incidents"><span class="l">Swiss incidents reported in the last 24 h</span><b class="big2">${day}</b></a>`,
    lead.length ? `<div class="row"><span class="l">Main Swiss incidents · last 24 h</span>${lead.map(c => `<a href="${esc(c.link)}" target="_blank" rel="noopener" style="display:block;color:inherit;margin-bottom:6px"><b>${esc(c.title)}</b></a>`).join('')}</div>`
      : inc ? `<a class="row" href="${esc(inc.link)}" target="_blank" rel="noopener"><span class="l">Latest Swiss incident · ${ago(inc.last)}</span><b>${esc(inc.title)}</b></a>` : '',
    off ? `<a class="row" href="${esc(off.link)}" target="_blank" rel="noopener"><span class="l">Latest official warning · ${ago(off.last)}</span><b>${esc(off.title)}</b></a>` : '',
    wk ? `<a class="row" href="#ransomware"><span class="l">Ransomware claims · last 7 days</span><b>${rw.count7 ?? wk.count} Swiss organisation${(rw.count7 ?? wk.count) === 1 ? '' : 's'}${rw.top30 ? ` <span class="off" style="font-weight:400">· most active: ${esc(rw.top30.group)}</span>` : ''}</b></a>` : '',
    ph ? `<a class="row" href="#phishing"><span class="l">Latest phishing domain · imitates ${esc(ph.brand)}</span><b><code>${esc(ph.domain)}</code></b></a>` : '',
    ai ? `<a class="row" href="#ai"><span class="l">Latest AI-related story · ${ago(ai.last)}</span><b>${esc(ai.title)}</b></a>` : '',
  ].join('');
  $('#now').innerHTML = `<h3><span class="livedot"></span> Right now in Switzerland</h3>${rows}`;
}

/* ---------- fuites de données suisses (HIBP) ---------- */
function renderBreaches() {
  const b = D.breaches || {}, rows = b.rows || [];
  if (!b.ok || !rows.length) { $('#breaches').hidden = true; $('#nav a[href="#breaches"]').hidden = true; return; }
  const day = s => s ? new Date(s).toLocaleDateString(LOC, {day: 'numeric', month: 'short', year: 'numeric'}) : '–';
  $('#br-table').innerHTML = `<thead><tr><th>Organisation</th><th class="num">Accounts</th><th>Data exposed</th><th class="num">Breach date</th></tr></thead><tbody>${
    rows.map(r => `<tr><td><a href="https://haveibeenpwned.com/Breach/${encodeURIComponent(r.name)}" target="_blank" rel="noopener"><b>${esc(r.title)}</b></a>${r.sensitive ? ' <span class="tag" title="Marked sensitive by Have I Been Pwned: its public search does not show who is affected">sensitive</span>' : ''}<div class="desc">${esc(r.domain)}</div></td>
    <td class="num"><b>${fmt(r.count)}</b></td><td class="desc">${esc(r.classes.slice(0, 5).join(', '))}${r.classes.length > 5 ? ` +${r.classes.length - 5}` : ''}</td><td class="num">${day(r.breach_date)}</td></tr>`).join('')}</tbody>`;
}

/* ---------- infostealers ---------- */
const STL = /stealer|lumma|vidar|redline|raccoon|rhadamanthys|risepro|\bamos\b|banshee|agent ?tesla|snake ?keylogger|formbook|infostealer|info-stealer|identifiants volés|zugangsdaten|passwörter gestohlen|credenziali rubate/i;
function renderStealers() {
  const T = D.threatfox || {}, B = D.abusech || {}, c2 = T.stealers || [], smp = B.bazaar_stealers || [];
  if (!c2.length && !smp.length) { $('#infostealers').hidden = true; $('#nav a[href="#infostealers"]').hidden = true; return; }
  const news = D.stories.filter(c => STL.test(c.title)).sort((a, b) => (b.last || '').localeCompare(a.last || '')).slice(0, 6);
  $('#is-kpis').innerHTML = kpi('Stealer servers on .ch sites · 7 d', fmt(T.stealers_ch), 'hacked Swiss websites, not named', 'var(--red)') + kpi('Stealer command servers · 7 d', fmt(T.stealers7), 'worldwide', 'var(--amber)') +
    kpi('New stealer samples · 7 d', fmt(B.bazaar_stealers7), 'worldwide', 'var(--amber)') + kpi('Most active family', esc((c2[0] || smp[0] || ['–'])[0]), '', 'var(--violet)');
  $('#is-c2').innerHTML = hbars(c2.slice(0, 7)); $('#is-smp').innerHTML = hbars(smp.slice(0, 7));
  $('#is-news').innerHTML = news.length ? news.map(c => `<div class="row"><div><a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.title)}</a><small>${esc((c.sources || []).map(SRC).slice(0, 2).join(', '))}</small></div><span class="when">${ago(c.last)}</span></div>`).join('')
    : '<div class="empty">No Swiss infostealer story in the last 90 days.</div>';
}


/* --- note de rançon : quel groupe ? --- */
function renderNotes() {
  const R = D.rnotes || {}, q = document.getElementById('rn-q'), out = document.getElementById('rn-res');
  if (!q || !out) return;
  if (!R.ok) { document.getElementById('hit').querySelector('#rn-q').closest('.card').hidden = true; return; }
  const run = () => {
    const t = q.value.trim().toLowerCase().replace(/[\[\]]/g, '');
    const rows = (t.length < 3 ? R.rows.slice(0, 8) : R.rows.filter(([n]) => n.toLowerCase().replace(/[\[\]]/g, '').includes(t))).slice(0, 12);
    out.innerHTML = rows.length ? rows.map(([n, g]) => `<div class="row"><div><code>${esc(n)}</code><small>${g.map(x => `<a href="https://www.ransomware.live/group/${encodeURIComponent(x)}" target="_blank" rel="noopener">${esc(x)}</a>`).join(' · ')}</small></div><span class="when">${g.length} group${g.length > 1 ? 's' : ''}</span></div>`).join('')
      : '<div class="empty">No known group uses this file name. Try ID Ransomware.</div>';
  };
  q.oninput = run; run();
}

/* ---------- démarrage ---------- */
function openFromUrl() {
  const q = new URLSearchParams(location.search), id = q.get('story');
  if (!id) return;
  const c = D.stories.find(x => String(x.id) === id);
  if (!c) return;
  $('#gdlg-body').innerHTML = `<h3 style="text-transform:none">${esc(c.title)}</h3><p class="desc">${esc(CAT[c.category] || '')} · first seen ${esc((c.first || '').slice(0, 10))} · last update ${ago(c.last)}</p>
    <ul class="plain">${(c.articles || []).map(a => `<li><a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.title)}</a> <span class="desc">· ${esc(SRC(a.source))}</span></li>`).join('')}</ul>${typeof clxGuides === 'function' ? clxGuides(c.title, true) : ''}
    ${['incident', 'claim'].includes(c.category) ? `<p class="src"><a href="https://exploitwatch.net/history.html?id=${encodeURIComponent(c.id)}&m=${esc((c.first || '').slice(0, 7))}">Timeline of this attack →</a></p>` : ''}`;
  $('#gdlg').showModal();
}

/* annonces obligatoires au NCSC (R3) : chiffres officiels par mois, cachés tant qu'il n'y en a pas */
function renderOfcs() {
  const o = D.ofcs_reports || {}, card = $('#ofcs-card');
  if (!card) return;
  card.hidden = !o.ok;
  if (!o.ok) return;
  const rows = o.months.slice(-12);
  const mlabel = k => new Date(k + '-01T12:00:00Z').toLocaleDateString(LOC, {month: 'short', year: '2-digit'});
  const ml = k => new Date(k + '-01T12:00:00Z').toLocaleDateString(LOC, {month: 'long', year: 'numeric'});
  const prev = o.months.length > 1 ? o.months[o.months.length - 2].count : null;
  $('#ofcs-sum').innerHTML = `<b>${fmt(o.last.count)}</b> attacks reported in ${ml(o.last.month)}${prev != null ? ` ${delta(o.last.count, prev)} vs the month before` : ''}.`;
  barChart($('#chart-ofcs'), rows.map(r => mlabel(r.month)), [rows.map(r => r.count)], [CV('--violet')], {h: 200});
  $('#ofcs-types').innerHTML = (o.types || []).length ? `<h4 style="margin:0 0 6px">Types of attack · ${esc(o.types_year)} (%)</h4>` + hbars(o.types.map(t => [t.type, t.percent])) : '';
  $('#ofcs-when').textContent = o.read_at ? `Figures checked ${dshort(o.read_at)}.` : '';
}
function renderAlerts() {   // [CH] est retiré : toute la page parle de la Suisse
  showAlerts(D.alert_feed && D.alert_feed.map(a => ({...a, title: a.id.startsWith('phish:') ? TT(a.title) : a.title.replace(/^\[CH\] /, '')})), D.generated);
}
function renderAll() {
  const safe = f => { try { f(); } catch (e) { console.error(f.name, e); } };
  [renderHead, renderNow, renderTicker, renderAlerts, renderAttacks, renderStealers, renderBreaches, renderNotes, renderCantons, renderMonths, renderFeed, renderAI, renderRansomware, renderPhishing, renderExposure, renderVulns, renderWeb, renderOfcs, openFromUrl].forEach(safe);
}
$$('#period button').forEach(b => b.onclick = () => { PERIOD = +b.dataset.v; $$('#period button').forEach(x => x.classList.toggle('on', x === b)); renderCantons(); });
$$('#cf-days button').forEach(b => b.onclick = () => { CFDAYS = +b.dataset.v; $$('#cf-days button').forEach(x => x.classList.toggle('on', x === b)); if (D) renderWeb(); });
$$('#metric button').forEach(b => b.onclick = () => { METRIC = b.dataset.v; $$('#metric button').forEach(x => x.classList.toggle('on', x === b)); renderCantons(); });
$$('#f-kind button').forEach(b => b.onclick = () => { KIND = b.dataset.v; LIM = 7; renderFeed(); });
fetch('/cantons.json').then(r => r.json()).then(j => { CMAP = j; if (D) renderCantons(); }).catch(() => {});
Promise.all([
  fetch(EW + '/swiss.json', {cache: 'no-cache'}).then(r => r.json()),
  fetch(AI + '/summary.json', {cache: 'no-cache'}).then(r => r.json()).catch(() => null),
])
  .then(([d, a]) => {   // ici, chaque titre reste dans sa langue (les sites mondiaux affichent l'anglais)
    const own = x => { if (x && typeof x === 'object') { if (x.orig) { x.title = x.orig; delete x.orig; } Object.values(x).forEach(own); } };
    own(a); D = d; A = a; renderAll(); })
  .catch(() => { $('#kpis').innerHTML = '<div class="empty">Data temporarily unavailable, retrying at the next update (every 30 minutes).</div>'; });

/* ---------- newsletter ---------- */
(function () {
  const f = $('#nlf'); if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const em = f.email.value.trim(), ws = $$('input[name=w]', f).filter(x => x.type === 'hidden' || x.checked).map(x => x.value);
    if (!em || !ws.length) { alert(TT('Choose at least one newsletter.')); return; }
    ws.forEach(u => { const d = new FormData(); d.append('email', em); d.append('tag', 'swissthreatwatch'); d.append('embed', '1');
      fetch('https://buttondown.com/api/emails/embed-subscribe/' + u, {method: 'POST', body: d, mode: 'no-cors'}).catch(() => {}); });
    f.hidden = true; $('#nlok').hidden = false;
  });
})();
/* une page par canton */
{ const el = document.querySelector('#c-pick'); if (el) {
  for (const [k, v] of Object.entries(CANTONS).sort((a, b) => a[1].localeCompare(b[1]))) el.append(new Option(v, k));
  el.onchange = () => { if (el.value) location.href = '/canton.html?canton=' + el.value; };
  addEventListener('pageshow', e => { if (e.persisted) el.value = ''; }); } }
