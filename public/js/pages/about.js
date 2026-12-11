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
  <aside class="factsheet"><span class="kicker">Fact sheet</span><table>${[['Legal name',SITE.name],['Founder','CA Vijay Jaju, Chartered Accountant (ex-EY)'],['Headquarters','Raylon Arcade, J.B. Nagar, Andheri East, Mumbai 400059'],['Directors','Rahul Jaju · CA Vinay Dixit'],['Practices','IPO · Fund Raising · Debt · Virtual CFO · M&A · Corporate Finance · RERA'],['Experience','12+ years'],['Capital raised','₹500 Cr+'],['Active client profiles','100+'],['Contact',SITE.email]].map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table></aside>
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

/* ---------- Leadership: founder card and team cards ---------- */
const leaderCard=(L)=>`<article class="ldr spot" aria-labelledby="ldr-${L.id}">
    <div class="ldr-head">
      <img class="ldr-photo" src="${L.img}" alt="${L.name}" width="400" height="400" loading="lazy">
      <div class="ldr-id"><span class="kicker inv">${L.kicker}</span><h3 id="ldr-${L.id}">${L.name}</h3><span class="ldr-role">${L.role}</span></div>
      <ul class="ldr-creds">${L.creds.map(c=>`<li>${ic('check')}<span>${c}</span></li>`).join('')}</ul>
    </div>
    <div class="ldr-body">
      <p class="ldr-lead">${L.bio[0]}</p>
      ${L.bio.slice(1).map(t=>`<p>${t}</p>`).join('')}
      <div class="ldr-blk"><span class="kicker">Areas of expertise</span><div class="fd-tags">${L.expertise.map(t=>`<span>${t}</span>`).join('')}</div></div>
      <div class="ldr-blk"><span class="kicker">How he helps businesses</span><ul class="fd-helps">${L.helps.map((t,i)=>`<li><span class="mono">${pad2(i+1)}</span>${t}</li>`).join('')}</ul></div>
    </div>
  </article>`;
const leadership=()=>`<section class="lead-sec"><div class="wrap">${secHead('','Leadership','The people on your mandate.','Senior Chartered Accountants lead every engagement personally, from the first meeting to closing.')}
  <div class="leaders">${LEADERS.map(leaderCard).join('')}</div>
  <div class="team team2">${TEAM.map(([i,n,r,d])=>`<div class="person spot"><span class="avatar">${i}</span><div><h3>${n}</h3><span class="role">${r}</span><p>${d}</p></div></div>`).join('')}</div></div></section>`;

/* ---------- Sectors ---------- */
const sectorsSec=()=>`<section class="band band-blue"><div class="wrap sec-split">${secHead('','Sectors','Industries we work with.','Our advice is shaped by how each sector earns and spends: its working-capital cycle, its asset base and what investors look for.')}
  <div class="chips-lg">${SECTORS.map((t,i)=>`<span style="--i:${i}">${t}</span>`).join('')}</div></div></section>`;
