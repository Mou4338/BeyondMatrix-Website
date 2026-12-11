/* =====================================================================
   pages/home.js
   Home page (#home): hero, mandates ribbon, key figures, capital
   lifecycle, capital stack, firm at a glance, practices, who we advise,
   analytics studio, engagement process, principles, fit and FAQs.
   ===================================================================== */
'use strict';

P.home=()=>{FIGN=0;return `
<section class="hero2"><div class="wrap"><div class="hero2-panel">
  <div class="hero2-copy">
    <span class="eyebrow inv">Corporate finance & investment banking advisory</span>
    <h1>Capital Solutions for Ambitious Businesses</h1>
    <p>IPO preparation, growth capital, debt structuring and M&A advisory for Indian companies, delivered by one senior team from first conversation to closing.</p>
    <div class="hero-actions"><a class="btn btn-light" href="#contact-us">Book a consultation <span class="arrow-dot">${ic('arrow')}</span></a><a class="btn btn-ghost-inv" href="#services">Explore our practices</a></div>
    <div class="proof"><div class="avs">${[SKIN[0],SKIN[2],SKIN[1],SKIN[3]].map((c,i)=>`<span style="background:${['#2D4BD8','#C9A24B','#0E1A44','#5B7BFF'][i]}"><svg viewBox="-30 -34 60 70"><ellipse cx="0" cy="0" rx="18" ry="22" fill="${c}"/><path d="M-30 40 Q-28 22 0 20 Q28 22 30 40Z" fill="#fff" opacity=".9"/></svg></span>`).join('')}</div><div><b>100+</b> active client profiles<br><small>Across manufacturing, pharma, infra, tech & more</small></div></div>
  </div>
  <div class="hero2-art">
    <svg class="rings" viewBox="0 0 600 600" aria-hidden="true"><g fill="none" stroke="#fff"><circle cx="300" cy="300" r="290" stroke-opacity=".10"/><circle cx="300" cy="300" r="220" stroke-opacity=".14"/><circle cx="300" cy="300" r="150" stroke-opacity=".18"/></g><circle cx="300" cy="300" r="150" fill="#fff" fill-opacity=".05"/></svg>
    <img class="cutout" src="${HERO_SRC}" width="1110" height="1038" fetchpriority="high" alt="Two Beyondmatrix advisers reviewing a plan on a tablet">
    <span class="bubble b1" data-depth="-24">${ic('doc')}</span><span class="bubble b2" data-depth="-18"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="13" fill="none" stroke="#E3E8FF" stroke-width="6"/><circle cx="18" cy="18" r="13" fill="none" stroke="#2D4BD8" stroke-width="6" stroke-dasharray="58 82" transform="rotate(-90 18 18)"/></svg></span><span class="bubble b3" data-depth="-28">${ic('gauge')}</span>
    <div class="glass gl1" data-depth="-16"><span class="g-ico">${ic('trend')}</span><div><small>Capital raised for clients</small><b>₹500 Cr+</b></div><svg class="spark" viewBox="0 0 80 28" aria-hidden="true"><path d="M2 24 L14 20 L26 22 L38 14 L50 16 L62 8 L78 4" fill="none" stroke="#7CE3A6" stroke-width="2.4" stroke-linecap="round"/></svg></div>
    <div class="glass gl2" data-depth="-22"><span class="g-ico">${ic('shield')}</span><div><small>Practice areas</small><b>7 integrated</b></div></div>
  </div>
</div></div></section>
${ribbon()}
${kpiBand()}
<section class="lc-sec"><div class="wrap lc-g">
  <div class="lc-copy">${secHead('','Capital lifecycle','Where we engage, stage by stage.','Every company passes through the same capital stages. Hover or tap a stage to see which practices apply, then open the one that fits.')}<div class="lc-out" id="lcOut" aria-live="polite"></div></div>
  <div class="lc-card">${figure(lifecycleFig(),'Where our practices engage across a company\'s capital lifecycle. Hover a stage.')}</div>
</div></section>
${stackSection()}
${bento()}
<section><div class="wrap">${secHead('01','Practices','Seven practices. One accountable team.','Each practice is led by specialists and connected to the others, so a fundraise, a loan and a listing can be planned as one programme.')}${practiceTable(false)}</div></section>
<section class="band band-blue"><div class="wrap">${secHead('02','Who we advise','Advice matched to the stage of the business.','')}
  <div class="aud4">${AUD.map(([i,t,d,s],n)=>`<a class="aud-c spot" href="#${s}"><span class="aud-n">${pad2(n+1)}</span><h3>${t}</h3><p>${d}</p><span class="lnk">Start with ${SVC[s].title} ${ic('arrow')}</span></a>`).join('')}</div></div></section>
${studioHTML()}
${processHTML()}
<section><div class="wrap pr-g">
  <div>${secHead('03','Principles','Four commitments behind every mandate.','')}<blockquote class="pq">“Integrity in advice and excellence in execution are the foundations of true enterprise value.”</blockquote></div>
  <ol class="plist">${PRINCIPLES.map(([t,d],i)=>`<li><span class="pl-n">${pad2(i+1)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
</div></section>
<section class="band band-deep" data-tiles="diag-a"><div class="wrap">${secHead('','Fit and engagement','Who we work with, and how we work.','')}
  <div class="mv2"><div><span class="kicker">Who we work with</span><h3>Best suited to</h3><ol class="mvl">${['Growing private companies raising their first institutional round','Mid-market enterprises planning debt, acquisitions or a listing','Profitable companies preparing for an SME or Mainboard IPO','Promoters planning an exit, succession or reorganisation'].map((t,i)=>`<li><span class="mono">${pad2(i+1)}</span>${t}</li>`).join('')}</ol></div>
  <div><span class="kicker">Engagement model</span><h3>One senior team, from assessment to closing.</h3><p>${FEES_A}</p><p>A confidential first conversation, an NDA where needed, then a written proposal with scope, timeline and fees before any work begins.</p></div></div></div></section>
<section class="alt"><div class="wrap">${faqBlock(FAQ_HOME,'Answers to common questions.','Straight answers about how we work.')}</div></section>
${ctaBand()}`};
