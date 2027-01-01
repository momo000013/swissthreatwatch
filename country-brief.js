/* Same file on The Threat Watch (countries), AI Threat Watch (countries) and Swiss Threat Watch (cantons). Country brief above the figures: flag, local contacts, optional follow kept in this browser only (nothing is sent). */
(function installBrief(){
'use strict';
const root=document.getElementById('country-brief'),dir=window.TTWDirectory;
if(!root||!dir)return;
const SITE=document.body.dataset.site,CA=SITE==='ch',AI=SITE==='ai',AREA=CA?'canton':'country',Area=CA?'Canton':'Country',ATT=AI?'AI-driven attack':'attack',FLAGS=CA?'':AI?'https://thethreatwatch.com/flags/':'flags/';
const $=sel=>root.querySelector(sel);
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const file=x=>AI?(/^https?:/.test(x.link)?link(x.link,x.title):esc(x.title)):link('https://exploitwatch.net/?story='+encodeURIComponent(x.id),x.title);
const fmt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const pref='ttw-country:1:',cached=new Map();
let temporary=false,active,frame='',labeler;
try{labeler=new Intl.DisplayNames(['en'],{type:'region'})}catch{}
const name=k=>dir.names?.[k]||labeler?.of(k)||k;
function read(key){
  if(cached.has(key))return cached.get(key);
  try{return JSON.parse(localStorage.getItem(pref+key))}catch{return null}
}
function save(k,v){
  cached.set(k,v);
  try{if(v==null)localStorage.removeItem(pref+k);else localStorage.setItem(pref+k,JSON.stringify(v))}
  catch{temporary=true}
}
const follows=()=>dir.codes.filter(k=>read(k)?.seen);
function mark(s){
  if(!s.valid||!s.F?.items){save(s.cc,{seen:{},pending:true});return}
  // The same baseline is used for every period. Compare IDs only within the current export.
  save(s.cc,{at:s.F?.now||new Date().toISOString(),seen:Object.fromEntries((s.F?.items||[]).map(x=>[x.id,[x.last,x.n,x.src]]))});
}
function changes(s){
  const prev=read(s.cc);
  if(!prev?.seen||prev.pending||!s.valid||!s.F?.items)return null;
  const added=[],updated=[];
  for(const x of s.rows){
    if(!Object.hasOwn(prev.seen,x.id))added.push(x);
    else if(JSON.stringify(prev.seen[x.id])!==JSON.stringify([x.last,x.n,x.src]))updated.push(x);
  }
  return {added,updated,at:prev.at};
}
function story(x){
  return `<div class="cb-story"><span>${fmt(x.first)} · ${Number(x.n)} article${x.n===1?'':'s'} · ${Number(x.src)} source${x.src===1?'':'s'}</span>${file(x)}</div>`;
}
const warning=`<svg viewBox="0 0 156 120" aria-hidden="true" class="cb-ill" fill="none" stroke-width="2"><g transform="rotate(12 100 50)"><rect x="73" y="6" width="61" height="102" rx="9" fill="var(--panel2)" stroke="var(--muted)"/><path stroke="var(--muted)" d="M97 12h16"/><path fill="var(--accbg)" d="M81 25h45v24H97l-9 7v-7h-7z"/><path stroke="white" d="M88 33h31M88 41h18"/><path stroke="var(--acc)" d="M87 63h33m-15 9h15"/></g><g stroke="#9b6527" stroke-linejoin="round"><path fill="#d39a53" d="M9 58l36-14 42 14v42l-38 16-40-16z"/><path fill="#f2c37c" d="M9 58l36-14 42 14-38 16z"/><path fill="#bd7c37" d="M49 74l38-16v42l-38 16z"/><path fill="#ffda9f" d="M26 51l12-5 41 15v15l-12 5V67z"/></g><path d="M118 72l23 38H95z" fill="var(--panel)" stroke="#e3ac48" stroke-width="4" stroke-linejoin="round"/><path d="M118 85v11m0 4v4" stroke="#e3ac48" stroke-width="4"/></svg>`;
const fmtCount=(k,word)=>`${k} ${word}${k===1?'':'s'}`;
function insight(s){
  if(!s.valid||!s.rows.length)return '';
  const {rows,days,F}=s;
  const multi=rows.filter(x=>x.src>1),shared=rows.filter(x=>x.cc.length>1);
  const later=rows.filter(x=>x.last.slice(0,10)>x.first.slice(0,10));
  const metrics=[['Multiple sources',multi,'At least two source labels'],...(AI?[]:[['Later coverage',later,'Last article on a later UTC date']]),[`Multi-${AREA} cases`,shared,`Other ${CA?'cantons':'countries'} in the same case`]];
  return `<details class="cb-evidence"><summary>Inside the ${days}-day figures <span>${fmtCount(multi.length,'case')} with multiple sources</span></summary>
    <p>Each group is a subset of the same ${fmtCount(rows.length,'case')}. Groups may overlap. Source labels do not prove independent confirmation.</p>
    <div class="cb-metrics">${metrics.map(([t,part,desc])=>`<details><summary><strong>${part.length} / ${rows.length}</strong>${t}</summary>
      <p>${desc}.</p>${part.length?part.map(x=>`<div class="cb-row">${file(x)}</div>`).join(''):'No matching reports.'}</details>`).join('')}</div>
    <small>Snapshot ${fmt(F.now)} · Press reports only · Older records may have incomplete sources.</small></details>`;
}
function render(s,force=false){
 const {cc,days,total,F}=s;
 if(!/^[A-Z]{2}$/.test(cc))return;
 const sel=document.getElementById(AREA);
 if(sel&&!sel.dataset.allCountries){
   const opts=new Map(Array.from(sel.options,o=>[o.value,o]));
   for(const k of dir.codes)if(!opts.has(k))opts.set(k,new Option(name(k),k));
   sel.replaceChildren(...[...opts.values()].sort((a,b)=>a.text.localeCompare(b.text,'en')));
   sel.value=cc;sel.dataset.allCountries='yes';
 }
 const hours=/(\d+) h/.exec(document.getElementById('upd')?.textContent||''),fresh=!hours||+hours[1]<24;   // « Updated 26 h 3 min ago »
 const supported=dir.supported.has(cc)||Boolean(F?.items?.length);
 const rows=F?.items?F.items.filter(x=>x.d>=F.nowd-days).sort((a,b)=>b.d-a.d):[];
 const valid=supported&&((F?.cc===cc&& !F.failed&&!F.wait&&rows.length===total)||(total===0&&!F?.items))&&fresh;   // zéro : vrai seulement pour un pays suivi et des données du jour
 const stamp=[cc,days,total,F?.now,F?.failed,F?.wait,rows.length,s.title,fresh].join(':');
 if(stamp===frame&&!force)return;
 frame=stamp;
 const prevCountry=active?.cc;
 const expanded=prevCountry===cc&&active?.days===days?[...root.querySelectorAll('details')].map(d=>d.open):[];
 active={...s,valid,rows};
 const following=follows(),has=following.includes(cc),delta=changes(active);
 const visible=read('open')!==false;
 const focus=document.activeElement.dataset?.action;
 const follow=document.getElementById('cb-follow');
 if(follow){
   follow.hidden=false;follow.disabled=!dir.codes.includes(cc);
   follow.textContent=(has?'✓ Following ':'Follow ')+s.title;
   follow.setAttribute('aria-pressed',String(has));
   follow.title=has?`Stop following and clear this ${AREA}’s saved state`:valid&&F?.items?'Save the current case list on this device. No email.':`Save ${AREA} locally. Comparison needs case data.`;
   follow.onclick=()=>{if(read(cc)?.seen)save(cc,null);else{mark(active);save('open',true)}render(active,true)};
 }
 const title=esc(s.title);
 const resources=dir.resources[cc]||[];
 const out=!supported;
 const reason=out?`Incident coverage is not yet available for this ${AREA}. Missing data is not a zero.`:
   !fresh?'The figures are more than a day old. Check again later.':
   F?.failed?'The case file is unavailable. The dashboard remains accessible.':
   F?.items&&rows.length!==total?'Updates are syncing. Check again after the next refresh.':
   `Loading the ${AREA} file…`;
 const isZero=valid&&total===0;
 const flag=document.getElementById('cb-flag');
 if(flag){
   flag.hidden=!FLAGS||!dir.codes.includes(cc);
   if(!flag.hidden)flag.src=FLAGS+cc.toLowerCase()+'.svg';
   flag.onerror=()=>{flag.hidden=true};
   flag.parentElement.classList.add('cb-header');
 }
 const featured=cc==='BG'&&!AI&&!CA&&!F?.failed?`<div class="cb-feature"><div><small class="cb-tag">Local advice · Bulgarian Posts</small><h2>Unexpected parcel message?</h2><p>Bulgarian Posts warns about impersonation by SMS, email and Viber. This advice is separate from reported attacks.</p><div class="cb-links">${link(resources[1][1],'Official warning')}${link('https://cyberlabx.ch/harden/phishing-analysis.html','Check a message')}</div></div>${warning}</div>`:
    `<div class="cb-feature"><div><small class="cb-tag">${out?'Coverage information':Area+' overview · '+days+' days'}</small><h2>${out?'Local reporting is limited':isZero?'No '+ATT+' reported in this period':!valid?'Checking the case list':fmtCount(total,ATT)+' reported in '+title}</h2><p>${!valid?reason:isZero?'No matching reports in the current dataset. Incidents may still have occurred.':fmtCount(rows.filter(x=>x.src>1).length,'case')+' with more than one source. These are reports, not confirmed totals.'}</p><div class="cb-links">${cc==='CH'&&!CA?link(AI?'https://swissthreatwatch.ch/#ai':'https://swissthreatwatch.ch/canton.html',AI?'Open Swiss Threat Watch':'Swiss attacks by canton'):''}${link('https://cyberlabx.ch/harden/incident-first-steps.html','Respond to an incident')}</div></div></div>`;
 const snapshot=has&&read(cc)?.pending?'<div class="cb-change">Saved locally. Comparison requires a valid case history.'+(valid&&F?.items?' <button type="button" data-action="read">Start comparison now</button>':'')+'</div>':delta?`<div class="cb-change"><b>Since your last review · ${fmt(delta.at)}</b>
    <p>${delta.added.length} newly listed · ${delta.updated.length} changed in this ${days}-day view</p>
    ${[...delta.added,...delta.updated].sort((a,b)=>Date.parse(b.last)-Date.parse(a.last)).slice(0,3).map(x=>story(x)).join('')}
    <small>Compares visible case IDs, last article dates and counts. Filters can hide older cases. A new listing can relate to an older incident.</small>
    <button type="button" data-action="read">Mark reviewed · all periods</button></div>`:'';
 root.innerHTML=`<div class="cb-nav"><button type="button" data-action="brief" aria-controls="cb-body" aria-expanded="${visible}">${Area} brief ${visible?'−':'+'}</button>
 <button type="button" data-action="cases" ${total&&supported?'':'disabled'}>Incidents${supported?' · '+total:''} ↓</button>
 <button type="button" data-action="figures" ${out?'disabled':''}>Dashboard ↓</button>
 </div>
 <div id="cb-body" ${visible?'':'hidden'}>
 <div class="cb-local"><b>${title} · ${Area} brief</b><small>${temporary?'Session only':'Saved only when followed · no email'} · ${days} days</small></div>
 ${following.length?`<div class="cb-watch">Following ${following.map(k=>`<button type="button" data-switch="${k}" ${k===cc?'disabled':''}>${esc(name(k))}</button>`).join('')}<button type="button" data-action="clear">Clear follows</button></div>`:''}
 ${snapshot}<div class="cb-pair">${featured}
 <div><h2>${resources.length?'Local resources':'Find local help'}</h2>${resources.length?resources.map(r=>`<div class="cb-row">${link(r[1],r[0])}</div>`).join(''):'<p>No verified local contact listed here yet. Look up a response team using the international directory.</p>'}${CA?'':`<div class="cb-row">${link('https://www.first.org/members/teams/','FIRST team directory')}</div>`}</div></div>
 </div>${out&&!visible?`<p>${reason}</p>`:''}${insight(active)}`;
 root.querySelectorAll('details').forEach((d,i)=>{if(expanded[i])d.open=true});
 document.body.toggleAttribute('data-cb-uncovered',out);
 document.body.toggleAttribute('data-cb-web',!AI&&/\d/.test(document.querySelector('#kpis .k:nth-child(4) b')?.textContent||''));   // part des attaques web : connue même hors de notre collecte
 const you=document.getElementById('you'),mine=you?.querySelector('.yc')?.textContent;
 if(you&&!CA)you.toggleAttribute('data-cb-out',dir.codes.some(k=>!dir.supported.has(k)&&name(k)===mine));   // « 0 attaque » serait faux pour un visiteur d'un pays non couvert
 if(focus&&prevCountry===cc)root.querySelector('[data-action="'+focus+'"]')?.focus({preventScroll:true});
}
root.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el||el.disabled||!active)return;
 const action=el.dataset.action,code=el.dataset.switch;
 if(code){const sel=document.getElementById(AREA);sel.value=code;sel.dispatchEvent(new Event('change',{bubbles:true}));return}
 if(action==='brief')save('open',read('open')===false);
 if(action==='read')mark(active);
 if(action==='clear'){for(const k of follows())save(k,null)}
 if(action==='cases'){document.querySelector('#kpis .k a[href="#attacks"]')?.click();return}
 if(action==='figures'){const t=document.getElementById('kpis');t.setAttribute('tabindex','-1');t.focus({preventScroll:true});t.scrollIntoView({block:'start'});return}
 render(active,true);
 if(action==='clear')document.getElementById('cb-follow')?.focus();
});
window.TTWBrief={render};
})();
