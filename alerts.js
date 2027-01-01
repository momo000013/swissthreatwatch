/* « Active alerts » : même affichage que sur ExploitWatch. Fichier identique sur The Threat Watch, AI Threat Watch et Swiss Threat Watch.
   showAlerts(liste, heure des données) ; liste absente = données indisponibles, jamais « aucune alerte ». */
'use strict';
(() => {
  const KIND = {kev: 'Exploited', crit: 'Critical CVE', story: 'Incident', ai: 'AI attack', phish: 'Phishing'};
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const url = u => /^https?:\/\//.test(u || '') ? u : '#alerts';
  const kindOf = a => a.id.split(':')[0];
  const ago = iso => {
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} h ago`;
    const d = Math.round(s / 86400); return d === 1 ? 'yesterday' : `${d} days ago`;
  };
  let kind = null, limit = 7;
  window.showAlerts = (all, generated) => {
    const list = $('#alert-list'), chips = $('#alert-chips'), more = $('#alert-more'), count = $('#alert-count');
    if (!list) return;
    if (!Array.isArray(all)) { list.innerHTML = '<div class="empty">Temporarily unavailable, retrying at the next update.</div>'; chips.innerHTML = ''; count.textContent = ''; more.hidden = true; return; }
    const now = Date.parse(generated) || Date.now();
    count.textContent = all.filter(a => now - new Date(a.first) < 864e5).length || '';   // pastille : levées depuis 24 h
    const draw = () => {
      const kinds = {};
      all.forEach(a => { kinds[kindOf(a)] = (kinds[kindOf(a)] || 0) + 1; });
      chips.innerHTML = all.length ? `<button type="button" data-k="" class="${kind ? '' : 'on'}">All · ${all.length}</button>` +
        Object.entries(kinds).map(([k, v]) => `<button type="button" data-k="${esc(k)}" class="${kind === k ? 'on' : ''}">${KIND[k] || esc(k)} · ${v}</button>`).join('') : '';
      chips.querySelectorAll('button').forEach(b => b.onclick = () => { kind = b.dataset.k || null; limit = 7; draw(); });
      const rows = kind ? all.filter(a => kindOf(a) === kind) : all;
      list.innerHTML = rows.length ? rows.slice(0, limit).map(a => `<div class="al ${a.level === 'high' ? 'high' : 'medium'}"><span class="lv">${a.level === 'high' ? 'HIGH' : 'MEDIUM'}</span>
        <div><a class="t" href="${esc(url(a.url))}" target="_blank" rel="noopener">${esc(a.title)}</a>${a.orig ? `<div class="d">Original title: ${esc(a.orig)}</div>` : ''}<div class="d">${esc((a.text || '').slice(0, 180))}</div>
        <div class="m"><span>${KIND[kindOf(a)] || ''}</span> · <span>raised ${ago(a.first)}</span></div></div></div>`).join('') : '<div class="empty">No alert in the last 7 days.</div>';
      more.hidden = rows.length <= limit;
      more.textContent = `Show all ${rows.length} alerts`; more.onclick = () => { limit = 999; draw(); };
    };
    draw();
  };
})();
