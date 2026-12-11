/* =====================================================================
   pages/services.js
   Services overview page (#services): all practices, who we advise,
   coverage matrix, our approach, business-need FAQs and the process.
   ===================================================================== */
'use strict';

P.services=()=>{FIGN=0;return `${pageHead('<span>Practices</span>','Practices','Comprehensive corporate finance and advisory solutions.','Seven integrated practices covering capital raising, listing, lending, transactions, finance leadership and RERA compliance.')}
${ribbon()}
${kpiBand()}
<section><div class="wrap">${secHead('01','All practices','What we offer.','Select a practice to see its scope, interactive analysis and the outcomes we work toward.')}${practiceTable(true)}</div></section>
<section class="band band-blue"><div class="wrap">${secHead('02','Who we advise','Advice matched to the stage of the business.','Find the stage closest to yours and start with the practice that fits it.')}
  <div class="aud4">${AUD.map(([i,t,d,sl],n)=>`<a class="aud-c spot" href="#${sl}"><span class="aud-n">${pad2(n+1)}</span><h3>${t}</h3><p>${d}</p><span class="lnk">Start with ${SVC[sl].title} ${ic('arrow')}</span></a>`).join('')}</div></div></section>
<section class="alt"><div class="wrap">${secHead('03','Coverage','Practice relevance by company stage.','Read across a row to see where a practice applies; hover to highlight a stage.')}${MATRIX()}<p class="src">Indicative. Every mandate is scoped individually.</p></div></section>
<section class="band band-deep" data-tiles="diag-b"><div class="wrap">${secHead('04','Our approach','Independent advice, executed by one team.','')}
  <div class="mv2"><div><span class="kicker">Independent advice</span><h3>The route that fits your stage, not the one that is easiest to sell.</h3><p>We compare equity, debt, hybrid instruments and a listing side by side, with the trade-offs in writing, before recommending one.</p></div>
  <div><span class="kicker">One accountable team</span><h3>The adviser who scopes your mandate stays on it to closing.</h3><p>Capital markets, credit, valuation and CFO specialists work as one team, so a fundraise, a loan and a listing can be planned as one programme.</p></div></div></div></section>
<section><div class="wrap">${faqBlock(NEEDS,'Start from your business need.','Pick the question closest to your situation.')}</div></section>
${processHTML()}
${ctaBand()}`};
