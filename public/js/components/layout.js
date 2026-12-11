/* =====================================================================
   components/layout.js
   Page chrome and building blocks shared by every page: header and
   menu, footer, page heading, section heading, CTA band, figures band,
   practice table, FAQ block and the cookie notice.
   ===================================================================== */
'use strict';

/* ---------- Header and mobile menu ---------- */
function header(r){
  const svcOn=r==='services'||!!SVC[r];
  const L=(h,t)=>`<a href="#${h}" class="${r===h?'on':''}">${t}</a>`;
  return `<div class="util"><div class="wrap"><span>${ic('mail')}${SITE.email}</span><span class="hide-sm">${ic('pin')}Raylon Arcade, Andheri East, Mumbai 400059</span><span class="hide-md">${ic('clock')}${SITE.hours}</span></div></div>
<header class="site" id="top"><div class="wrap hdr">
  <a class="brand" href="#home" aria-label="Beyond Matrix Capital home"><img src="${LOGO_SRC.full}" alt="Beyond Matrix Capital: Your Partner in Growth & Wealth Creation" width="1392" height="332"></a>
  <nav class="nav" aria-label="Main">
    ${L('home','Home')}${L('about-us','About')}
    <div class="dd ${svcOn?'on':''}" id="dd"><button id="ddb" aria-expanded="false" aria-controls="ddm">Services ${ic('chev')}</button>
      <div class="mega" id="ddm" hidden><div class="mega-l">${SERVICES.map((s,i)=>`<a href="#${s.slug}"><span class="mn">${pad2(i+1)}</span><span><b>${s.title}</b><small>${s.tag}</small></span></a>`).join('')}</div>
      <div class="mega-r"><span class="kicker">Not sure where to start?</span><p>Answer one question and we will point you to the right practice.</p><a class="lnk" href="#toolkit">Open the service finder ${ic('arrow')}</a><a class="lnk" href="#services">All services ${ic('arrow')}</a></div></div></div>
    ${L('toolkit','Tools & Analytics')}${L('contact-us','Contact')}
  </nav>
  <a class="btn btn-ink hide-nav" href="#contact-us" data-cta>Request a consultation</a>
  <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">${ic('menu')}</button>
</div><div class="sprog" aria-hidden="true"><i id="sprog"></i></div></header>
<div class="drawer-nav" id="mnav" hidden><div class="dn-top"><img src="${LOGO_SRC.full}" alt="Beyond Matrix Capital" height="44"><button class="icon-btn" id="mclose" aria-label="Close menu">${ic('x')}</button></div>
  <a href="#home">Home</a><a href="#about-us">About</a><a href="#services">Services</a><div class="dn-sub">${SERVICES.map(s=>`<a href="#${s.slug}">${s.title}</a>`).join('')}</div><a href="#toolkit">Tools & Analytics</a><a href="#contact-us">Contact</a><a href="#admin">Staff login</a>
  <a class="btn btn-ink" href="#contact-us">Request a consultation</a></div>`;
}

/* ---------- Footer ---------- */
function footer(){
  return `<footer class="site"><div class="wrap">
  <div class="f-grid">
    <div class="f-brand"><img src="${LOGO_SRC.white}" alt="Beyond Matrix Capital: Your Partner in Growth & Wealth Creation" width="1392" height="332"><p>${SITE.name} is a corporate finance and investment banking advisory firm helping Indian businesses raise capital, list, borrow and transact with confidence.</p></div>
    <div><h4>Practices</h4><ul>${SERVICES.map(s=>`<li><a href="#${s.slug}">${s.title}</a></li>`).join('')}</ul></div>
    <div><h4>Company</h4><ul><li><a href="#about-us">About us</a></li><li><a href="#services">All practices</a></li><li><a href="#toolkit">Tools & Analytics</a></li><li><a href="#contact-us">Contact</a></li><li><a href="#admin">Staff login</a></li></ul></div>
    <div><h4>Office</h4><ul class="f-office"><li>${SITE.address}</li><li class="mono">${SITE.email}</li><li>${SITE.hours}</li><li><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a></li></ul></div>
  </div>
  <div class="f-mark" aria-hidden="true">Beyond Matrix</div>
  <div class="f-bot"><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span><span class="f-legal"><a href="#privacy-policy">Privacy Policy</a><a href="#terms-and-conditions">Terms & Conditions</a></span></div>
  <p class="f-disc">Information on this website is general in nature and is not financial, legal, investment or tax advice. Calculators and figures are illustrative. Submitting an inquiry does not create an advisory engagement.</p>
</div></footer>`;
}

/* ---------- Page heading (with animated line) and section heading ---------- */
const phdLine=()=>{const W=1440,H=120,pts=[];let y=78;for(let i=0;i<=36;i++){y=Math.max(18,Math.min(104,y+Math.sin(i*1.7)*9-1.1+Math.cos(i*.6)*4));pts.push(`${(i*W/36).toFixed(0)},${y.toFixed(1)}`)}
  return `<svg class="phd-line" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(' ')}" pathLength="1"/></svg>`};
const pageHead=(crumb,kicker,title,lead,fig='')=>`<section class="phd">${phdLine()}<div class="wrap ${fig?'phd-g':''}"><div class="phd-t"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span>${crumb}</nav><span class="kicker inv">${kicker}</span><h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div>${fig?`<div class="phd-f">${fig}</div>`:''}</div></section>`;
const secHead=(num,kicker,title,lead='')=>`<div class="sh">${num?`<span class="sh-n">${num}</span>`:''}<div class="sh-b"><span class="kicker">${kicker}</span><h2>${title}</h2>${lead?`<p>${lead}</p>`:''}</div></div>`;
const svcHead=(k,t,l)=>secHead('',k,t,l);

/* ---------- Reusable bands ---------- */
const ctaBand=(h='Discuss your next financial decision in confidence.',p='Tell us where the business is headed. A senior adviser reviews every inquiry and replies within one business day.')=>`<section class="cta-sec"><div class="wrap"><div class="cta"><div><span class="kicker inv">Next step</span><h2>${h}</h2><p>${p}</p></div><div class="cta-a"><a class="btn btn-white" href="#contact-us">Request a consultation ${ic('arrow')}</a><a class="btn btn-line-inv" href="#toolkit">Use the tools</a></div></div></div></section>`;
const kpiBand=()=>`<section class="kband-sec"><div class="wrap"><div class="kband">${[['12','+','Years of advisory experience'],['₹500',' Cr+','Capital raised for clients'],['100','+','Active client profiles'],['7','','Integrated practice areas']].map(([v,s,l])=>`<div class="kpi-c"><b class="num" data-count="${v.replace(/[^\d]/g,'')}" data-pre="${v.replace(/\d/g,'')}" data-suf="${s}">${v}${s}</b><span>${l}</span></div>`).join('')}</div><p class="src">Figures as reported by Beyondmatrix Capital.</p></div></section>`;
const practiceTable=(full)=>`<div class="ptable">${SERVICES.map((s,i)=>`<a class="prow spot" href="#${s.slug}"><span class="prow-n">${pad2(i+1)}</span><div class="prow-t"><h3>${s.title}</h3><small>${s.tag}</small></div><p>${s.short}</p><ul>${s.features.slice(0,full?4:3).map(f=>`<li>${f[0]}</li>`).join('')}</ul><span class="prow-go" aria-hidden="true">${ic('arrow')}</span></a>`).join('')}</div>`;
const faqBlock=(items,title,lead,open=0)=>`<div class="faq2"><div class="faq2-l">${secHead('','Questions',title,lead)}<div class="ask"><span class="kicker inv">Still have a question?</span><b class="mono">${SITE.email}</b><a class="btn btn-white btn-sm" href="#contact-us">Write to us ${ic('arrow')}</a></div></div>
  <div class="faq2-r">${items.map(([q,a,links],i)=>`<div class="acc"><button aria-expanded="${i===open}" aria-controls="facc${i}" id="faccb${i}"><span class="qn">${pad2(i+1)}</span><span class="qt">${q}</span><span class="pm" aria-hidden="true"></span></button><div class="panel" id="facc${i}" role="region" aria-labelledby="faccb${i}" ${i===open?'':'hidden'}><p>${a}</p>${links?`<div class="links">${links.map(s=>`<a class="lnk" href="#${s}">${SVC[s].title} ${ic('arrow')}</a>`).join('')}</div>`:''}</div></div>`).join('')}</div></div>`;

/* ---------- Cookie notice ---------- */
function cookieNotice(){
  if(document.querySelector('.cookie')||store.get('bm_cookie',null))return;
  const c=document.createElement('div');c.className='cookie';c.setAttribute('role','region');c.setAttribute('aria-label','Cookie notice');
  c.innerHTML=`<b style="color:var(--fg);font-family:var(--f-display)">Your privacy</b><span>We use essential browser storage only, to remember your preferences and any unsent form draft. No advertising or tracking cookies. <a href="#privacy-policy">Privacy Policy</a></span><div class="row"><button class="btn btn-primary btn-sm" id="ckOk">Accept essential</button><button class="btn btn-ghost btn-sm" id="ckNo">Decline optional</button></div>`;
  document.body.appendChild(c);
  const done=v=>{store.set('bm_cookie',{choice:v,at:new Date().toISOString()});c.remove()};
  ckOk.onclick=()=>done('essential');ckNo.onclick=()=>done('declined-optional');
}
