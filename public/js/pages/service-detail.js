/* =====================================================================
   pages/service-detail.js
   Practice page template (#ipo-advisory, #rera-consulting, ...): header
   figure, overview, scope of work, interactive tool, RERA practice lead,
   outcomes, process, FAQs and related practices. Content comes from
   data/services.js; tools from pages/service-tools.js.
   ===================================================================== */
'use strict';

function servicePage(s){
  FIGN=0;
  const isRera=s.slug==='rera-consulting';
  const faq=[[`How does ${/^[AEIOU]/.test(s.title)?'an':'a'} ${s.title} engagement start?`,'With a confidential call to understand your objectives. Where needed we sign an NDA, then share a scoped proposal with fees before any work begins.'],['What should I prepare for the first call?',isRera?'Title documents, the commencement certificate and sanctioned plans for a new project; for a registered project, the MahaRERA registration number and the forms filed so far. We will tell you what else is useful after the first call.':'Your last two or three years of financial statements, a short business overview and your objectives. We will tell you what else is useful after the first call.'],['How are fees structured?',FEES_A],['Is sending an inquiry a commitment?','No. It only starts a conversation. An engagement begins when both sides sign a written mandate.']];
  const nav=[['sv-ov','Overview'],['sv-sc','Scope'],['sv-tl','Analysis'],...(isRera?[['sv-ld','Lead']]:[]),['sv-kb','Outcomes'],['sv-pr','Process'],['sv-fq','FAQ']];
  const idx=SERVICES.indexOf(s);
  return `${pageHead(`<a href="#services">Practices</a><span>/</span><span>${s.title}</span>`,`Practice ${pad2(idx+1)} · ${s.tag}`,s.title,s.tagline,figure(FIGS[s.slug](),FIG_CAP[s.slug],isRera?'MahaRERA':'Illustrative'))}
<section class="svc-sec"><div class="wrap svc-g svc-wide">
  <div class="svc-m">
    <nav class="subnav" aria-label="On this page">${nav.map(([id,l],i)=>`<button data-jump="${id}" class="${i===0?'on':''}">${l}</button>`).join('')}</nav>
    <div id="sv-ov" class="blk"><span class="kicker">Overview</span><h2>${s.title} at Beyondmatrix</h2><p class="lead">${s.overview}</p>
      <ul class="ticks">${s.benefits.map(b=>`<li>${ic('check')}${b}</li>`).join('')}</ul></div>
    <div id="sv-sc" class="blk bpanel scope-x" data-tiles="diag-a">
      <div class="sx-head"><div><span class="kicker">Scope of work</span><h2>What the mandate covers</h2></div><p>${s.features.length} capabilities, delivered by one senior team and scoped to your situation.</p></div>
      <div class="sx-grid">${s.features.map(([t,d],i)=>`<div class="sx-c"><span class="mono">${pad2(i+1)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}${s.features.length%2?'<div class="sx-c sx-fill" aria-hidden="true"></div>':''}</div>
    </div>
    <div id="sv-tl" class="blk tool-blk"><span class="kicker">Interactive analysis</span><h2>${s.tool}</h2>${TOOLS[s.slug]()}</div>
    ${isRera?reraLead():''}
    <div id="sv-kb" class="blk bpanel"><span class="kicker">Key benefits</span><h2>Outcomes we work toward</h2><div class="kb3">${s.keyBenefits.map(([t,d],i)=>`<div><span class="pl-n">${pad2(i+1)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div>
    <div id="sv-pr" class="blk"><span class="kicker">Engagement process</span><h2>Four stages, one accountable team</h2><ol class="steps4">${[['Assess','Understand the business, the numbers and the goal.'],['Structure','Design the route, terms and timeline.'],['Execute','Prepare documents, run outreach, negotiate.'],['Support','Close, comply and keep improving.']].map(([t,d],i)=>`<li><span>${pad2(i+1)}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol></div>
    <div id="sv-fq" class="blk"><span class="kicker">Questions</span><h2>Frequently asked</h2>${faq.map(([q,a],i)=>`<div class="acc"><button aria-expanded="false" aria-controls="sacc${i}" id="saccb${i}"><span class="qt">${q}</span><span class="pm" aria-hidden="true"></span></button><div class="panel" id="sacc${i}" role="region" aria-labelledby="saccb${i}" hidden><p>${a}</p></div></div>`).join('')}</div>
  </div>
</div></section>
<section class="band band-blue"><div class="wrap">${secHead('','Related practices','Often planned alongside this mandate.','Capital decisions rarely stand alone. These practices are most often combined with this one.')}<div class="aud4 g3">${SERVICES.filter(x=>x.slug!==s.slug).slice(0,3).map(x=>`<a class="aud-c spot" href="#${x.slug}"><span class="aud-n">${pad2(SERVICES.indexOf(x)+1)}</span><h3>${x.title}</h3><p>${x.short}</p><span class="lnk">View practice ${ic('arrow')}</span></a>`).join('')}</div></div></section>
${ctaBand(`Ready to discuss your ${s.title} mandate?`,'Schedule a confidential consultation. A senior adviser replies within one business day.')}`;
}

/* ---------- RERA Consulting: practice lead and case notes ---------- */
const RERA_CASES=[['Registration stuck for six months','A builder\'s application had not gone through in six months with a previous adviser, so the project could not be marketed or sold.',['Identified at the authority where the application was failing','Rebuilt the document set and re-filed','Answered every scrutiny query'],'Registration certificate received within one month'],
 ['Five years of compliance cleared','Quarterly and annual filings were five years in arrears. The project bank account was frozen, the Joint Registrar had been directed not to register sale deeds, and the portal showed the project in abeyance.',['Filed every pending quarterly and annual form','Applied for and obtained the withdrawal order','Got the project bank accounts unfrozen'],'Sale deed registration resumed and the builder could sell again']];
const reraLead=()=>{const L=LEADERS.find(x=>x.id==='vinay'),v=[L.init,L.name,L.title,L.short,L.avatar,L.quals];
  return `<div id="sv-ld" class="blk"><span class="kicker">Practice lead</span><h2>Led by a practising Chartered Accountant</h2>
  <div class="plead"><img src="${v[4]}" alt="${v[1]}" width="320" height="320" loading="lazy"><div><h3>${v[1]}</h3><span class="role">${v[2]}</span><span class="quals">${v[5].join(' · ')}</span><p>${v[3]}</p></div></div>
  <span class="xp-h">Case notes from the practice</span><div class="cases">${RERA_CASES.map(([t,p,did,out],i)=>`<div class="case"><span class="mono">${pad2(i+1)}</span><h3>${t}</h3><p>${p}</p><ul>${did.map(d=>`<li>${ic('check')}<span>${d}</span></li>`).join('')}</ul><b>${ic('checkc')}${out}</b></div>`).join('')}</div>
  <p class="disclaim">Client names withheld. Outcomes depend on each project's facts and the authority's review.</p></div>
    `};
