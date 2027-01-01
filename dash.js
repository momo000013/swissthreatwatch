/* Dashboards (ExploitWatch, AI Threat Watch, Swiss Threat Watch) : même fichier dans les trois dépôts */
'use strict';
{
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=n=>n.toLocaleString('en-US');
const LAST=90,REG={all:'World',eu:'Europe',na:'North America',la:'Latin America',as:'Asia',me:'Middle East',af:'Africa',oc:'Oceania',ch:'Switzerland'};
const CT={ZH:'Zurich',BE:'Bern',LU:'Lucerne',UR:'Uri',SZ:'Schwyz',OW:'Obwalden',NW:'Nidwalden',GL:'Glarus',ZG:'Zug',FR:'Fribourg',SO:'Solothurn',BS:'Basel-Stadt',BL:'Basel-Land',SH:'Schaffhausen',AR:'Appenzell A.',AI:'Appenzell I.',SG:'St. Gallen',GR:'Graubünden',AG:'Aargau',TG:'Thurgau',TI:'Ticino',VD:'Vaud',VS:'Valais',NE:'Neuchâtel',GE:'Geneva',JU:'Jura'};
const RGB={red:'--red',amber:'--amber',blue:'--blue',teal:'--teal',acc:'--acc',ai:'--ai'};
const site=document.body.dataset.site,BASE=document.body.dataset.base||'',PG=!!document.body.dataset.page,COUNTRY=site==='ai'?'https://aithreatwatch.net/country.html':'https://thethreatwatch.com/country.html',CANTON='https://swissthreatwatch.ch/canton.html';   /* PG : page d'un pays ou d'un canton */
const TH={against:'Attacks against AI',powered:'AI-powered attacks',agents:'Agents',mcp:'MCP',supply:'Supply chain',fraud:'Deepfakes and fraud',leak:'Data leakage',governance:'Governance'},TP={attack:'Attack',vuln:'Vulnerability',policy:'Policy',research:'Research'};
const NC={ZH:'SZ ZG SH SG AG TG',BE:'LU UR OW NW FR SO AG VD VS NE JU',LU:'BE SZ OW NW ZG AG',UR:'BE SZ OW NW GL GR TI VS',SZ:'ZH LU UR NW GL ZG SG',OW:'BE LU UR NW',NW:'BE LU UR SZ OW',GL:'UR SZ SG GR',ZG:'ZH LU SZ AG',FR:'BE VD NE',SO:'BE BL AG JU',BS:'BL',BL:'SO BS AG JU',SH:'ZH TG',AR:'AI SG',AI:'AR SG',SG:'ZH SZ GL AR AI GR TG',GR:'UR GL SG TI',AG:'ZH BE LU ZG SO BL',TG:'ZH SH SG',TI:'UR GR VS',VD:'BE FR VS NE GE',VS:'BE UR TI VD',NE:'BE FR VD JU',GE:'VD',JU:'BE SO BL NE'};   /* cantons voisins */
let D,W,C,mapsLate=false,LST=null,LIM=7,reg='all',days=30,cty=null,can=null,grp=null;
const col=c=>`var(${RGB[c]})`,date=i=>new Date(Date.parse(D.t0+'T12:00Z')+Math.floor(i)*864e5).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
const from=()=>LAST-days,inT=r=>r[0]>=D.nowd-days,inK=r=>r[0]>from(),inF=r=>r[0]>=from(); /* inK : dates sans heure, N jours avec aujourd'hui ; inF : web, N jours jusqu'à hier */
const inR=s=>{const a=s?s.split(' '):[];if(cty)return a.includes(cty);if(site==='ch'||reg==='ch')return a.includes('CH');return reg==='all'||a.some(c=>D.cc[c]&&D.cc[c][1]===reg)};
const inC=r=>!can||(r[2]||'').split(' ').includes(can);
const perDay=(rows,v=()=>1)=>{const o=Array(days+1).fill(0);rows.forEach(r=>o[Math.floor(r[0])-from()]+=v(r));return o};
const rank=(rows,key,n=7)=>{const m=new Map();rows.forEach(r=>[].concat(key(r)).forEach(k=>k&&m.set(k,(m.get(k)||0)+1)));return[...m].sort((a,b)=>b[1]-a[1]).slice(0,n)};
const nice=(m,pct)=>{if(pct)return Math.ceil(m/.2)*.2;const p=10**Math.floor(Math.log10(Math.max(1,m)));return[1,1.2,1.6,2,2.4,2.8,3.2,4,6,8,10,12].map(x=>Math.round(x*p)).find(x=>x>=m&&x%4===0)||4};

const panel=(w,t,d,body)=>`<section class="p ${w}"><h2>${t}</h2><p class="d">${d}</p>${body}</section>`;
const jobs=[];
const chart=(v,c,unit,o={})=>{jobs.push({v,c,unit,...o});return v.some(x=>x)?`<svg class="c" data-j="${jobs.length-1}" role="img" aria-label="${esc(unit)} per day, ${v.length} days, highest ${o.pct?Math.max(...v).toFixed(2)+' %':f(Math.max(...v))} on ${date(from()+(o.off||0)+v.indexOf(Math.max(...v)))}"></svg>`:o.where?none(o.where):'<div class="empty">Nothing in this selection</div>'};
/* aucune attaque : le dire clairement, et proposer comment élargir */
const none=where=>{const more=site!=='ai'&&days<90?D.inc.filter(r=>inR(r[1])&&inC(r)).length:0;
  return`<div class="empty none"><b>No attack reported</b><p>${where} · last ${days} days. Nothing found in our sources. An attack that nobody reported cannot appear here.${days>D.nowd-D.start?' Older attacks are less complete in our data.':''}</p>${days<90&&(more||site==='ai')?`<button type="button" data-days="90">Show 90 days${more?` · ${f(more)}`:''}</button>`:''}${(can||cty)&&!PG?`<button type="button" data-clear="1">${site==='ch'?'Show all of Switzerland':'Show all countries'}</button>`:''}</div>`};
/* attaques suisses sans canton (organisation nationale ou non nommée) : dites, pas cachées */
const noCan=()=>{const n=D.inc.filter(r=>inT(r)&&(r[1]||'').split(' ').includes('CH')&&!r[2]).length;return n?` · ${f(n)} more without a known canton`:''};
const one=(n,w)=>n===1?String(w).replace(/^stories$/,'story').replace(/^(attack|claim)s$/,'$1'):w;
function bars(rows,c,o={}){if(!rows.length)return'<div class="empty">Nothing in this selection</div>';const m=rows[0][1];
  return'<div>'+rows.map(([k,n])=>{const t=o.name?o.name(k):k,tag=o.click?'button':'div',e=o.extra?o.extra(k,n):'';return`<${tag} class="r${o.extra?' x':''}${o.sel===k?' sel':''}"${o.click?` data-${o.click===1?'cc':o.click}="${esc(k)}"`:''} title="${esc(t)}"><span>${esc(t)}</span><i style="width:${(n/m*100).toFixed(1)}%;background:${col(c)}"></i><b>${f(n)}</b>${e}</${tag}>`}).join('')+'</div>'}
const HUE=['#338ced','#e76624','#00a888','#d28e05','#e24d8b'];
function ring(rows,name){const t=rows.reduce((a,x)=>a+x[1],0);if(!t)return'<div class="empty">Nothing in this selection</div>';
  const top=rows.slice(0,5),o=t-top.reduce((a,x)=>a+x[1],0);if(o)top.push(['',o]);let a=0;const R=42,L=2*Math.PI*R;
  return`<div class="ring"><svg viewBox="0 0 120 120" role="img" aria-label="Share">`+top.map(([k,n],i)=>{const q=n/t*L,s=`<circle cx="60" cy="60" r="${R}" fill="none" stroke="${k?HUE[i]:'#6b7787'}" stroke-width="17" stroke-dasharray="${Math.max(.5,q-(top.length>1?1.5:0))} ${L}" stroke-dashoffset="${-a}" transform="rotate(-90 60 60)" data-tip="${esc(k?name(k):'Other')}|${f(n)}"/>`;a+=q;return s}).join('')+`<text x="60" y="66" text-anchor="middle" class="tot">${f(t)}</text></svg><div>`+top.map(([k,n],i)=>`<p><i style="background:${k?HUE[i]:'#6b7787'}"></i><span>${esc(k?name(k):'Other')}</span><b>${Math.round(n/t*100)} %</b></p>`).join('')+'</div></div>'}
/* valeurs de la carte lues par les lecteurs d'écran ; au clavier, le menu des pays et les barres font le même choix */
const HID='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
const values=(counts,names,word)=>{const a=[...counts].filter(x=>x[1]).sort((x,y)=>y[1]-x[1]);return a.length?`<ul style="${HID}" aria-label="Values of the map">${a.map(([k,n])=>`<li>${esc(names(k))}: ${f(n)} ${one(n,word)}</li>`).join('')}</ul>`:''};
function map(M,shapes,counts,c,names,click,word){if(!M)return`<div class="empty">${mapsLate?'The map could not be loaded. New try in a moment.':'Loading the map…'}</div>`;const max=Math.max(1,...counts.values());let vb=[0,0,M.W,M.H];
  const box={eu:[[71,-25],[34,45]],na:[[72,-168],[24,-52]],la:[[33,-118],[-56,-34]],as:[[55,60],[-11,150]],me:[[42,25],[12,63]],af:[[38,-20],[-36,52]],oc:[[0,110],[-48,180]]}[reg];
  if(site!=='ch'&&box&&reg!=='all'){const[a,b]=box.map(([la,lo])=>[(lo-M.lon0)*M.k*M.S,(M.lat1-la)*M.S]);vb=[a[0],a[1],b[0]-a[0],b[1]-a[1]]}
  return`<svg class="m" viewBox="${vb.join(' ')}" style="max-height:340px" role="img" aria-label="Map">`+Object.entries(shapes).map(([k,d])=>{const n=counts.get(k)||0;
  return`<path class="land${n&&click?' on':''}${k===(can||cty)?' sel':''}" d="${d}" data-tip="${esc(names(k))}|${f(n)} ${one(n,word)}"${n&&click?` data-cc="${k}"`:''}${n?` style="fill:color-mix(in srgb,${col(c)} ${Math.round(28+72*Math.sqrt(n/max))}%,var(--land))"`:''}/>`}).join('')+'</svg>'+values(counts,names,word)}
function draw(){document.querySelectorAll('svg.c').forEach(s=>{if(s.clientWidth<80)return;const j=jobs[s.dataset.j],w=s.clientWidth,h=Math.max(90,s.clientHeight||230),L=38,B=24,T=8,n=j.v.length,m=nice(Math.max(...j.v),j.pct),x=i=>L+(w-L)*i/n,bw=(w-L)/n,y=v=>T+(h-T-B)*(1-v/m);let g='';
  for(let i=0;i<=4;i++){const v=m*i/4;g+=`<line class="g" x1="${L}" x2="${w}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${j.pct?+v.toFixed(2):f(v)}</text>`}
  const st=Math.max(1,Math.ceil(n/Math.max(2,Math.floor(w/85))));for(let i=0;i<n;i+=st)if(x(i)+bw/2<w-18)g+=`<text x="${x(i)+bw/2}" y="${h-6}" text-anchor="middle">${date(from()+(j.off||0)+i)}</text>`;
  const cut=j.partial?D.start-from():0;
  if(j.line){const P=j.v.map((v,i)=>[x(i)+bw/2,y(v)]);g+=`<path d="M${P[0][0]},${y(0)}L${P.join('L')}L${P[n-1][0]},${y(0)}Z" fill="${col(j.c)}" opacity=".13"/><path d="M${P.join('L')}" fill="none" stroke="${col(j.c)}" stroke-width="2" stroke-linejoin="round"/>`}
  else j.v.forEach((v,i)=>{if(!v)return;const X=x(i)+1,ww=Math.max(1.5,bw-2),Y=y(v),r=Math.min(4,ww/2,y(0)-Y);g+=`<path d="M${X},${y(0)}V${Y+r}q0,${-r} ${r},${-r}h${ww-2*r}q${r},0 ${r},${r}V${y(0)}Z" fill="${col(j.c)}"${i<cut?' opacity=".35"':''}/>`});
  if(cut>0&&cut<n)g+=`<line x1="${x(cut)}" x2="${x(cut)}" y1="${T}" y2="${y(0)}" stroke="var(--muted)"/><text x="${x(cut)-6}" y="${T+11}" text-anchor="end">Earlier: partial</text>`;
  j.v.forEach((v,i)=>g+=`<rect x="${x(i)}" y="${T}" width="${bw}" height="${h-T-B}" fill="transparent" data-tip="${date(from()+(j.off||0)+i)}|${j.pct?v.toFixed(2)+' %':f(v)} ${esc(one(v,j.unit))}"/>`);
  s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=g})}
const spark=(v,c)=>{const m=Math.max(1,...v),n=v.length,P=v.map((y,i)=>`${(i/(n-1||1)*100).toFixed(1)},${(32-y/m*28).toFixed(1)}`);return`<svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0,34L${P.join('L')}L100,34Z" fill="${col(c)}" opacity=".15"/><path d="M${P.join('L')}" fill="none" stroke="${col(c)}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`};
const kpi=(t,v,s,c,cmp)=>`<div class="k"><span>${t}</span><b>${v}</b><small>${cmp||''}</small>${s?spark(s,c):''}</div>`;
/* période d'avant : même durée, juste avant ; jamais montrée si les données d'avant ne sont pas complètes */
const before=(all,keep,whole)=>all.filter(r=>(whole===2?r[0]>=from()-days&&r[0]<from():whole?r[0]>from()-days&&r[0]<=from():r[0]>=D.nowd-2*days&&r[0]<D.nowd-days)&&keep(r));
const delta=(n,p,first)=>{if(D.nowd-2*days<first)return first===D.start?'Comparison from '+date(D.start+2*days):'';
  const d=n-p;if(!d)return'Same as the '+days+' days before';return`<b>${d>0?'▲':'▼'} ${p>=20?(Math.round(Math.abs(d)/p*100)||'&lt;1')+' %':f(Math.abs(d))}</b> vs the ${days} days before`};
const sum=a=>a.reduce((x,r)=>x+r[2],0);
const count=(rows,i=1)=>new Map(rank(rows,r=>r[i]?r[i].split(' '):[],999));

const link=u=>/^https?:\/\//.test(u)?esc(u):'#';
async function load(){if(LST||load.on)return;load.on=1;try{const j=await get(BASE+document.body.dataset.list,{cache:'no-cache'});LST=j.items;LST.t0=j.t0;
  /* chiffres et liste de deux collectes différentes (page ouverte pendant une publication) : une seule relecture des deux, peu après */
  if(j.now&&j.now!==D.now&&load.redo!==D.now){load.redo=D.now;setTimeout(async()=>{await refresh();if(LST&&j.now!==D.now){LST=null;load.on=0;load()}},20000)}}catch(e){load.on=0}list()}
function list(){stories();const el=$('#list');if(!el)return;if(!LST){el.innerHTML='<div class="empty">Loading the articles…</div>';lo.observe(el);return}
  const sh=(Date.parse(LST.t0)-Date.parse(D.t0))/864e5,a=LST.filter(r=>r[0]+sh>=D.nowd-days&&inR(r[1])&&inC(r)&&(!PG||site!=='ai'||r[5]==='attack'));
  el.innerHTML=(a.length?'<button class="more" id="csvl">Download this list (CSV)</button>':'')+a.slice(0,LIM).map(r=>`<div class="li"><time>${date(r[0]+sh)}</time><a href="${link(r[4])}" target="_blank" rel="noopener">${esc(r[3])}</a><span>${esc((site==='ch'||reg==='ch')?(r[2]?r[2].split(' ').map(x=>CT[x]||x).join(', '):''):r[1].split(' ').filter(Boolean).slice(0,3).map(x=>D.cc[x]?D.cc[x][0]:x).join(', '))}</span></div>`).join('')+(a.length>LIM?`<button class="more" id="more">Show more · ${f(a.length-LIM)} left</button>`:'')||'<div class="empty">No article in this selection</div>'}
/* CSV pour Excel : point-virgule et BOM ; un texte qui commence par = + - @ n'est jamais lu comme une formule. Ransomware : totaux par jour seulement */
/* page d'un pays, site IA : les articles IA qui citent ce pays, tous sujets */
function stories(){const el=$('#stories');if(!el)return;if(!LST){el.innerHTML='<div class="empty">Loading the articles…</div>';return}
  const sh=(Date.parse(LST.t0)-Date.parse(D.t0))/864e5,a=LST.filter(r=>r[0]+sh>=D.nowd-days&&inR(r[1]));
  el.innerHTML=a.slice(0,10).map(r=>`<div class="li n"><time>${date(r[0]+sh)}</time><a href="${link(r[4])}" target="_blank" rel="noopener">${esc(r[3])}</a></div>`).join('')+(a.length>10?`<p class="d">${f(a.length-10)} more on the <a href="./#news">home page</a></p>`:'')||'<div class="empty">No AI story names this country in this period</div>'}
const iso=i=>new Date(Date.parse(D.t0+'T00:00Z')+Math.floor(i)*864e5).toISOString().slice(0,10);
function csv(name,rows){const q=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v)&&isNaN(v))v="'"+v;return/[";\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
  a.href=u;a.download=[PG&&site==='ew'?'thethreatwatch':{ew:'exploitwatch',ai:'aithreatwatch',ch:'swissthreatwatch'}[site],name,(can||cty||(reg==='all'?(site==='ch'?'switzerland':'world'):REG[reg])).toLowerCase().replace(/ /g,'-'),days+'d',iso(D.nowd)].join('_')+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
const picked=()=>{const sh=(Date.parse(LST.t0)-Date.parse(D.t0))/864e5;return LST.filter(r=>r[0]+sh>=D.nowd-days&&inR(r[1])&&inC(r)).map(r=>[iso(r[0]+sh),r[1].split(' ').filter(Boolean).map(x=>D.cc[x]?D.cc[x][0]:x).join(', '),(r[2]||'').split(' ').filter(Boolean).map(x=>CT[x]||x).join(', '),r[3],/^https?:/.test(r[4])?r[4]:''])};
function daily(){const d=(rows,keep)=>{const o=Array(days+1).fill(0);rows.filter(keep).forEach(r=>{const i=Math.floor(r[0])-from();if(i>=0&&i<=days)o[i]++});return o},in1=r=>inT(r)&&inR(r[1]);
  const cols=site==='ai'?[['AI-driven attacks',d(D.ai,r=>r[2]==='attack'&&in1(r))],['AI security stories',d(D.ai,in1)],['New flaws in AI tools (worldwide)',d(D.cve,inK).map((v,i)=>i?v:'')]]:[['Attacks reported',d(D.inc,r=>in1(r)&&inC(r))],['Ransomware claims, not confirmed'+(can?' (Switzerland)':''),d(D.rw,r=>in1(r)&&(!grp||r[2]===grp))],...(site==='ew'?[['Exploited flaws (worldwide)',d(D.kev,inK).map((v,i)=>i?v:'')]]:[])];
  if(site==='ch'){const m=new Map(D.cf.map(r=>[r[0],r[1]]));cols.push(['Share of world web attacks (%)',Array.from({length:days+1},(_,i)=>m.get(from()+i)??'')])}
  return[['Date',...cols.map(c=>c[0])],...Array.from({length:days+1},(_,i)=>[iso(from()+i),...cols.map(c=>c[1][i])])]}
const get=(u,o)=>fetch(u,o).then(r=>{if(!r.ok)throw Error(r.status+' '+u);return r.json()});
const lo=new IntersectionObserver(e=>e.some(x=>x.isIntersecting)&&load(),{rootMargin:'600px'});
/* la vue choisie est dans l'adresse : le lien partagé ouvre la même vue */
function state(){const q=new URLSearchParams();if(document.body.dataset.tab)q.set('d',document.body.dataset.tab);if(reg!=='all'&&site!=='ch'&&!PG)q.set('region',reg);if(cty&&(!PG||chosen||cty===HOME))q.set(PG?'c':'country',cty);if(can)q.set('canton',can);if(grp)q.set('group',grp);if(days!==30)q.set('days',days);const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:''))}
{const q=new URLSearchParams(location.search),d=+q.get('days');if([7,14,30,90].includes(d))days=d;if(site!=='ai'&&q.get('group'))grp=q.get('group').slice(0,60);if(site==='ch'&&CT[q.get('canton')])can=q.get('canton');if(site!=='ch'){if(REG[q.get('region')]&&(site==='ew'||q.get('region')!=='ch'))reg=q.get('region');if(/^[A-Z]{2}$/.test(q.get('country')||''))cty=q.get('country')}if(PG&&site!=='ch'&&/^[A-Z]{2}$/i.test(q.get('c')||''))cty=q.get('c').toUpperCase()}
function age(){const m=Math.max(0,Math.round((Date.now()-Date.parse(D.now))/6e4)),u=$('#upd');u.textContent='Updated '+(m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min')+' ago';u.classList.toggle('late',m>180)}
/* groupes : nombre de revendications et écart avec la période d'avant (60 jours gardés, donc 30 jours au plus) */
const groups=(rows,prev,n=7)=>{const b=prev&&new Map(rank(prev,r=>r[2],999));return bars(rank(rows,r=>r[2],n),'amber',{click:'grp',sel:grp,extra:b?(k,c)=>{const d=c-(b.get(k)||0);return`<em title="${f(b.get(k)||0)} in the ${days} days before">${b.has(k)?(d?`${d>0?'▲':'▼'} ${f(Math.abs(d))}`:'='):'new'}</em>`}:()=>'<em></em>'})};
/* calendrier : un carré par jour sur 13 semaines, du lundi au dimanche */
const attacks=()=>site==='ai'?D.ai.filter(r=>r[2]==='attack'):D.inc;
function calendar(){const n=Array(LAST+1).fill(0);attacks().forEach(r=>{const i=Math.floor(r[0]);if(i>=0&&i<=LAST&&inR(r[1])&&inC(r))n[i]++});
  const wd=i=>(new Date(Date.parse(D.t0+'T12:00Z')+i*864e5).getUTCDay()+6)%7,o=wd(0),m=Math.max(1,...n.slice(D.start)),w=Math.ceil((LAST+1+o)/7);let g='';
  ['Mon','','Wed','','Fri','','Sun'].forEach((t,i)=>{if(t)g+=`<text x="0" y="${22+i*17+10}">${t}</text>`});
  let lm=date(0).split(' ')[1],lx=0;for(let i=0;i<=LAST;i++){const x=34+Math.floor((i+o)/7)*17,y=22+wd(i)*17,mo=date(i).split(' ')[1];if(mo!==lm&&wd(i)===0){if(x-lx>=34)g+=`<text x="${x}" y="12">${mo}</text>`,lx=x;lm=mo}
    const v=n[i],q=Math.min(1,v/m);g+=`<rect x="${x}" y="${y}" width="14" height="14" rx="3" ${v?`style="fill:color-mix(in srgb,var(--red) ${Math.round(22+78*Math.sqrt(q))}%,var(--land))"`:'fill="var(--land)"'}${i<D.start?' opacity=".45"':''} data-tip="${date(i)}${i<D.start?' · partial':''}|${f(v)} ${v===1?'attack':'attacks'}"/>`}
  return`<svg class="cal" viewBox="0 0 ${34+w*17} 144" role="img" aria-label="Attacks per day, calendar">${g}</svg>`}
/* comparaison de deux pays (ou cantons) */
let pair=null;
function compare(){const N=site==='ch'?CT:Object.fromEntries(Object.entries(D.cc).map(([k,v])=>[k,v[0]])),has=(r,k)=>(site==='ch'?r[2]||'':r[1]).split(' ').includes(k);
  if(!pair){const t=rank(attacks().filter(inT),r=>(site==='ch'?r[2]||'':r[1]).split(' '),2).map(x=>x[0]);pair=[t[0]||Object.keys(N)[0],t[1]||Object.keys(N)[1]]}
  const opt=k=>Object.entries(N).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,t])=>`<option value="${esc(c)}"${c===k?' selected':''}>${esc(t)}</option>`).join('');
  const cnt=(rows,d,k)=>rows.filter(r=>r[0]>=D.nowd-d&&has(r,k)).length,R=[7,30,90].map(d=>[`Attacks · ${d} days`,...pair.map(k=>cnt(attacks(),d,k))]);
  if(site==='ew')R.push(['Ransomware claims · 30 days',...pair.map(k=>cnt(D.rw,30,k))]);if(site==='ai')R.push(['All AI stories · 30 days',...pair.map(k=>cnt(D.ai,30,k))]);
  return`<div class="cs">${pair.map((k,i)=>`<label><i style="background:${HUE[i]}"></i><select id="cmp${i}" aria-label="Compare ${i+1}">${opt(k)}</select></label>`).join('')}</div>`+R.map(([t,...v])=>{const m=Math.max(1,...v);return`<div class="cr"><span>${t}</span>${v.map((x,i)=>`<div><i style="width:${(x/m*100).toFixed(1)}%;background:${HUE[i]}"></i><b>${f(x)}</b></div>`).join('')}</div>`}).join('')}
/* pays du visiteur (Cloudflare) : barre toujours visible, même sur un autre continent ; inconnu = pas de barre, rien n'est conservé */
let HOME='',chosen=!!(cty||can);const where=site==='ch'?null:fetch('/cdn-cgi/trace',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const c=(/^loc=([A-Z]{2})$/m.exec(t)||[])[1];if(c&&c!=='XX'){HOME=c;if(PG&&!chosen){cty=c;if(D)render()}else if(D)you()}}).catch(()=>{});
function you(){const el=$('#you');if(!el||!HOME)return;const n=new Map(),add=(m,r)=>r[1].split(' ').filter(Boolean).forEach(c=>m.set(c,(m.get(c)||0)+1)),rw=new Map();attacks().filter(inT).forEach(r=>add(n,r));if(site==='ew')D.rw.filter(inT).forEach(r=>add(rw,r));
  const a=n.get(HOME)||0,w=rw.get(HOME)||0,rk=[...n.values()].filter(v=>v>a).length+1;let nm=D.cc[HOME]&&D.cc[HOME][0];if(!nm)try{nm=new Intl.DisplayNames(['en'],{type:'region'}).of(HOME)}catch(e){nm=HOME}
  el.innerHTML=`<span>Your country: <span class="yc">${esc(nm)}</span></span><span><b>${a.toLocaleString('en')}</b> ${site==='ai'?'AI-driven attack':'attack'}${a===1?'':'s'} · ${days} days${a?` · <b>#${rk}</b> worldwide`:''}</span>${site==='ew'?`<span><b>${w.toLocaleString('en')}</b> ransomware claim${w===1?'':'s'}</span>`:''}${PG?(cty!==HOME?'<button type="button" id="yougo">Show my country →</button>':''):`<a href="${COUNTRY}?c=${HOME}">Full country page →</a>`}`;el.hidden=false}
/* page d'un pays (thethreatwatch.com/country.html) : attaques, ransomware, attaques web, IA et failles exploitées, réunis */
let AI=null,AIL=null,NB={},AIN=0;
const aiT=r=>r[0]>=AIN-days; /* période comptée à l'heure des données IA, comme le dashboard IA */
const cname=k=>{if(D.cc[k])return D.cc[k][0];try{return new Intl.DisplayNames(['en'],{type:'region'}).of(k)}catch(e){return k}};
async function loadAI(){try{const j=await(await fetch('https://aithreatwatch.net/dash.json',{cache:'no-cache'})).json(),sh=(Date.parse(j.t0)-Date.parse(D.t0))/864e5;AIN=j.nowd+sh;AI=j.ai.map(r=>[r[0]+sh,...r.slice(1)]).filter(r=>r[0]>=0&&r[0]<=LAST+.999);
  const l=await(await fetch('https://aithreatwatch.net/dash_list.json',{cache:'no-cache'})).json(),s2=(Date.parse(l.t0)-Date.parse(D.t0))/864e5;AIL=l.items.map(r=>[r[0]+s2,...r.slice(1)])}catch(e){AI=AI||false}}
function country(){
  const n=new Map(),wn=new Map(),add=(m,r)=>r[1].split(' ').filter(Boolean).forEach(c=>m.set(c,(m.get(c)||0)+1));D.inc.filter(inT).forEach(r=>add(n,r));D.rw.filter(inT).forEach(r=>add(wn,r));
  if(!cty)cty=HOME;if(!cty){cty=[...n].sort((a,b)=>b[1]-a[1])[0][0]}
  const place=esc(cname(cty)),P=days+' days',rk=(m,k)=>m.get(k)?' · #'+([...m.values()].filter(v=>v>m.get(k)).length+1)+' worldwide':'',cf=(D.cfw||{})[cty],ch=cty==='CH';
  document.title=cname(cty)+': cyber attacks, ransomware and AI threats | The Threat Watch';$('h1').textContent=cname(cty);$('#sub').textContent='Cyber attacks, ransomware, web attacks and AI threats';
  const names=Object.fromEntries(Object.entries(D.cc).map(([k,v])=>[k,v[0]]));names[cty]=names[cty]||cname(cty);
  $('#bar').innerHTML=`<div class="seg">${[7,14,30,90].map(d=>`<button data-days="${d}" aria-pressed="${d===days}">${d} days</button>`).join('')}</div><select id="country" aria-label="Country">${Object.entries(names).sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${esc(k)}"${k===cty?' selected':''}>${esc(v)}</option>`).join('')}</select>`+(ch?'<a class="chip" href="${CANTON}">By canton →</a>':'')+'<a class="chip q" href="https://exploitwatch.net/methodology.html#dashboards">Data &amp; method</a>'+(grp?`<button class="chip" data-ungrp="1">Group: ${esc(grp)} ×</button>`:'');
  $('#bar').insertAdjacentHTML('beforeend',`<a class="chip" href="https://aithreatwatch.net/country.html?c=${esc(cty)}">AI threats in detail →</a>`);
  const inc=D.inc.filter(r=>inT(r)&&inR(r[1])),rwa=D.rw.filter(r=>inT(r)&&inR(r[1])),rw=grp?rwa.filter(r=>r[2]===grp):rwa,rwb=days<=30?before(D.rw,r=>inR(r[1])):null,kev=D.kev.filter(inK);
  const ai=AI?AI.filter(r=>aiT(r)&&inR(r[1])):[],at=ai.filter(r=>r[2]==='attack'),an=new Map();if(AI)AI.filter(r=>aiT(r)&&r[2]==='attack').forEach(r=>add(an,r));
  const wait=AI===null?'<div class="empty">Loading…</div>':'<div class="empty">The AI figures are not available right now</div>';
  const join=(a,b)=>[a,b].filter(Boolean).join('<br>');
  $('#kpis').innerHTML=kpi('Attacks reported'+rk(n,cty),f(inc.length),perDay(inc),'red',delta(inc.length,before(D.inc,r=>inR(r[1])).length,D.start))
   +kpi((grp?'Claims by '+esc(grp):'Ransomware claims')+(days>60?' · last 60 days':'')+rk(wn,cty),f(rw.length),perDay(rw),'amber',delta(rw.length,before(D.rw,r=>inR(r[1])&&(!grp||r[2]===grp)).length,D.nowd-60.01))
   +kpi('AI-driven attacks'+rk(an,cty),AI?f(at.length):'–',AI?perDay(at):null,'ai',AI?`${f(ai.length)} AI stories in all`:'')
   +kpi('Share of world web attacks',cf?cf[0].toFixed(2)+' %':'–',null,null,cf?`${cf[1]?'<b>#'+cf[1]+'</b> worldwide · ':''}30 days${cf[2]?`<br><b>${cf[0]>=cf[2]?'▲':'▼'} ${Math.abs(cf[0]-cf[2]).toFixed(2)}</b> points vs the 30 days before`:''}`:'Not in the published list');
  const near=(NB[cty]||[]).filter(c=>c!==cty),row=k=>`<tr${k===cty?' class="me"':''}><td><button class="lnk" data-cc="${k}">${esc(cname(k))}</button></td><td>${f(n.get(k)||0)}</td><td>${f(wn.get(k)||0)}</td><td>${(D.cfw||{})[k]?D.cfw[k][0].toFixed(2)+' %':'–'}</td></tr>`;
  const fl=[...kev].sort((a,b)=>b[0]-a[0]).filter(r=>r[3]).slice(0,7);
  $('#grid').innerHTML=panel('w7','Attacks per day',`${place} · reported by the press`,chart(perDay(inc),'red','attacks',{partial:1,where:place}))
   +(ch?panel('w5','Attacks by canton','Where the organisation is based'+noCan(),map(C,C&&C.cantons,count(inc,2),'red',x=>CT[x]||x,0,'attacks')):panel('w5','Attacks by country','Click a country to open its page',map(W,W&&W.countries,n,'red',cname,1,'attacks')))
   +panel('w5',grp?'Claims by '+esc(grp)+' per day':'Ransomware claims per day',days>60?`${place} · last 60 days only, the source keeps no more`:`${place} · posted by the gangs, not confirmed`,chart(perDay(rw),'amber','claims',{line:1}))
   +panel('','Most active ransomware groups',`${place} · click a group · ${rwb?`arrows: vs the ${days} days before`:P}`,groups(rwa,rwb))
   +panel('w3','Sectors hit by ransomware',`${place} · ${P}`,bars(rank(rw.filter(r=>!/^not /i.test(r[3])),r=>r[3],7),'amber'))
   +panel('w7','AI-driven attacks per day',`${place} · from AI Threat Watch`,AI?chart(perDay(at),'ai','attacks',{partial:1,where:place}):wait)
   +panel('w5','Kinds of AI threat',`${place} · all AI stories, ${P}`,AI?bars(rank(ai,r=>r[3]?r[3].split(' '):[]),'ai',{name:x=>TH[x]||x}):wait)
   +panel('w5',`${place} and its neighbours`,`${P} · web attacks: 30 days · click a country`,'<table class="nb"><tr><th>Country</th><th>Attacks</th><th>Ransomware</th><th>Web attacks</th></tr>'+[cty,...near].sort((a,b)=>(n.get(b)||0)-(n.get(a)||0)||(b===cty)-(a===cty)).map(row).join('')+'</table>')
   +panel('w7','Calendar',`${place} · attacks, last 13 weeks · the redder, the more attacks`,calendar())
   +panel('w7','Exploited flaws added per day','<b>Worldwide</b> · CISA list · no source gives this figure by country',chart(perDay(kev).slice(1),'blue','flaws',{off:1}))
   +panel('w5','Latest additions to CISA KEV','<b>Worldwide</b> · first check the products you use',fl.length?'<table class="cv">'+fl.map(r=>`<tr><td><a href="https://exploitwatch.net/?cve=${esc(r[3])}">${esc(r[3])}</a>${r[2]?' <em>ransomware</em>':''}<br><small>${esc(r[1])}${r[4]?' · '+esc(r[4]):''}</small></td><td>${r[5]!=null?`<i class="cvss ${r[5]>=9?'c':r[5]>=7?'h':'m'}" title="CVSS ${(+r[5]).toFixed(1)} out of 10 · ${r[5]>=9?'critical':r[5]>=7?'high':r[5]>=4?'medium':'low'}">CVSS ${(+r[5]).toFixed(1)}</i>`:'<i class="cvss" title="No score published yet by NIST NVD">CVSS N/A</i>'}</td><td>${date(r[0])}</td></tr>`).join('')+'</table>':`<div class="empty">${kev.length?'The list comes back with the next update':'No new flaw in this period'}</div>`)
   +panel('w7','Latest attacks',`${place} · last ${Math.min(days,30)} days, with the link to the article`,'<div id="list"></div>')
   +panel('w5','Latest AI stories',`${place} · last ${Math.min(days,30)} days`,AIL?(a=>a.length?a.slice(0,7).map(r=>`<div class="li n"><time>${date(r[0])}</time><a href="${link(r[4])}" target="_blank" rel="noopener">${esc(r[3])}</a></div>`).join(''):'<div class="empty">No AI story names this country in this period</div>')(AIL.filter(r=>aiT(r)&&inR(r[1]))):wait);
  you();list();state();draw();
}
const seg4=()=>`<div class="seg">${[7,14,30,90].map(d=>`<button data-days="${d}" aria-pressed="${d===days}">${d} days</button>`).join('')}</div>`,opts=(o,cur)=>Object.entries(o).sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${esc(k)}"${k===cur?' selected':''}>${esc(v)}</option>`).join('');
const place4=(m,k)=>m.get(k)?' · #'+([...m.values()].filter(v=>v>m.get(k)).length+1):'';
/* page d'un pays sur AI Threat Watch : même présentation que The Threat Watch, mais seulement les menaces liées à l'IA */
function countryAI(){
  jobs.length=0;const att=D.ai.filter(r=>r[2]==='attack'),n=count(att.filter(inT)),all=count(D.ai.filter(inT)),fr=count(D.ai.filter(r=>inT(r)&&/fraud/.test(r[3])));
  if(!cty)cty=HOME;if(!cty)cty=([...n].sort((a,b)=>b[1]-a[1])[0]||['US'])[0];
  const place=esc(cname(cty)),P=days+' days',names=Object.fromEntries(Object.entries(D.cc).map(([k,v])=>[k,v[0]]));names[cty]=names[cty]||cname(cty);
  document.title=cname(cty)+': AI-driven attacks and AI threats | AI Threat Watch';$('h1').textContent=cname(cty);$('#sub').textContent='AI-driven attacks, deepfakes and AI security stories';
  $('#bar').innerHTML=seg4()+`<select id="country" aria-label="Country">${opts(names,cty)}</select><a class="chip" href="https://thethreatwatch.com/country.html?c=${esc(cty)}">All cyber attacks →</a><a class="chip q" href="methodology.html">Data &amp; method</a>`;
  const ai=D.ai.filter(r=>inT(r)&&inR(r[1])),at=ai.filter(r=>r[2]==='attack'),df=ai.filter(r=>/fraud/.test(r[3])),cv=D.cve.filter(inK);
  $('#kpis').innerHTML=kpi('AI-driven attacks'+(place4(n,cty)?place4(n,cty)+' worldwide':''),f(at.length),perDay(at),'red',delta(at.length,before(att,r=>inR(r[1])).length,D.start))
   +kpi('AI security stories'+(place4(all,cty)?place4(all,cty)+' worldwide':''),f(ai.length),perDay(ai),'acc',delta(ai.length,before(D.ai,r=>inR(r[1])).length,D.start))
   +kpi('Deepfakes and fraud',f(df.length),perDay(df),'amber',delta(df.length,before(D.ai,r=>/fraud/.test(r[3])&&inR(r[1])).length,D.start))
   +kpi('New flaws in AI tools · worldwide',f(cv.length),perDay(cv).slice(1),'blue',delta(cv.length,before(D.cve,()=>1,1).length,-90));
  const near=(NB[cty]||[]).filter(c=>c!==cty),row=k=>`<tr${k===cty?' class="me"':''}><td><button class="lnk" data-cc="${k}">${esc(cname(k))}</button></td><td>${f(n.get(k)||0)}</td><td>${f(all.get(k)||0)}</td><td>${f(fr.get(k)||0)}</td></tr>`;
  $('#grid').innerHTML=panel('w7','AI-driven attacks per day',`${place} · reported by the press`,chart(perDay(at),'red','attacks',{partial:1,where:place}))
   +panel('w5','AI-driven attacks by country','Click a country to open its page',map(W,W&&W.countries,n,'red',cname,1,'attacks'))
   +panel('w5','Kinds of AI threat',`${place} · all AI stories, a story can have several · ${P}`,bars(rank(ai,r=>r[3]?r[3].split(' '):[]),'acc',{name:x=>TH[x]||x}))
   +panel('','Kind of story',`${place} · ${P}`,ring(rank(ai,r=>r[2]),x=>TP[x]||x))
   +panel('w3','AI tools with new flaws','<b>Worldwide</b> · NIST NVD',bars(rank(cv,r=>r[1]),'blue'))
   +panel('w5',`${place} and its neighbours`,`${P} · click a country`,'<table class="nb"><tr><th>Country</th><th>AI attacks</th><th>AI stories</th><th>Fraud</th></tr>'+[cty,...near].sort((a,b)=>(n.get(b)||0)-(n.get(a)||0)||(b===cty)-(a===cty)).map(row).join('')+'</table>')
   +panel('w7','Calendar',`${place} · AI-driven attacks, last 13 weeks · the redder, the more attacks`,calendar())
   +panel('w7','Latest attacks',`${place} · last ${Math.min(days,30)} days, with the link to the article`,'<div id="list"></div>')
   +panel('w5','Latest AI stories',`${place} · attacks, flaws, research and policy · last ${Math.min(days,30)} days`,'<div id="stories"></div>');
  load();you();list();state();draw();
}
/* page d'un canton sur Swiss Threat Watch : même présentation ; attaques web pour toute la Suisse seulement ; ransomware par canton : partiel (totaux, seulement si la revendication nomme un seul canton), et c'est dit */
function canton(){
  jobs.length=0;const sw=D.inc.filter(r=>inT(r)&&inR(r[1])),n=count(sw,2);if(!CT[can])can=([...n].sort((a,b)=>b[1]-a[1])[0]||['ZH'])[0];
  const place=CT[can],P=days+' days',S='<b>All of Switzerland</b>',inc=sw.filter(inC),known=sw.filter(r=>r[2]).length,was=before(D.inc,r=>inR(r[1])),last={};
  D.inc.filter(r=>inR(r[1])).forEach(r=>(r[2]||'').split(' ').filter(Boolean).forEach(k=>last[k]=Math.max(last[k]??-1,r[0])));
  document.title=place+': cyber attacks in the canton | Swiss Threat Watch';$('h1').textContent=place;$('#sub').textContent='Cyber attacks in the canton, with the national ransomware and web-attack figures';
  $('#bar').innerHTML=seg4()+`<select id="canton" aria-label="Canton">${opts(CT,can)}</select><a class="chip" href="dashboard.html">All of Switzerland →</a><a class="chip q" href="methodology.html">Data &amp; method</a>`+(grp?`<button class="chip" data-ungrp="1">Group: ${esc(grp)} ×</button>`:'');
  const rwa=D.rw.filter(r=>inT(r)&&inR(r[1])),rw=grp?rwa.filter(r=>r[2]===grp):rwa,rwb=days<=30?before(D.rw,r=>inR(r[1])):null,cf=D.cf.filter(inF),share=cf.length?cf.reduce((a,r)=>a+r[1],0)/cf.length:0,cv=Array(days+1).fill(0),wl=D.cf[D.cf.length-1];cf.forEach(r=>cv[r[0]-from()]=r[1]);while(cv.length&&!cv[cv.length-1])cv.pop();
  const rc=(D.rwc||{})[Math.min(days,60)],rk=rc?Object.values(rc[1]).reduce((a,b)=>a+b,0):0,rp=days>60?'60 days':P;
  const row=k=>`<tr${k===can?' class="me"':''}><td><button class="lnk" data-cc="${k}">${esc(CT[k])}</button></td><td>${f(n.get(k)||0)}</td>${rc?`<td>${f(rc[1][k]||0)}</td>`:''}<td>${f(D.inc.filter(r=>r[0]>=D.nowd-90&&inR(r[1])&&(r[2]||'').split(' ').includes(k)).length)}</td><td>${last[k]>=0?date(last[k]):'–'}</td></tr>`;
  $('#kpis').innerHTML=kpi('Attacks reported'+(place4(n,can)?place4(n,can)+' of 26 cantons':''),f(inc.length),perDay(inc),'red',delta(inc.length,was.filter(inC).length,D.start))
   +kpi('Share of attacks placed in a canton',known?Math.round(inc.length/known*100)+' %':'–',null,null,`${f(inc.length)} of ${f(known)}${noCan()}`)
   +kpi((grp?'Claims by '+esc(grp):'Ransomware claims')+' · Switzerland'+(days>60?' · last 60 days':''),f(rw.length),perDay(rw),'amber',delta(rw.length,before(D.rw,r=>inR(r[1])&&(!grp||r[2]===grp)).length,D.nowd-60.01))
   +kpi('World web attacks · Switzerland',cf.length?share.toFixed(2)+' %':'–',cv,'teal',wl?'<b>#'+wl[2]+'</b> worldwide on '+date(wl[0]):'');
  $('#grid').innerHTML=panel('w7','Attacks per day',`${place} · reported by the press`,chart(perDay(inc),'red','attacks',{partial:1,where:place}))
   +panel('w5','Attacks by canton','Click a canton to open its page'+noCan(),map(C,C&&C.cantons,n,'red',x=>CT[x]||x,1,'attacks'))
   +panel('w5',grp?'Claims by '+esc(grp)+' per day':'Ransomware claims per day',days>60?`${S} · last 60 days only, the source keeps no more`:`${S}, no canton given · posted by the gangs, not confirmed`,chart(perDay(rw),'amber','claims',{line:1}))
   +panel('','Most active ransomware groups',`${S} · click a group · ${rwb?`arrows: vs the ${days} days before`:P}`,groups(rwa,rwb))
   +panel('w3','Sectors hit by ransomware',`${S} · ${P}`,bars(rank(rw.filter(r=>!/^not /i.test(r[3])),r=>r[3]),'amber'))
   +panel('w5',`${place} and its neighbours`,'Attacks reported · click a canton'+(rc?`<br><b>Ransomware claims, partial figure:</b> ${f(rk)} of ${f(rc[0])} claims in Switzerland name a single canton, the other ${f(rc[0]-rk)} name none or several · ${rp}, not confirmed`:''),`<table class="nb"><tr><th>Canton</th><th>${P}</th>${rc?'<th>Ransomware</th>':''}<th>90 days</th><th>Latest</th></tr>`+[can,...NC[can].split(' ')].sort((a,b)=>(n.get(b)||0)-(n.get(a)||0)||(b===can)-(a===can)).map(row).join('')+'</table>')
   +panel('w7','Calendar',`${place} · attacks, last 13 weeks · the redder, the more attacks`,calendar())
   +panel('w7','Latest attacks',`${place} · last ${Math.min(days,30)} days, with the link to the article`,'<div id="list"></div>')
   +panel('w5','Web attacks aimed at Switzerland',`${S} · share of all web attacks blocked in the world, per day`,chart(cv,'teal','of world web attacks',{line:1,pct:1}));
  list();state();draw();
}
function render(){
  if(PG)return site==='ai'?countryAI():site==='ch'?canton():country();
  jobs.length=0;const nm=k=>D.cc[k]?D.cc[k][0]:k,place=can?CT[can]:cty?nm(cty):site==='ch'?'Switzerland':REG[reg],rwp=site==='ch'?(can?'All of Switzerland, no canton given':'Switzerland'):place,P=days+' days';
  const seg=(o,cur,a)=>`<div class="seg">${o.map(([k,t])=>`<button data-${a}="${k}" aria-pressed="${k==cur}">${t}</button>`).join('')}</div>`;
  $('#bar').innerHTML=seg([[7,'7 days'],[14,'14 days'],[30,'30 days'],[90,'90 days']],days,'days')+(site==='ch'?'':seg(Object.entries(REG).filter(([k])=>site==='ew'||k!=='ch'),reg,'reg'))+(site==='ch'?`<select id="canton" aria-label="Canton"><option value="">All cantons</option>${Object.entries(CT).sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${k}"${k===can?' selected':''}>${v}</option>`).join('')}</select>${can?`<button class="chip" data-clear="1">${CT[can]} ×</button><a class="chip" href="${CANTON}?canton=${can}">Full canton page →</a>`:''}`:`<select id="country" aria-label="Country"><option value="">All countries</option>${Object.entries(D.cc).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([k,v])=>`<option value="${esc(k)}"${k===cty?' selected':''}>${esc(v[0])}</option>`).join('')}</select>`)+(cty?`<button class="chip" data-clear="1">${esc(nm(cty))} ×</button><a class="chip" href="${COUNTRY}?c=${cty}">Full country page →</a>`:'')+(grp?`<button class="chip" data-ungrp="1">Group: ${esc(grp)} ×</button>`:'');
  D.inc=D.inc||[];D.rw=D.rw||[];D.kev=D.kev||[];D.br=D.br||[];D.cf=D.cf||[];
  const inc=D.inc.filter(r=>inT(r)&&inR(r[1])&&inC(r)),rwa=D.rw.filter(r=>inT(r)&&inR(r[1])),rw=grp?rwa.filter(r=>r[2]===grp):rwa,rwb=days<=30?before(D.rw,r=>inR(r[1])):null,kev=D.kev.filter(inK),br=D.br.filter(inT),cf=D.cf.filter(inF);
  const rwNote=days>60?`${rwp} · last 60 days only, the source keeps no more`:`${rwp} · posted by the gangs, not confirmed`;
  const RW=panel(site==='ew'?'w5':'w6',grp?'Claims by '+esc(grp)+' per day':'Ransomware claims per day',rwNote,chart(perDay(rw),'amber','claims',{line:1})),INC=(w,t='Attacks per day')=>panel(w,t,`${place} · reported by the press`,chart(perDay(inc),'red','attacks',{partial:1,where:place}));
  const kI=kpi('Attacks reported',f(inc.length),perDay(inc),'red',delta(inc.length,before(D.inc,r=>inR(r[1])&&inC(r)).length,D.start)),kR=kpi(grp?'Claims by '+esc(grp):(can?'Ransomware claims · Switzerland':'Ransomware claims')+(days>60?' · last 60 days':''),f(rw.length),perDay(rw),'amber',delta(rw.length,before(D.rw,r=>inR(r[1])&&(!grp||r[2]===grp)).length,D.nowd-60.01));
  const share=cf.length?cf.reduce((a,r)=>a+r[1],0)/cf.length:0,cv=Array(days+1).fill(0);cf.forEach(r=>cv[r[0]-from()]=r[1]);while(cv.length&&!cv[cv.length-1])cv.pop();
  const CF=w=>panel(w,'Web attacks aimed at Switzerland','Share of all web attacks blocked in the world, per day',chart(cv,'teal','of world web attacks',{line:1,pct:1}));
  const acc=br.reduce((a,r)=>a+r[2],0);let k,g;
  if(site==='ew'){
    k=kI+kR+kpi('Exploited flaws · worldwide',f(kev.length),perDay(kev).slice(1),'blue',delta(kev.length,before(D.kev,()=>1,1).length,-999))+kpi('Accounts leaked · worldwide',acc>=1e6?(acc/1e6).toFixed(1)+' M':f(acc),perDay(br,r=>r[2]),'teal',`${f(br.length)} leaks added`);
    const ch=reg==='ch'&&!cty;
    g=INC('w7')+panel('w5',ch?'Attacks by canton':'Attacks by country',ch?'Where the organisation is based'+noCan():'Click a country to filter everything',ch?map(C,C&&C.cantons,count(inc,2),'red',x=>CT[x]||x,0,'attacks'):map(W,W&&W.countries,count(D.inc.filter(r=>inT(r)&&(reg==='all'||inR(r[1])||cty))),'red',nm,1,'attacks'))
     +RW+panel('','Most active ransomware groups',`${place} · click a group · ${rwb?`arrows: vs the ${days} days before`:P}`,groups(rwa,rwb))
     +(ch?panel('w3','Share by canton','Attacks whose place is known',ring(rank(inc,r=>r[2]?r[2].split(' '):[],99),x=>CT[x]||x)):reg==='all'&&!cty?panel('w3','Share by region','Attacks whose country is known',ring(rank(inc,r=>[...new Set(r[1]?r[1].split(' ').map(c=>D.cc[c]&&D.cc[c][1]):[])],99),x=>REG[x])):panel('w3','Share by country','Attacks whose country is known',ring(rank(inc,r=>r[1]?r[1].split(' ').filter(c=>cty||D.cc[c]&&D.cc[c][1]===reg):[],99),nm)))
     +panel('',grp?'Countries targeted by '+esc(grp):'Most affected countries',grp?`${place} · claims`:`${place} · attacks`,grp?bars(rank(rw,r=>r[1]),'amber',{name:nm,click:1}):bars(rank(inc,r=>r[1]?r[1].split(' ').filter(c=>cty||reg==='all'||reg==='ch'||D.cc[c]&&D.cc[c][1]===reg):[]),'red',{name:nm,click:1}))
     +panel('',grp?'Sectors targeted by '+esc(grp):'Sectors hit by ransomware',`${place} · ${P}`,bars(rank(rw.filter(r=>!/^not /i.test(r[3])),r=>r[3]),'amber'))
     +panel('','Vendors with exploited flaws','Worldwide · CISA list',bars(rank(kev,r=>r[1]),'blue'))
     +panel('w7','Exploited flaws added per day','Worldwide · CISA list',chart(perDay(kev).slice(1),'blue','flaws',{off:1}))
     +panel('w5','Largest data leaks','Worldwide · accounts exposed',br.length?'<table>'+[...br].sort((a,b)=>b[2]-a[2]).slice(0,6).map(r=>`<tr><td>${esc(r[1])}<br><small>${date(r[0])}</small></td><td>${r[2]>=1e6?(r[2]/1e6).toFixed(1)+' M':f(Math.round(r[2]/1e3))+' k'}</td></tr>`).join('')+'</table>':'<div class="empty">No leak added in this period</div>');
  }else if(site==='ai'){
    const ai=D.ai.filter(r=>inT(r)&&inR(r[1])),at=ai.filter(r=>r[2]==='attack');
    const cv2=D.cve.filter(inK);
    k=kpi('AI-driven attacks',f(at.length),perDay(at),'red',delta(at.length,before(D.ai,r=>r[2]==='attack'&&inR(r[1])).length,D.start))+kpi('AI security stories',f(ai.length),perDay(ai),'acc',delta(ai.length,before(D.ai,r=>inR(r[1])).length,D.start))+kpi('New flaws in AI tools',f(cv2.length),perDay(cv2).slice(1),'blue',delta(cv2.length,before(D.cve,()=>1,1).length,-90))+kpi('Deepfakes and fraud',f(ai.filter(r=>/fraud/.test(r[3])).length),perDay(ai.filter(r=>/fraud/.test(r[3]))),'amber');
    g=panel('w7','AI-driven attacks per day',`${place} · reported by the press`,chart(perDay(at),'red','attacks',{partial:1,where:place}))+panel('w5','Where AI threats hit','Click a country to filter everything',map(W,W&&W.countries,count(D.ai.filter(r=>inT(r)&&(reg==='all'||inR(r[1])||cty))),'acc',nm,1,'stories'))
     +panel('','Threat types',`${place} · a story can have several`,bars(rank(ai,r=>r[3]?r[3].split(' '):[]),'acc',{name:x=>TH[x]||x}))
     +panel('','Most cited countries',`${place} · all AI stories`,bars(rank(ai,r=>r[1]?r[1].split(' ').filter(c=>cty||reg==='all'||D.cc[c]&&D.cc[c][1]===reg):[]),'acc',{name:nm,click:1}))
     +panel('','Kind of story',`${place} · ${P}`,ring(rank(ai,r=>r[2]),x=>TP[x]||x))
     +panel('w7','AI security stories per day',`${place} · attacks, flaws, research and policy`,chart(perDay(ai),'acc','stories',{partial:1,line:1}))+panel('w5','AI tools with new flaws','Worldwide · from NIST NVD',bars(rank(cv2,r=>r[1]),'blue'));
  }else{
    const last=D.cf[D.cf.length-1];const pc=before(D.cf,()=>1,2),ps=pc.length?sum(pc.map(r=>[0,0,r[1]]))/pc.length:0,dp=share-ps;
    k=kI+kR+kpi('Share of world web attacks',share.toFixed(2)+' %',cv,'teal',pc.length>=days?`<b>${dp>=0?'▲':'▼'} ${Math.abs(dp).toFixed(2)}</b> points vs the ${days} days before`:'')+kpi('World rank for web attacks',last?'#'+last[2]:'–',null,null,last?'On '+date(last[0])+' · Cloudflare Radar':'');
    g=INC('w7')+panel('w5','Attacks by canton','Click a canton to filter the attacks'+noCan(),map(C,C&&C.cantons,count(D.inc.filter(r=>inT(r)&&inR(r[1])),2),'red',x=>CT[x]||x,1,'attacks'))
     +RW+CF('w6')
     +panel('','Cantons',`Attacks · ${P}`,bars(rank(D.inc.filter(r=>inT(r)&&inR(r[1])),r=>r[2]?r[2].split(' '):[]),'red',{name:x=>CT[x]||x,click:1}))
     +panel('','Most active ransomware groups',`Switzerland · click a group · ${rwb?`arrows: vs the ${days} days before`:P}`,groups(rwa,rwb))
     +panel('',grp?'Sectors targeted by '+esc(grp):'Sectors hit by ransomware',`Switzerland · ${P}`,bars(rank(rw.filter(r=>!/^not /i.test(r[3])),r=>r[3]),'amber'));
  }
  you();$('#kpis').innerHTML=k;$('#grid').innerHTML=g+panel('w7 l','Calendar',`${place} · attacks, last 13 weeks · the redder, the more attacks`,calendar())+panel('w5 l',site==='ch'?'Compare two cantons':'Compare two countries','Number of attacks, not adjusted for population','<div id="cmp">'+compare()+'</div>')+panel('w12 l',site==='ai'?'Latest AI stories':'Latest attacks',`${place} · last ${Math.min(days,30)} days, with the link to the article`,'<div id="list"></div>');list();state();
  draw();
}
const tip=$('#tip');
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(!t){tip.style.opacity=0;return}const[a,b]=t.dataset.tip.split('|');tip.replaceChildren(Object.assign(document.createElement('b'),{textContent:b}),a);tip.style.opacity=1;tip.style.left=Math.min(innerWidth-tip.offsetWidth-10,e.clientX+14)+'px';tip.style.top=Math.max(8,e.clientY-tip.offsetHeight-10)+'px'});
document.addEventListener('click',e=>{if(e.target.id==='yougo'){chosen=true;cty=HOME;reg='all';LIM=7;render();return}if(e.target.id==='csvl'){csv('list',[['First seen','Countries',...(site==='ai'?[]:['Swiss cantons']),'Title','Link'],...picked().map(r=>site==='ai'?[r[0],r[1],r[3],r[4]]:r)]);return}if(e.target.id==='more'){LIM+=20;list();return}const t=e.target.closest('[data-days],[data-reg],[data-cc],[data-clear],[data-grp],[data-ungrp]');if(!t)return;const d=t.dataset;LIM=7;
  if(d.grp)grp=grp===d.grp?null:d.grp;else if(d.ungrp)grp=null;else if(d.days)days=+d.days;else if(d.reg){reg=d.reg;cty=null}else if(d.clear)cty=can=null;else if(d.cc&&PG&&site==='ch'){if(d.cc===can)return;can=d.cc;chosen=true;scrollTo({top:0})}else if(d.cc&&site==='ch')can=can===d.cc?null:d.cc;else if(d.cc&&PG){if(d.cc===cty)return;chosen=true;cty=d.cc;scrollTo({top:0})}else if(d.cc)cty=cty===d.cc?null:d.cc;render()});
document.addEventListener('change',e=>{if(/^cmp[01]$/.test(e.target.id)){pair[+e.target.id[3]]=e.target.value;$('#cmp').innerHTML=compare();$('#'+e.target.id).focus({preventScroll:true});return}if(e.target.id==='canton'){can=e.target.value||null;LIM=7;render();$('#canton').focus({preventScroll:true});return}if(e.target.id!=='country')return;cty=e.target.value||null;chosen=true;LIM=7;if(cty&&!PG)reg=D.cc[cty][1]||'all';render();$('#country').focus({preventScroll:true})});
const ro=new ResizeObserver(()=>D&&draw());ro.observe($('#grid'));
$('#csv').onclick=()=>D&&csv('daily',daily());
$('#share').onclick=async()=>{const b=$('#share'),u=location.href;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:document.title,url:u});else{await navigator.clipboard.writeText(u);b.textContent='Link copied';setTimeout(()=>b.textContent='Share this view',2000)}}catch(x){if(x.name!=='AbortError'){}}};
/* mode télé : plein écran, les régions défilent toutes les 30 s */
let rot;const tv=on=>{document.body.classList.toggle('tv',on);$('#tv').textContent=on?'Exit full screen':'Full screen';clearInterval(rot);if(on&&site!=='ch'&&!PG)rot=setInterval(()=>{const k=Object.keys(REG).filter(x=>site==='ew'||x!=='ch');reg=k[(k.indexOf(reg)+1)%k.length];cty=null;render();$('#sub').textContent=REG[reg]+' · last '+days+' days'},30000);if(D){render();if(!PG)$('#sub').textContent=on?(site==='ch'?'Switzerland':REG[reg])+' · last '+days+' days':SUB}};
const SUB=$('#sub').textContent;
$('#tv').onclick=()=>{const on=!document.body.classList.contains('tv');tv(on);const r=document.documentElement;if(on&&r.requestFullscreen)r.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen()};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('tv'))tv(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('tv'))tv(false)});
/* la page ouverte suit les données : relue toutes les 5 minutes, redessinée seulement si elles ont changé */
async function refresh(){const had=D;try{const d=await get(BASE+'dash.json',{cache:'no-cache'});if(!D||d.now!==D.now){const first=!D;D=d;if(!first){load.on=0;const old=LST;LST=null;if(old&&$('#list'))await load()}render()}age()}catch(e){if(!had){D=undefined;throw e}console.error(e)}}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),NEXT=[10,30,60,120];
/* les cartes arrivent à part : sans elles, les chiffres s'affichent quand même ; nouvel essai de plus en plus espacé */
async function maps(n=0){try{[W,C]=await Promise.all([site==='ch'?null:get(document.body.dataset.world||'world.json'),site==='ai'?null:get('cantons.json')]);mapsLate=false}catch(e){console.error(e);mapsLate=true;setTimeout(()=>maps(n+1),(NEXT[n]||300)*1000)}if(maps.late&&D)render()}
async function start(n=0){try{await refresh()}catch(e){console.error(e);const s=NEXT[n]||300;$('#grid').innerHTML=`<div class="empty">The figures could not be loaded. New try in ${s<60?s+' seconds':s/60+' minute'+(s>60?'s':'')}.</div>`;$('#upd').textContent='Figures not available';await wait(s*1000);return start(n+1)}}
(async()=>{const m=maps();if(PG&&site!=='ch'){fetch('near.txt').then(r=>r.ok?r.text():'').then(t=>{NB=Object.fromEntries(t.trim().split(' ').filter(Boolean).map(x=>[x.slice(0,2),x.slice(2).match(/../g)||[]]));if(D)render()}).catch(()=>{});if(!chosen)await Promise.race([where,wait(2500)])}
  await Promise.race([m,wait(600)]);maps.late=!(W||C);
  await start();if(PG&&site==='ew'){const go=()=>loadAI().then(render);go();setInterval(go,300000)}setInterval(refresh,300000);setInterval(age,30000);document.addEventListener('visibilitychange',()=>document.hidden||refresh())})();
}
