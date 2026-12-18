/* =====================================================================
   pages/about.js
   About page (#about-us): overview and fact sheet, mission and vision,
   core values, sectors, leadership (founder and team), who we advise,
   why Beyondmatrix and the engagement process.
   ===================================================================== */
'use strict';

P['about-us']=()=>{FIGN=0;return `${pageHead('<span>About</span>','About Beyondmatrix','A corporate finance partner for growing Indian businesses.','A Mumbai-based corporate finance and investment banking advisory firm connecting growing companies with institutional capital.')}
${kpiBand()}
<section><div class="wrap ov-g">
  <div>${secHead('01','Overview','Bridging growing companies with institutional capital.','')}
    <div class="prose"><p>Beyondmatrix Capital Private Limited is a corporate finance and advisory firm that helps businesses raise growth capital, improve financial performance and expand sustainably. We work with entrepreneurs and enterprises at every stage, from early-stage businesses to mid-market companies preparing for an IPO.</p><p>Our team brings together capital markets, credit, valuation and CFO experience, so advice in one area is always informed by the others.</p></div>
    <blockquote class="pq sm">“We partner with ambitious businesses to raise capital, optimise performance, and unlock long-term enterprise value.”</blockquote></div>
  <aside class="factsheet"><span class="kicker">Fact sheet</span><table>${[['Legal name',SITE.name],['Founder','CA Vijay Jaju, Chartered Accountant (ex-EY)'],['Headquarters','Raylon Arcade, J.B. Nagar, Andheri East, Mumbai 400059'],['Directors','Rahul Jaju · CA Vinay Dixit · CA Bhaumik Kaji'],['Practices','IPO · Fund Raising · Debt · Virtual CFO · M&A · Corporate Finance · RERA'],['Experience','12+ years'],['Capital raised','₹500 Cr+'],['Active client profiles','100+'],['Contact',SITE.email]].map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table></aside>
</div></section>
<section class="band band-deep"><div class="wrap">${secHead('02','Purpose','Mission and vision.','')}
  <div class="mv2"><div><span class="kicker">Mission</span><h3>To empower businesses with tailored financial solutions, right-fit capital and strategic advisory.</h3><p>We match each company with the funding route, partner and structure that fits its stage, not the one that is easiest to sell.</p></div>
  <div><span class="kicker">Vision</span><h3>To be a highly trusted strategic financial partner for growing businesses.</h3><p>Known for integrity and long-term value creation.</p></div></div></div></section>
<section><div class="wrap pr-g">
  <div>${secHead('03','Core values','What drives us forward.','')}<blockquote class="pq">“Integrity in advice and excellence in execution are the foundations of true enterprise value.”</blockquote></div>
  <ol class="plist">${[['Integrity and transparency','Honest, transparent advice at every stage of a deal.'],['Client-first execution','Strategies aligned to your long-term goals.'],['Deep market access','Relationships with investors, lenders and regulators.'],['End-to-end ownership','From preparation through post-transaction integration.']].map(([t,d],i)=>`<li><span class="pl-n">${pad2(i+1)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
</div></section>
${sectorsSec()}
${leadership()}
<section class="band band-blue"><div class="wrap">${secHead('04','Who we advise','Advice matched to the stage of the business.','')}
  <div class="aud4">${AUD.map(([i,t,d,s],n)=>`<a class="aud-c spot" href="#${s}"><span class="aud-n">${pad2(n+1)}</span><h3>${t}</h3><p>${d}</p><span class="lnk">Start with ${SVC[s].title} ${ic('arrow')}</span></a>`).join('')}</div></div></section>
<section><div class="wrap">${secHead('05','Why Beyondmatrix','Four reasons clients choose us.','')}
  <div class="why4 cards">${[['Experienced professionals','Corporate finance and investment banking experience in one team.'],['Tailored, end to end','Solutions built around you, with support through the full transaction.'],['Strong network','Relationships with investors, banks, NBFCs and financial institutions.'],['Integrity and confidentiality','Transparency in advice and discretion with every detail you share.']].map(([t,d],i)=>`<div><span class="pl-n">${pad2(i+1)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${processHTML()}
${ctaBand('Let\'s talk about your growth plans.')}`};

/* ---------- Leadership: equal profile cards + full-profile panel ----------
   Each leader gets the same card. Clicking a card (or "View full profile")
   opens a panel with the complete profile; arrows move between leaders. */
const ldrPhoto=(L,cls)=>L.img?`<img class="${cls}" src="${L.img}" alt="${L.name}" width="800" height="600" loading="lazy">`:`<span class="${cls} ldr-mono" aria-hidden="true">${L.init}</span>`;
const leaderCard=(L,i)=>`<article class="lcard spot">
    <button class="lcard-hit" data-leader="${i}" aria-haspopup="dialog" aria-label="View full profile of ${L.name}"></button>
    <div class="lcard-ph">${ldrPhoto(L,'lcard-img')}<span class="lcard-badge">${L.badge}</span></div>
    <div class="lcard-b">
      <h3>${L.name}</h3>
      <span class="lcard-role">${L.title}</span>
      ${L.quals.length?`<span class="lcard-q">${L.quals.join(' · ')}</span>`:''}
      <p>${L.short}</p>
      <div class="lcard-tags">${L.expertise.slice(0,3).map(t=>`<span>${t}</span>`).join('')}</div>
      <span class="lcard-go">View full profile ${ic('arrow')}</span>
    </div>
  </article>`;
const leaderProfile=(i)=>{const L=LEADERS[i],n=LEADERS.length;
  return `<div class="lp-side">
      ${ldrPhoto(L,'lp-img')}
      <span class="kicker inv">${L.badge}</span>
      <h2 id="lp-name">${L.name}</h2>
      <span class="lp-role">${L.title}</span>
      <ul class="lp-creds">${L.creds.map(c=>`<li>${ic('check')}<span>${c}</span></li>`).join('')}</ul>
    </div>
    <div class="lp-main">
      <p class="lp-lead">${L.bio[0]}</p>
      ${L.bio.slice(1).map(t=>`<p>${t}</p>`).join('')}
      <div class="lp-blk"><span class="kicker">Areas of expertise</span><div class="fd-tags">${L.expertise.map(t=>`<span>${t}</span>`).join('')}</div></div>
      ${L.helps.length?`<div class="lp-blk"><span class="kicker">How he helps</span><ul class="fd-helps">${L.helps.map((t,k)=>`<li><span class="mono">${pad2(k+1)}</span>${t}</li>`).join('')}</ul></div>`:''}
      <div class="lp-nav"><button class="btn btn-ghost btn-sm" data-lp="${(i-1+n)%n}">${ic('arrow','flip')} ${LEADERS[(i-1+n)%n].name}</button><button class="btn btn-ghost btn-sm" data-lp="${(i+1)%n}">${LEADERS[(i+1)%n].name} ${ic('arrow')}</button></div>
    </div>`};
const leadership=()=>`<section class="lead-sec"><div class="wrap">${secHead('','Leadership','The people on your mandate.','Chartered Accountants and directors who lead every engagement personally. Select a profile to read more.')}
  <div class="lcards">${LEADERS.map(leaderCard).join('')}</div>
  <div class="ladv"><span class="ladv-ico">${ic('users')}</span><div><b>${ADVISORY.title}</b><span class="lcard-role">${ADVISORY.role}</span></div><p>${ADVISORY.text}</p></div>
</div></section>
<div class="lp" id="lp" hidden><div class="lp-bg" data-lp-close></div>
  <div class="lp-panel" role="dialog" aria-modal="true" aria-labelledby="lp-name"><button class="icon-btn lp-x" data-lp-close aria-label="Close profile">${ic('x')}</button><div class="lp-body" id="lpBody"></div></div></div>`;
function bindLeaders(){
  const box=document.getElementById('lp');if(!box)return;
  const body=document.getElementById('lpBody'),x=box.querySelector('.lp-x');let opener=null;
  const show=(i,focusNav)=>{body.innerHTML=leaderProfile(i);body.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>show(+b.dataset.lp,true));
    box.querySelector('.lp-panel').scrollTop=0;(focusNav?body.querySelector('[data-lp]'):x).focus({preventScroll:true})};
  const keys=e=>{if(e.key==='Escape')return close();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const b=body.querySelectorAll('[data-lp]')[e.key==='ArrowRight'?1:0];if(b)show(+b.dataset.lp,true);return}
    if(e.key==='Tab'){const f=[...box.querySelectorAll('button')];const a=f[0],z=f[f.length-1];
      if(!box.contains(document.activeElement)){e.preventDefault();a.focus()}
      else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
  const close=()=>{document.removeEventListener('keydown',keys);box.classList.remove('on');document.body.classList.remove('lock');setTimeout(()=>{box.hidden=true},200);opener?.focus({preventScroll:true})};
  document.querySelectorAll('[data-leader]').forEach(b=>b.onclick=()=>{opener=b;box.hidden=false;show(+b.dataset.leader);document.body.classList.add('lock');
    document.addEventListener('keydown',keys);requestAnimationFrame(()=>box.classList.add('on'))});
  box.querySelectorAll('[data-lp-close]').forEach(b=>b.onclick=close);
}

/* ---------- Sectors ---------- */
const sectorsSec=()=>`<section class="band band-blue"><div class="wrap sec-split">${secHead('','Sectors','Industries we work with.','Our advice is shaped by how each sector earns and spends: its working-capital cycle, its asset base and what investors look for.')}
  <div class="chips-lg">${SECTORS.map((t,i)=>`<span style="--i:${i}">${t}</span>`).join('')}</div></div></section>`;
