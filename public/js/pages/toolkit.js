/* =====================================================================
   pages/toolkit.js
   Tools & Analytics page (#toolkit): business loan EMI calculator,
   IPO readiness self-check and service finder.
   ===================================================================== */
'use strict';

P.toolkit=()=>`${pageHead('<span>Tools & Analytics</span>','Tools & Analytics','Run the numbers before your first call.','Three free tools to frame your requirement. Results are indicative and stay in your browser.')}
<section><div class="wrap grid g2" style="align-items:start">
  <div class="tool" id="emi">
    <div class="tool-head"><span class="ico-box">${ic('calc')}</span><div><h3>Business loan EMI calculator</h3><span class="muted" style="font-size:.88rem">Reducing-balance monthly instalment</span></div></div>
    <div class="range"><div class="top"><label for="eP">Loan amount</label><b id="ePv"></b></div><input type="range" id="eP" min="1000000" max="500000000" step="500000" value="50000000"></div>
    <div class="range"><div class="top"><label for="eR">Interest rate (p.a.)</label><b id="eRv"></b></div><input type="range" id="eR" min="7" max="20" step="0.25" value="10.5"></div>
    <div class="range"><div class="top"><label for="eN">Tenure</label><b id="eNv"></b></div><input type="range" id="eN" min="12" max="180" step="6" value="60"></div>
    <div class="out"><div><span>Monthly EMI</span><b id="eEmi"></b></div><div><span>Total interest</span><b id="eInt"></b></div><div><span>Total payable</span><b id="eTot"></b></div></div>
    <div><div class="meter" aria-hidden="true"><i id="eBar"></i></div><div style="display:flex;justify-content:space-between;font-size:.8rem;margin-top:6px" class="muted"><span>■ Principal</span><span id="eShare"></span></div></div>
    <p class="disclaim">Indicative calculation. Actual rates, fees and eligibility depend on the lender's assessment. <a href="#debt-advisory">Talk to our debt team →</a></p>
  </div>
  <div class="tool" id="ipoq">
    <div class="tool-head"><span class="ico-box">${ic('target')}</span><div><h3>IPO readiness self-check</h3><span class="muted" style="font-size:.88rem">Six questions, about one minute</span></div></div>
    <div id="ipoQs" style="display:grid;gap:14px"></div>
    <div><div style="display:flex;justify-content:space-between;font-size:.88rem"><b>Readiness score</b><b id="ipoScore" class="num">0 / 100</b></div><div class="meter" style="margin-top:6px"><i id="ipoBar" style="width:0"></i></div></div>
    <div class="finder-res" id="ipoRes" aria-live="polite"></div>
    <p class="disclaim">A qualitative self-check, not a regulatory eligibility test. Exchange and SEBI criteria are assessed in detail during engagement.</p>
  </div>
  <div class="tool" id="finder" style="grid-column:1/-1">
    <div class="tool-head"><span class="ico-box">${ic('compass')}</span><div><h3>Service finder</h3><span class="muted" style="font-size:.88rem">Tell us your goal and we'll point you to the right team</span></div></div>
    <div class="seg" id="goalSeg">${[['grow','Raise growth capital'],['list','List on an exchange'],['borrow','Borrow / refinance'],['cfo','Get finance leadership'],['deal','Buy, sell or merge'],['plan','Plan strategy & valuation'],['rera','Register or regularise a real estate project']].map(([v,l])=>`<label><input type="radio" name="goal" value="${v}"> ${l}</label>`).join('')}</div>
    <div class="finder-res" id="finderRes" aria-live="polite"><span class="muted">Pick a goal to see the recommended service.</span></div>
  </div>
</div></section>
<section class="band band-blue"><div class="wrap">${secHead('','How to use these tools','Three quick ways to frame your requirement.','Each tool takes about a minute. Results stay in your browser and are a starting point for the first conversation.')}
  <div class="aud4 g3">${[['Business loan EMI','Size a facility: see the monthly instalment, total interest and how much a lower rate saves.','emi','Open the calculator'],['IPO readiness self-check','Six questions on scale, governance and reporting give an indicative readiness score.','ipoq','Take the self-check'],['Service finder','Pick your goal and we point you to the practice and team best placed to help.','finder','Find a practice']].map(([t,d,id,l],n)=>`<a class="aud-c spot" href="#toolkit" data-jump="${id}"><span class="aud-n">${pad2(n+1)}</span><h3>${t}</h3><p>${d}</p><span class="lnk">${l} ${ic('arrow')}</span></a>`).join('')}</div></div></section>
${ctaBand()}`;

function bindTools(){
  const P_=document.getElementById('eP'),R_=document.getElementById('eR'),N_=document.getElementById('eN');
  const calc=()=>{const p=+P_.value,r=+R_.value/1200,n=+N_.value;const emi=p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);const tot=emi*n;
    ePv.textContent=inrShort(p);eRv.textContent=(+R_.value).toFixed(2)+'%';eNv.textContent=n+' months ('+(n/12).toFixed(n%12?1:0)+' yrs)';
    eEmi.textContent=inr(emi);eInt.textContent=inrShort(tot-p);eTot.textContent=inrShort(tot);eBar.style.width=(p/tot*100)+'%';eShare.textContent=`Interest is ${Math.round((tot-p)/tot*100)}% of total`};
  [P_,R_,N_].forEach(e=>e.oninput=calc);calc();
  const Q=[['Audited financials for the last 3 years?',['Yes','Partly','No'],[20,8,0]],['Net worth positive and profitable track record?',['Yes','Breakeven','No'],[20,8,0]],['Independent directors & board committees in place?',['Yes','Planned','No'],[15,6,0]],['Statutory filings (GST, TDS, ROC) up to date?',['Yes','Mostly','No'],[15,6,0]],['Clean promoter and company litigation history?',['Yes','Minor','Material'],[15,6,0]],['Clear use of IPO proceeds and growth plan?',['Yes','Draft','No'],[15,6,0]]];
  const box=document.getElementById('ipoQs');box.innerHTML=Q.map((q,i)=>`<div class="quiz-q"><span class="lbl" style="font-size:.9rem;font-weight:600" id="iq${i}">${q[0]}</span><div class="seg" role="radiogroup" aria-labelledby="iq${i}">${q[1].map((o,j)=>`<label><input type="radio" name="iq${i}" value="${j}"> ${o}</label>`).join('')}</div></div>`).join('');
  const score=()=>{let s=0,a=0;Q.forEach((q,i)=>{const v=box.querySelector(`[name=iq${i}]:checked`);if(v){a++;s+=q[2][+v.value]}});ipoScore.textContent=s+' / 100';ipoBar.style.width=s+'%';
    ipoRes.innerHTML=a<Q.length?`<span class="muted">${Q.length-a} question${Q.length-a>1?'s':''} left.</span>`:s>=80?`<b>Strong foundation.</b><span>You may be ready to begin formal IPO preparation. An adviser can map platform choice (SME or Mainboard) and a realistic timeline.</span><a class="btn btn-primary btn-sm" style="justify-self:start" href="#ipo-advisory">Request IPO consultation</a>`:s>=50?`<b>Good progress, some gaps.</b><span>A readiness assessment would identify what to close first, typically governance and restated financials.</span><a class="btn btn-primary btn-sm" style="justify-self:start" href="#ipo-advisory">Book a readiness review</a>`:`<b>Early stage.</b><span>Start with financial discipline and governance. Our Virtual CFO team often prepares companies 12–24 months ahead of an IPO.</span><a class="btn btn-primary btn-sm" style="justify-self:start" href="#virtual-cfo-services">Explore Virtual CFO</a>`};
  box.addEventListener('change',score);score();
  const M={grow:'fund-raising',list:'ipo-advisory',borrow:'debt-advisory',cfo:'virtual-cfo-services',deal:'mergers-acquisitions',plan:'corporate-finance-advisory',rera:'rera-consulting'};
  document.getElementById('goalSeg').addEventListener('change',e=>{const s=SVC[M[e.target.value]];finderRes.innerHTML=`<span class="eyebrow">Recommended</span><b style="font-family:var(--f-display);font-size:1.2rem">${s.title}</b><span>${s.short}</span><div class="benefit-row">${s.features.slice(0,3).map(f=>`<span class="pill" style="background:var(--surface)">${ic('check')} ${f[0]}</span>`).join('')}</div><a class="btn btn-primary btn-sm" style="justify-self:start" href="#${s.slug}">Go to ${s.title} ${ic('arrow')}</a>`});
}
