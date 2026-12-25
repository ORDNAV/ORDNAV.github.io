/* ============================================================
   Gerónimo Ordóñez Navarro · shared render + logic.
   Content object C lives in content.js (load it BEFORE this).
   Every render is guarded so this file drives index.html and
   about.html. Plain JS, no framework. No em dashes anywhere.
   ============================================================ */

let currentLang='es',pFilter='all',xpSel=0;
const $=id=>document.getElementById(id);

/* ---------- project card with a procedural signature strip ---------- */
function pcardHTML(p,kind,more,rl){
  const live=/producci|production/i.test(p.badge)?' is-live':'';
  return `<article class="pcard k-${kind}${live}" data-kind="${kind}">
    <canvas class="pc-sig" data-kind="${kind}" data-seed="${p.title.replace(/"/g,'')}" aria-hidden="true"></canvas>
    <div class="pc-in">
      <div class="pcard-head">
        <h3>${p.title}${p.subtitle?`<span class="psub">${p.subtitle}</span>`:''}</h3>
        <span class="badge">${p.badge}</span>
      </div>
      <p class="problem">${p.problem}</p>
      <div class="stack-tags">${p.stack.map(s=>`<span class="stack-tag">${s}</span>`).join('')}${p.techBadge?`<span class="tech-badge"><span class="mark"></span>${p.techBadge}</span>`:''}</div>
      <details><summary>${more}</summary>
        <ul class="pcard-highlights">${p.highlights.map(h=>`<li>${h}</li>`).join('')}</ul>
        ${p.roadmap?`<div class="roadmap-box"><span class="rm-label">${rl}</span><ul>${p.roadmap.map(r=>`<li>${r}</li>`).join('')}</ul></div>`:''}
        ${p.repoUrl?`<a class="repo-link" href="${p.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>`:''}
      </details>
    </div>
  </article>`;
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* Each card gets a strip drawn from its title: spike raster for neural
   work, interfering waves for R&D, point-cloud terrain for industrial. */
function drawSigs(){
  document.querySelectorAll('canvas.pc-sig').forEach(cv=>{
    const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);cv.width=w*dpr;cv.height=h*dpr;
    const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    const R=rnd(hash(cv.dataset.seed)),k=cv.dataset.kind;
    if(k==='neuro'){
      x.fillStyle='#5CC8DC';const rows=7,bursts=[R()*w,R()*w,R()*w];
      for(let r=0;r<rows;r++){const y=9+r*(h-18)/(rows-1);let t=R()*20;
        while(t<w){const near=bursts.some(b=>Math.abs(b-t)<26);x.globalAlpha=near?.95:.4;x.fillRect(t,y-2.5,1.4,5);t+=near?3+R()*7:10+R()*46}}
    }else if(k==='rd'){
      const f1=.02+R()*.03,f2=.05+R()*.05,p1=R()*6,p2=R()*6,c=w*(.3+R()*.4);
      for(let q=0;q<2;q++){x.globalAlpha=q?.95:.28;x.strokeStyle='#DDBB82';x.lineWidth=q?1.5:1;x.beginPath();
        for(let i=0;i<=w;i+=2){const e=Math.exp(-Math.pow((i-c)/(w*.28),2)),
          y=h/2+(Math.sin(i*f1+p1)+Math.sin(i*f2+p2)*.5)*h*.26*(q?e+.12:.55);
          if(i)x.lineTo(i,y);else x.moveTo(i,y)}
        x.stroke()}
    }else{
      x.fillStyle='#B4BFD2';const f=[.008+R()*.01,.03+R()*.02,.09+R()*.05],p=[R()*6,R()*6,R()*6];
      for(let layer=0;layer<5;layer++){x.globalAlpha=.22+layer*.17;
        for(let i=0;i<w;i+=3+R()*3){const y=h*.4+layer*5+(Math.sin(i*f[0]+p[0]+layer*.4)*.5+Math.sin(i*f[1]+p[1])*.25+Math.sin(i*f[2]+p[2])*.1)*h*.36;x.fillRect(i,y,1.4,1.4)}}
    }
    x.globalAlpha=1;
  });
}
function applyFilter(){
  document.querySelectorAll('#project-grid .pcard').forEach(c=>{c.hidden=!(pFilter==='all'||c.dataset.kind===pFilter)});
  document.querySelectorAll('#pfilter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===pFilter?'true':'false'));
  drawSigs();
}

function eduHTML(list){return list.map(e=>{const parts=e.secondary.split(' · '),yr=parts.pop();
  return `<div class="edu"><span class="edu-y">${yr}</span><div class="edu-t">${e.primary}</div><div class="edu-i">${parts.join(' · ')}</div></div>`}).join('')}
function langHTML(list){return list.map(l=>`<div class="lng"><div class="lng-top"><span class="lng-n">${l.primary}</span><span class="lng-s">${l.secondary}</span></div><div class="lng-bar">${[1,2,3,4,5,6].map(i=>`<i class="${i<=l.lvl?'on':''}"></i>`).join('')}</div></div>`).join('')}

/* ---------- experience: selectable rail + detail panel ---------- */
function renderXp(d){
  const el=$('xp');if(!el)return;
  const order=d.jobs.map((j,i)=>i).reverse(),j=d.jobs[xpSel];
  el.innerHTML=`<div class="xp-rail" role="tablist">${order.map(i=>{const q=d.jobs[i];
    return `<button role="tab" class="xp-node${q.current?' current':''}" aria-selected="${i===xpSel}" data-i="${i}"><span class="xp-dot"></span><span class="xp-d">${q.dates}</span><span class="xp-c">${q.company.split(' · ')[0]}</span></button>`}).join('')}</div>
  <div class="xp-panel" role="tabpanel"><div class="xp-head"><h3>${j.title}</h3><span class="xp-meta">${j.company} · ${j.dates}</span></div>
    <ul class="xp-bullets">${j.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></div>`;
  el.querySelectorAll('.xp-node').forEach(b=>b.addEventListener('click',()=>{xpSel=+b.dataset.i;renderXp(C[currentLang])}));
  const act=el.querySelector('[aria-selected="true"]'),rail=el.querySelector('.xp-rail');
  if(act&&rail.scrollWidth>rail.clientWidth)rail.scrollLeft=act.offsetLeft-rail.clientWidth/2+act.offsetWidth/2;
}

function renderIndex(lang){
  const d=C[lang];
  renderXp(d);
  if($('skills-panel'))$('skills-panel').innerHTML=d.skillGroups.map(g=>`
    <div class="sk"><div class="sp-heading">${g.label}</div>
    <div class="chip-grid">${g.items.map(i=>`<span class="chip${g.accents.includes(i)?' accent':''}">${i}</span>`).join('')}</div></div>`).join('');
  const rl=lang==='es'?'En construcción sobre este núcleo':'Building on this core';
  if($('project-grid')){
    const groups=[['neuro',d.neuro,d.neuroLabel],['rd',d.academic,d.academicLabel],['ind',d.industrial,d.industrialLabel]];
    $('project-grid').innerHTML=groups.map(g=>g[1].map(p=>pcardHTML(p,g[0],d.pMore,rl)).join('')).join('');
    const total=groups.reduce((n,g)=>n+g[1].length,0);
    $('pfilter').innerHTML=[['all',d.pAll,total]].concat(groups.map(g=>[g[0],g[2],g[1].length])).map(f=>`<button data-f="${f[0]}" class="pf k-${f[0]}"><span class="pf-dot"></span>${f[1]}<span class="pf-n">${f[2]}</span></button>`).join('');
    $('pfilter').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{pFilter=b.dataset.f;applyFilter()}));
    applyFilter();
  }
  if($('feat-nums'))$('feat-nums').innerHTML=d.featNums.map(s=>`<div class="pn"><span class="pn-n">${s.n}</span><span class="pn-t">${s.t}</span></div>`).join('');
  if($('feat-tags'))$('feat-tags').innerHTML=d.featTags.map(t=>`<span class="chip">${t}</span>`).join('');
  if($('feat-parts'))$('feat-parts').innerHTML=d.featParts.map(p=>`<li><strong>${p.h}</strong><span>${p.t}</span></li>`).join('');
  const rk=$('rf-k');
  if(rk){const keep=rk.selectedIndex<0?1:rk.selectedIndex;rk.innerHTML=d.rfKernels.map((k,i)=>`<option value="${i}">${k}</option>`).join('');rk.selectedIndex=keep;
    rk.dataset.band=d.rfBand;rk.dataset.arith=d.rfArith;rk.dispatchEvent(new Event('change'));}
  if($('stats'))$('stats').innerHTML=d.stats.map(s=>`<div class="stat"><span class="stat-n">${s.n}</span><span class="stat-t">${s.t}</span></div>`).join('');
  if($('education-list'))$('education-list').innerHTML=eduHTML(d.education);
  if($('notes-list'))$('notes-list').innerHTML=d.notes.map(n=>`<a class="note" href="https://github.com/ORDNAV/math-physics-notes/blob/HEAD/${n.f}" target="_blank" rel="noopener"><span class="note-k">${n.k}</span><span class="note-t">${n.t}</span><span class="arw">↗</span></a>`).join('');
  if($('languages-list'))$('languages-list').innerHTML=langHTML(d.languages);
}

function renderAbout(lang){
  const d=C[lang];
  if($('about-prose'))$('about-prose').innerHTML=d.aboutLong.map(s=>`
    <h3><span class="h-no">${s.no}</span>${s.h}</h3>
    ${s.paras.map((p,i)=>`<p${i===0?' class="drop"':''}>${p}</p>`).join('')}`).join('');
  if($('principles-block')){
    $('principles-block').innerHTML=`<h3><span class="h-no">·</span>${d.principlesLabel}</h3>
      <ul class="principles">${d.principles.map(p=>`<li><span class="p-num">${p.n}</span><strong>${p.strong}</strong> ${p.text}</li>`).join('')}</ul>`;
  }
  if($('side-now'))$('side-now').innerHTML=`<h4>${d.nowLabel}</h4><div class="now">${d.nowText}</div>`;
  if($('side-facts'))$('side-facts').innerHTML=`<h4>${d.factsLabel}</h4><ul>${d.facts.map(f=>`<li><span class="fact-k">${f.lab}</span><span class="fact-v">${f.val}</span></li>`).join('')}</ul>`;
  if($('side-focus'))$('side-focus').innerHTML=`<h4>${d.focusLabel}</h4><div class="chip-grid">${d.focus.map(f=>`<span class="chip accent">${f}</span>`).join('')}</div>`;
  if($('edu-list-a'))$('edu-list-a').innerHTML=eduHTML(d.education);
  if($('lang-list-a'))$('lang-list-a').innerHTML=langHTML(d.languages);
}

function setLang(lang){
  currentLang=lang;document.documentElement.lang=lang;
  const be=$('btn-es'),bn=$('btn-en');
  if(be)be.classList.toggle('active',lang==='es');
  if(bn)bn.classList.toggle('active',lang==='en');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const v=C[lang][el.getAttribute('data-i18n')];
    if(typeof v==='string'){if(v.indexOf('<a ')>-1)el.innerHTML=v;else el.textContent=v}
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    const v=C[lang][el.getAttribute('data-i18n-aria')];
    if(typeof v==='string')el.setAttribute('aria-label',v);
  });
  const ms=$('ml-state');
  if(ms){ms.dataset.rest=C[lang].mlRest;ms.dataset.spiking=C[lang].mlSpiking;ms.dataset.k='';}
  renderIndex(lang);
  renderAbout(lang);
  try{localStorage.setItem('gon-lang',lang);}catch(e){}
}

(function boot(){
  let saved='es';
  try{saved=localStorage.getItem('gon-lang')||'es';}catch(e){}
  setLang(saved==='en'?'en':'es');
})();

let sigRz;window.addEventListener('resize',()=>{clearTimeout(sigRz);sigRz=setTimeout(drawSigs,150)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawSigs);

/* ---------- contador de visitas (abacus.jasoncameron.dev, sin cookies ni datos personales) ---------- */
(function count(){
  if(location.hostname!=='ordnav.github.io'||navigator.webdriver)return;
  const api='https://abacus.jasoncameron.dev/hit/ordnav-github-io/';
  const hit=k=>{try{fetch(api+k,{keepalive:true}).catch(()=>{})}catch(e){}};
  hit(/about/.test(location.pathname)?'vistas-about':'vistas-inicio');
  let nueva=true;
  try{nueva=!sessionStorage.getItem('v');sessionStorage.setItem('v','1')}catch(e){}
  if(nueva)hit('visitas');
})();
