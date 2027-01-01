/* Même fichier sur The Threat Watch (pays), AI Threat Watch (pays) et Swiss Threat Watch (cantons).
   Page d'un pays ou d'un canton : du chiffre « Attacks reported » à la liste des attaques, avec leurs articles datés.
   S'ajoute à dash.js sans le modifier. Si le fichier du pays manque, la liste simple de dash.js reste en place. */
'use strict';
(()=>{
const EW='https://exploitwatch.net/',SITE=document.body.dataset.site,CA=SITE==='ch',AI=SITE==='ai',SRC=AI?'cases/':EW+'cases/',ATT=AI?'AI-driven attack':'attack',STEP=3,$=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=n=>n.toLocaleString('en-US');
const ok=u=>/^https?:\/\//.test(u||''),day=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}),n=(v,w)=>`${f(v)} ${w}${v===1?'':'s'}`;
const grid=$('#grid'),kpis=$('#kpis'),files=new Map(),open=new Set();
let order='first',shown=STEP,view='',at=location.hash==='#attacks',redo='';
const sel=()=>$(CA?'#canton':'#country'),cc=()=>(sel()||{}).value||'',days=()=>+(($('#bar [data-days][aria-pressed=true]')||{dataset:{days:30}}).dataset.days);
const total=()=>{const b=kpis.querySelector('.k b');return b?+b.textContent.replace(/\D/g,''):0};
/* un fichier par pays, gardé sous le nom de son pays : une réponse en retard ne peut pas s'afficher pour un autre */
/* canton : le fichier suisse, trié par canton ; sans canton dans les données, la liste simple reste en place */
const fk=c=>CA?'CH':c,cut=new Map();
function file(c){const F=files.get(fk(c));if(!CA||!F||!F.items)return F;const k=c+F.now+!!F.wait+!!F.failed;if(!cut.has(k)){cut.clear();cut.set(k,{...F,cc:c,names:Object.fromEntries([...sel().options].map(o=>[o.value,o.text])),items:F.items.filter(x=>(x.ct||[]).includes(c)).map(x=>({...x,cc:x.ct}))})}return cut.get(k)}
async function load(c){c=fk(c);const old=files.get(c);if(old&&old.wait)return;files.set(c,{...old,wait:true});
  try{const r=await fetch(SRC+c+'.json',{cache:'no-cache'});if(!r.ok)throw Error(r.status+' cases/'+c);const j=await r.json();if(j.cc!==c||!Array.isArray(j.items))throw Error('cases/'+c+': unexpected content');if(CA&&!j.items.some(x=>x.ct))throw Error('cases/'+c+': no canton');if(CA)j.items.forEach(x=>{if(x.orig){x.title=x.orig;delete x.orig}});files.set(c,j)}
  catch(e){console.warn(e);files.set(c,old&&old.items?{...old,wait:false,failed:Date.now()}:{failed:Date.now()})}
  if(c===fk(cc()))enhance()}
const pick=F=>F.items.filter(x=>x.d>=F.nowd-days()).sort((a,b)=>Date.parse(b[order])-Date.parse(a[order]));
function row(x,F){const also=x.cc.filter(c=>c!==F.cc).map(c=>F.names[c]||c),t=esc(x.title)+(x.lang&&x.lang!=='en'?` <abbr title="${x.orig?'Article in this language, title translated':'Title in its original language'}">${esc(x.lang.toUpperCase())}</abbr>`:'');
  const meta=[`First reported ${day(x.first)}`,day(x.last)!==day(x.first)?`latest article ${day(x.last)}`:'',x.n>1?n(x.n,'article'):'',x.src>1?n(x.src,'source'):'',...(x.note||[]).map(esc),x.src<2&&x.a[0]&&x.a[0][3]?esc(x.a[0][3]):'',also.length?`also ${esc(also.slice(0,3).join(', '))}${also.length>3?' and more':''}`:''].filter(Boolean).join(' · ');
  return`<article class="case"><div class="li n"><time datetime="${esc(x.first)}">${day(x.first)}</time>${ok(x.link)?`<a href="${esc(x.link)}" target="_blank" rel="noopener">${t}</a>`:`<b>${t}</b>`}</div><div class="cm">${x.orig?`<p>Original title: ${esc(x.orig)}</p>`:''}<p>${meta}</p>`
    +(x.a.length>1?`<details data-id="${esc(x.id)}"${open.has(x.id)?' open':''}><summary>Updates and sources · ${x.n>x.a.length?`${x.a.length} of ${f(x.n)}`:x.a.length} articles</summary><ol>${x.a.map(a=>`<li><time datetime="${esc(a[0])}">${day(a[0])}</time><span><a href="${esc(ok(a[2])?a[2]:'#')}" target="_blank" rel="noopener">${esc(a[1])}</a><small>${esc(a[3])}</small></span></li>`).join('')}</ol>${x.n>x.a.length?`<p>${x.a.length} of ${f(x.n)} articles shown, repeated titles left out.</p>`:''}</details>`:'')
    +(AI?'':`<a class="cf" href="${EW}?story=${encodeURIComponent(x.id)}" target="_blank" rel="noopener" aria-label="Case file on ExploitWatch: ${esc(x.title)}">Case file on ExploitWatch ↗</a>`)+'</div></article>'}
function list(box,F){const a=pick(F),p=box.closest('.p'),name=$('h1').textContent;
  p.querySelector('.d').textContent=`${name} · ${n(a.length,ATT)} in ${days()} days · open a case to see its updates and sources`;
  box.innerHTML=`<div class="ct"><div class="seg" role="group" aria-label="Order"><button type="button" data-order="first" aria-pressed="${order==='first'}">Newest first</button><button type="button" data-order="last" aria-pressed="${order==='last'}">Latest update first</button></div><button type="button" class="more" data-csv>Download this list (CSV)</button></div>`
    +a.slice(0,shown).map(x=>row(x,F)).join('')+(days()>30&&!AI?'<p class="cn">For older attacks, the articles one by one are in the case file.</p>':'')
    +`<div class="ct">${a.length>shown?`<button type="button" class="more" data-next>Show more · ${f(a.length-shown)} left</button>`:''}<a class="cf" href="#top" data-top>↑ Back to the figures</a></div>`}
function enhance(){const c=cc();if(!c||!grid.querySelector('.p'))return;
  const v=c+days();if(v!==view){if(view&&!view.startsWith(c)){at=false;open.clear();order='first'}shown=STEP;view=v}
  const box=$('#list')||$('#cases');if(!box)return;const p=box.closest('.p');p.id='attacks';
  if(grid.firstElementChild!==p)grid.prepend(p);   /* la liste d'abord, juste sous les chiffres ; les graphiques suivent */
  const k=kpis.querySelector('.k');if(k&&total()&&!k.querySelector('a')){k.classList.add('go');k.querySelector('b').innerHTML=`<a href="#attacks" aria-label="${esc(k.querySelector('b').textContent)} ${AI?'AI-driven attacks':'attacks reported'}: see the list">${k.querySelector('b').innerHTML}</a>`;k.insertAdjacentHTML('beforeend','<em>See the list ↓</em>')}
  if(at&&location.hash!=='#attacks')history.replaceState(history.state,'',location.pathname+location.search+'#attacks');
  const F=file(c);
  try{window.TTWBrief&&TTWBrief.render({cc:c,days:days(),total:total(),title:$('h1').textContent,F})}catch(e){console.warn('country brief',e)}   /* le résumé ne bloque jamais la liste */
  if(total()){
    if(F&&F.items){box.id='cases';list(box,F);
      /* chiffre et liste de deux collectes différentes (pendant une publication) : une seule relecture */
      const m=c+days()+total()+F.now;if(pick(F).length!==total()&&redo!==m&&!F.wait){redo=m;setTimeout(()=>load(c),20000)}}
    else if(!F||F.failed&&!F.wait&&Date.now()-F.failed>3e5)load(c);
    if(F&&F.failed)p.querySelector('.d').textContent=`${$('h1').textContent} · last ${Math.min(days(),30)} days, with the link to the article · the updates are not available right now`}
  if(at&&first&&(!total()||F&&!F.wait))go('auto')}
/* lien partagé vers la liste : la place est tenue pendant que les derniers chiffres arrivent, jusqu'au premier geste du lecteur */
let first=at;if(first){if('scrollRestoration' in history)history.scrollRestoration='manual';const stop=()=>{first=false};['wheel','touchstart','pointerdown','keydown'].forEach(k=>addEventListener(k,stop,{once:true,passive:true}));setTimeout(stop,15000)}
function go(how){const p=$('#attacks');if(!p)return;p.scrollIntoView({behavior:how||(matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'),block:'start'});const h=p.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
function csv(){const F=file(cc()),q=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return/[";\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const t=[['First reported','Latest article',CA?'Cantons':'Countries','Title','Articles','Sources','Link',...(AI?[]:['Case file'])],...pick(F).map(x=>[x.first.slice(0,10),x.last.slice(0,10),x.cc.map(c=>F.names[c]||c).join(', '),x.title,x.n,x.src,x.link,...(AI?[]:[EW+'?story='+encodeURIComponent(x.id)])])];
  const u=URL.createObjectURL(new Blob(['\ufeff'+t.map(r=>r.map(q).join(';')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'})),d=document.createElement('a');d.href=u;d.download=[({ew:'thethreatwatch',ai:'aithreatwatch',ch:'swissthreatwatch'})[SITE]+'_list',F.cc.toLowerCase(),days()+'d',F.now.slice(0,10)].join('_')+'.csv';document.body.append(d);d.click();d.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
kpis.addEventListener('click',e=>{if(e.target.closest('a[href="#attacks"]')){e.preventDefault();at=true;first=false;history.replaceState(history.state,'',location.pathname+location.search+'#attacks');go()}});
grid.addEventListener('click',e=>{const t=e.target.closest('#cases button,#cases [data-top]');if(!t)return;const d=t.dataset;
  if('top' in d){e.preventDefault();at=false;history.replaceState(history.state,'',location.pathname+location.search);scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});const a=kpis.querySelector('a');if(a)a.focus({preventScroll:true});return}
  if('csv' in d)return csv();const i=shown;if(d.order){order=d.order;shown=STEP}else shown+=10;
  enhance();const s=d.order?$(`#cases [data-order=${order}]`):document.querySelectorAll('#cases .case')[i];if(s)(s.matches('button')?s:s.querySelector('a')).focus({preventScroll:true})});
grid.addEventListener('toggle',e=>{const i=e.target.dataset&&e.target.dataset.id;if(i)e.target.open?open.add(i):open.delete(i)},true);
new MutationObserver(enhance).observe(grid,{childList:true});
/* mêmes données que les chiffres : relues quand une nouvelle collecte redessine la page */
setInterval(()=>{const c=cc();if(!document.hidden&&file(c)&&file(c).items)load(c)},6e5);
const c0=CA?'CH':new URLSearchParams(location.search).get('c');if(CA||window.TTWDirectory&&TTWDirectory.supported.has(c0))load(c0);   /* demandé tout de suite : la liste est prête en même temps que les graphiques */
enhance();
})();
