/* =====================================================================
   app.js
   Router and page behaviour. Loads last: picks the page for the
   current #hash, renders header + page + footer, then wires up menus,
   accordions, forms, tools and effects.
   ===================================================================== */
'use strict';

const app=document.getElementById('app');
const ROUTES=['home','about-us','services','contact-us','privacy-policy','terms-and-conditions','toolkit','admin',...SERVICES.map(s=>s.slug)];
const TITLES={home:'Corporate Finance & Investment Banking Advisory','about-us':'About Us',services:'Practices','contact-us':'Contact','privacy-policy':'Privacy Policy','terms-and-conditions':'Terms & Conditions',toolkit:'Tools & Analytics',admin:'Staff Console'};
function route(){return (location.hash||'#home').slice(1).split('/')[0]||'home'}
function render(keepScroll){
  const r=route();const known=ROUTES.includes(r);let body;
  try{FIGN=0;body=!known?P.notfound():SVC[r]?servicePage(SVC[r]):P[r]()}
  catch(e){console.error(e);body=`<section class="nf"><div class="wrap"><span class="mono nf-code">Error</span><h1>Something went wrong loading this page.</h1><p class="lead">Reload the page, or go back home. If it keeps happening, email ${SITE.email}.</p><div class="actions"><a class="btn btn-ink" href="#home">Go to home</a></div></div></section>`}
  app.innerHTML=r==='admin'?header(r)+body:header(r)+'<main id="main">'+body+'</main>'+footer();
  document.title=`${known?(SVC[r]?.title||TITLES[r]):'Page not found'} | Beyond Matrix Capital`;
  if(!keepScroll)window.scrollTo(0,0);
  bind(r);
}
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h.startsWith('lg'))return;render()});

function bindNav(){
  const dd=document.getElementById('dd'),b=document.getElementById('ddb'),m=document.getElementById('ddm');
  if(dd&&b&&m){
    const hov=matchMedia('(hover:hover) and (pointer:fine)').matches;let timer=null,hoverAt=0;
    const set=v=>{m.hidden=!v;dd.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};
    dd.onmouseenter=()=>{if(!hov)return;clearTimeout(timer);if(m.hidden){set(true);hoverAt=Date.now()}};
    dd.onmouseleave=()=>{if(!hov)return;clearTimeout(timer);timer=setTimeout(()=>set(false),280)};
    b.onclick=e=>{e.preventDefault();e.stopPropagation();if(!m.hidden&&Date.now()-hoverAt<700)return;set(m.hidden)};
    b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true);m.querySelector('a')?.focus()}};
    dd.onkeydown=e=>{if(e.key==='Escape'){set(false);b.focus()}};
    m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
    if(!window.__bmNavDoc){window.__bmNavDoc=true;document.addEventListener('click',e=>{const d=document.getElementById('dd'),mm=document.getElementById('ddm');if(d&&mm&&!mm.hidden&&!d.contains(e.target)){mm.hidden=true;d.classList.remove('open');document.getElementById('ddb')?.setAttribute('aria-expanded','false')}})}
  }
  const mnav=document.getElementById('mnav'),bg=document.getElementById('burger'),mc=document.getElementById('mclose');
  if(mnav&&bg&&mc){
    const close=()=>{mnav.hidden=true;document.body.classList.remove('lock');bg.setAttribute('aria-expanded','false')};
    bg.onclick=()=>{mnav.hidden=false;document.body.classList.add('lock');bg.setAttribute('aria-expanded','true');mc.focus()};
    mc.onclick=()=>{close();bg.focus()};
    mnav.onkeydown=e=>{if(e.key==='Escape'){close();bg.focus()}};
    mnav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  }
  const hdr=document.querySelector('header.site');
  if(hdr){const on=()=>hdr.classList.toggle('scrolled',scrollY>8);on();window.onscroll=on}
}
function bindSubnav(){
  const nav=document.querySelector('.subnav');if(!nav||!('IntersectionObserver' in window))return;
  const btns=[...nav.querySelectorAll('button')];
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)btns.forEach(b=>b.classList.toggle('on',b.dataset.jump===e.target.id))})},{rootMargin:'-30% 0px -60% 0px'});
  btns.forEach(b=>{const t=document.getElementById(b.dataset.jump);if(t)io.observe(t)});
}
function bind(r){
  bindNav();
  if(SVC[r]&&document.getElementById('consult'))document.querySelectorAll('[data-cta]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById('consult').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>document.querySelector('#consult input')?.focus({preventScroll:true}),500)});
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cnt=el=>{const to=+el.dataset.count,pre=el.dataset.pre,suf=el.dataset.suf;let s=null;const step=t=>{s??=t;const p=Math.min(1,(t-s)/1100);el.textContent=pre+Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  if(!reduce&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cnt(e.target);io.unobserve(e.target)}}),{threshold:.4});document.querySelectorAll('[data-count]').forEach(el=>io.observe(el))}
  // accordions: single-open within a group
  document.querySelectorAll('.acc button').forEach(b=>b.onclick=()=>{const p=document.getElementById(b.getAttribute('aria-controls'));const o=b.getAttribute('aria-expanded')==='true';
    const grp=b.closest('.faq2-r,#sv-fq');if(grp&&!o)grp.querySelectorAll('.acc button[aria-expanded="true"]').forEach(x=>{x.setAttribute('aria-expanded','false');document.getElementById(x.getAttribute('aria-controls')).hidden=true});
    b.setAttribute('aria-expanded',String(!o));p.hidden=o});
  document.querySelectorAll('[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.jump)?.scrollIntoView({behavior:reduce?'auto':'smooth'})});
  document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyText(b.dataset.copy,b));
  document.querySelectorAll('form.bm[data-slug]').forEach(bindForm);
  if(r==='toolkit')bindTools();
  if(r==='admin')bindAdmin();
  if(document.getElementById('pane-wacc'))bindStudio();
  if(document.getElementById('proc'))bindProcess();
  bindLifecycle();bindMatrix();
  if(BIND[r])BIND[r]();
  if(r==='contact-us')bindContact();
  if(r==='about-us')bindLeaders();
  bindSubnav();bindTrend();
  const art=document.querySelector('.hero2-art');
  if(art&&!reduce&&matchMedia('(hover:hover)').matches){const panel=document.querySelector('.hero2-panel');
    panel.onmousemove=e=>{const r=panel.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;art.querySelectorAll('[data-depth]').forEach(el=>{const d=+el.dataset.depth;el.style.translate=`${dx*d}px ${dy*d}px`})};
    panel.onmouseleave=()=>art.querySelectorAll('[data-depth]').forEach(el=>el.style.translate='0 0')}
  cookieNotice();
}
render();
