/* =====================================================================
   components/sections.js
   Larger reusable sections and widgets: mandates ribbon, "firm at a
   glance" bento, capital network, analytics studio, engagement process,
   capital stack, step-by-step stepper, range sliders, and the scroll
   effects (glass tiles, spotlight, reveal on scroll).
   ===================================================================== */
'use strict';

/* ---------- Range sliders and stepper (practice tools) ---------- */
const v7Range=(id,label,unit,min,max,step,val)=>`<div class="range"><div class="top"><label for="${id}">${label}</label><b id="${id}v"></b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`;
const v7Lbl=el=>{const u=el.dataset.unit,v=+el.value;return u==='₹ Cr'?'₹'+v.toLocaleString('en-IN')+' Cr':u==='%'?v+'%':u==='x'?v+'x':u==='days'?v+' days':u==='yrs'?v+' yrs':u==='sq m'?v.toLocaleString('en-IN')+' sq m':u==='units'?v+(v===1?' unit':' units'):String(v)};
const stepper=(id,steps)=>`<div class="vstep" id="${id}"><div class="vstep-rail" role="tablist">${steps.map((s,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}"><span>${i+1}</span>${s[0]}</button>`).join('')}</div><div class="vstep-panel" aria-live="polite"><b>${steps[0][0]}</b><p>${steps[0][1]}</p></div></div>`;
function bindStepper(id,steps){const r=document.getElementById(id);if(!r)return;const bs=[...r.querySelectorAll('[role=tab]')],p=r.querySelector('.vstep-panel');
  bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.classList.toggle('done',k<i)});p.innerHTML=`<b>${steps[i][0]}</b><p>${steps[i][1]}</p>`})}

/* ---------- Mandates ribbon ---------- */
const ribbon=()=>{const row=RIBBON.map(([t,s])=>`<a href="#${s}">${t}</a><i aria-hidden="true">/</i>`).join('');
  return `<div class="ribbon" aria-label="Mandate types we advise on"><span class="rb-tag">Mandates</span><div class="rb-view"><div class="rb-track">${row}<span aria-hidden="true" class="rb-dup">${row}</span></div></div></div>`};

/* ---------- Capital network and "firm at a glance" bento ---------- */
function networkSVG(){
  const W=500,H=250,cx=W/2,cy=H/2,rx=135,ry=92;
  let s=`<svg class="net" viewBox="0 0 ${W} ${H}" role="img" aria-label="Beyond Matrix at the centre of banks, NBFCs, PE and VC funds, HNIs, exchanges and strategic buyers">`;
  const pts=NET_NODES.map(([l],i)=>{const a=-Math.PI/2+i*Math.PI*2/NET_NODES.length;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a),l]});
  pts.forEach(([x,y],i)=>{s+=`<line class="net-l" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="--i:${i}"/>`});
  pts.forEach(([x,y],i)=>{const n=pts[(i+1)%pts.length];s+=`<line class="net-r" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${n[0].toFixed(1)}" y2="${n[1].toFixed(1)}"/>`});
  pts.forEach(([x,y,l],i)=>{const anc=Math.abs(x-cx)<10?'middle':x>cx?'start':'end',dx=anc==='middle'?0:x>cx?10:-10,dy=Math.abs(x-cx)<10?(y<cy?-12:20):4;
    s+=`<circle class="net-n" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" style="--i:${i}"/><text class="net-t" x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="${anc}">${l}</text>`});
  s+=`<circle class="net-c2" cx="${cx}" cy="${cy}" r="30"/><circle class="net-c" cx="${cx}" cy="${cy}" r="22"/><text class="net-ct" x="${cx}" y="${cy+4}" text-anchor="middle">BM</text>`;
  return s+'</svg>';
}
const bento=()=>`<section class="bento-sec"><div class="wrap">
  ${secHead('','The firm at a glance','Built for decisions that cannot be undone.','How we work, who we work with, and what you can expect from the first call.')}
  <div class="bento">
    <div class="bt bt-a spot rv"><span class="kicker inv">Operating model</span><h3>One senior team, from mandate to closing.</h3><p>The adviser who scopes your mandate stays on it through negotiation, approvals and closing.</p>
      <ol class="bt-track">${['Assess','Structure','Execute','Support'].map((t,i)=>`<li style="--i:${i}"><span>${pad2(i+1)}</span>${t}</li>`).join('')}</ol></div>
    <div class="bt bt-b spot rv"><span class="kicker">Response time</span><b class="bt-big">1</b><span class="bt-unit">business day</span><p>A senior adviser replies to every inquiry.</p></div>
    <div class="bt bt-c spot rv"><span class="bt-ico">${ic('lock')}</span><span class="kicker">Confidential by default</span><p>NDA before data, need-to-know access, and no outreach to investors or buyers without your written approval.</p></div>
    <div class="bt bt-d spot rv"><span class="kicker">Capital network</span><h3>Relationships across the capital stack.</h3>${networkSVG()}</div>
    <div class="bt bt-e spot rv"><span class="kicker">Capital routes compared</span><ul class="routes">${[['Equity','Growth capital, PE/VC, IPO','s1'],['Debt','Working capital, term, project','s2'],['Hybrid','CCDs, CCPS, mezzanine','s3']].map(([t,d,c])=>`<li><i class="${c}"></i><b>${t}</b><small>${d}</small></li>`).join('')}</ul><p>We model every route side by side before recommending one.</p></div>
    <div class="bt bt-f spot rv"><span class="kicker">Sectors</span><div class="chips">${['Manufacturing','Pharma','Infrastructure','Technology'].map(t=>`<span>${t}</span>`).join('')}<span class="more">and more</span></div><p>Promoter-led businesses across India.</p></div>
  </div>
</div></section>`;

/* ---------- Analytics studio (Home) ---------- */
const studioHTML=()=>`<section class="studio-sec"><div class="wrap">
  ${svcHead('Analytics studio','Model your next move <em>in real time.</em>','Two working calculators our advisers use in first conversations. Move the sliders and the charts update instantly. Figures are illustrative and stay on your device.')}
  <div class="studio">
    <div class="st-tabs" role="tablist" aria-label="Calculators">
      <button role="tab" id="tab-wacc" aria-selected="true" aria-controls="pane-wacc">${ic('layers')} Cost of capital</button>
      <button role="tab" id="tab-grow" aria-selected="false" aria-controls="pane-grow">${ic('trend')} Growth & valuation</button>
    </div>
    <div class="st-pane" id="pane-wacc" role="tabpanel" aria-labelledby="tab-wacc">
      <div class="st-controls">
        ${rng('wEq','Equity share of funding','%',10,90,5,60)}
        ${rng('wKe','Cost of equity (investor return)','%',10,30,0.5,18)}
        ${rng('wKd','Interest rate on debt','%',7,18,0.25,10.5)}
        ${rng('wTax','Effective tax rate','%',15,35,0.5,25.2)}
      </div>
      <div class="st-out">
        <div class="kpi-row"><div class="kpi2 accent"><span>Weighted cost of capital</span><b id="wWacc">—</b></div><div class="kpi2"><span>After-tax cost of debt</span><b id="wKdat">—</b></div><div class="kpi2"><span>Annual cost on ₹100 Cr</span><b id="wAnn">—</b></div></div>
        <div class="chart-card"><div class="cc-head"><b>Cost by source</b><small>% per year</small></div><div class="bars3" id="wBars"></div></div>
        <div class="chart-card"><div class="cc-head"><b>Funding mix</b><small>share of ₹100</small></div><div class="mixbar" id="wMix"></div><p class="insight" id="wInsight"></p></div>
      </div>
    </div>
    <div class="st-pane" id="pane-grow" role="tabpanel" aria-labelledby="tab-grow" hidden>
      <div class="st-controls">
        ${rng('gRev','Current annual revenue','₹ Cr',5,500,5,60)}
        ${rng('gCagr','Expected revenue growth (CAGR)','%',5,50,1,22)}
        ${rng('gMar','EBITDA margin','%',5,40,1,16)}
        ${rng('gMul','EV / EBITDA multiple','x',4,30,0.5,12)}
      </div>
      <div class="st-out">
        <div class="kpi-row"><div class="kpi2 accent"><span>Implied value in year 5</span><b id="gEv">—</b></div><div class="kpi2"><span>Year-5 revenue</span><b id="gR5">—</b></div><div class="kpi2"><span>Value created vs today</span><b id="gUp">—</b></div></div>
        <div class="chart-card"><div class="cc-head"><b>5-year projection</b><small>₹ Cr · hover a year</small></div><div class="gchart" id="gChart"></div><div class="legend"><span><i class="lg-a"></i>Revenue</span><span><i class="lg-b"></i>EBITDA</span></div></div>
        <p class="insight" id="gInsight"></p>
      </div>
    </div>
    <p class="disclaim">Indicative models for discussion only, not investment advice. Real valuations depend on sector, governance, market conditions and diligence.</p>
  </div>
</div></section>`;
function rng(id,label,unit,min,max,step,val){return `<div class="range"><div class="top"><label for="${id}">${label}</label><b id="${id}v"></b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`}

function bindStudio(){
  const $=id=>document.getElementById(id);
  if(!$('pane-wacc'))return;
  const tabs=document.querySelectorAll('.st-tabs [role=tab]');
  tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);$(x.getAttribute('aria-controls')).hidden=!on})});
  const lbl=(id)=>{const e=$(id);const u=e.dataset.unit;$(id+'v').textContent=u==='₹ Cr'?'₹'+e.value+' Cr':e.value+(u==='x'?'x':'%')};
  const wacc=()=>{['wEq','wKe','wKd','wTax'].forEach(lbl);
    const E=+wEq.value/100,D=1-E,ke=+wKe.value,kd=+wKd.value,t=+wTax.value/100,kdat=kd*(1-t),w=E*ke+D*kdat;
    $('wWacc').textContent=w.toFixed(2)+'%';$('wKdat').textContent=kdat.toFixed(2)+'%';$('wAnn').textContent='₹'+w.toFixed(2)+' Cr';
    const max=Math.max(ke,kd,w)*1.15;
    $('wBars').innerHTML=[['Equity',ke,'b-eq'],['Debt (pre-tax)',kd,'b-dp'],['Debt (after tax)',kdat,'b-da'],['Blended (WACC)',w,'b-w']].map(([l,v,c])=>`<div class="cbar"><span>${l}</span><div class="t"><i class="${c}" style="width:${v/max*100}%"></i></div><b>${v.toFixed(1)}%</b></div>`).join('');
    $('wMix').innerHTML=`<i class="m-eq" style="width:${E*100}%"><span>Equity ${Math.round(E*100)}%</span></i><i class="m-d" style="width:${D*100}%"><span>Debt ${Math.round(D*100)}%</span></i>`;
    const alt=(E-0.1)*ke+(D+0.1)*kdat;
    $('wInsight').innerHTML=E>0.15?`${ic('spark')}<span>Shifting 10% of funding from equity to debt would move your blended cost to <b>${alt.toFixed(2)}%</b>, ${alt<w?'saving':'adding'} about <b>₹${Math.abs((w-alt)).toFixed(2)} Cr</b> a year on ₹100 Cr, if lenders support the extra leverage.</span>`:`${ic('alert')}<span>Debt is already ${Math.round(D*100)}% of funding. Lenders typically look closely at coverage ratios at this level.</span>`;
  };
  const grow=()=>{['gRev','gCagr','gMar','gMul'].forEach(lbl);
    const r0=+gRev.value,g=+gCagr.value/100,m=+gMar.value/100,mul=+gMul.value;
    const yrs=[0,1,2,3,4,5].map(i=>({y:i===0?'Today':'Y'+i,rev:r0*Math.pow(1+g,i)}));yrs.forEach(d=>d.eb=d.rev*m);
    const ev0=r0*m*mul,ev5=yrs[5].eb*mul;
    $('gEv').textContent=fmtCr(ev5);$('gR5').textContent=fmtCr(yrs[5].rev);$('gUp').textContent=(ev5/ev0).toFixed(1)+'x';
    const W=620,H=260,pl=48,pr=12,pt=14,pb=30,mx=yrs[5].rev*1.1;
    const nice=v=>{const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return (n<=1?1:n<=2?2:n<=5?5:10)*p};
    const step=nice(mx/4),top=Math.ceil(mx/step)*step;
    const x=i=>pl+(W-pl-pr)*(i/5),y=v=>pt+(H-pt-pb)*(1-v/top);
    let ticks='';for(let v=0;v<=top+1e-9;v+=step)ticks+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end">${v>=1000?(v/1000)+'K':Math.round(v)}</text>`;
    const line=yrs.map((d,i)=>`${i?'L':'M'}${x(i)} ${y(d.rev)}`).join(' ');
    const area=line+` L${x(5)} ${y(0)} L${x(0)} ${y(0)} Z`;
    const bw=26;
    const bars=yrs.map((d,i)=>`<rect class="eb" x="${x(i)-bw/2}" y="${y(d.eb)}" width="${bw}" height="${Math.max(0,y(0)-y(d.eb))}" rx="4"/>`).join('');
    const pts=yrs.map((d,i)=>`<circle class="pt${i===5?' end':''}" cx="${x(i)}" cy="${y(d.rev)}" r="${i===5?6:4}"/>`).join('');
    const hits=yrs.map((d,i)=>`<rect class="hit" x="${x(i)-(W-pl-pr)/10}" y="${pt}" width="${(W-pl-pr)/5}" height="${H-pt-pb}" fill="transparent" data-i="${i}"/>`).join('');
    const labs=yrs.map((d,i)=>`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${d.y}</text>`).join('');
    $('gChart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Five-year revenue and EBITDA projection"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2340C9" stop-opacity=".28"/><stop offset="1" stop-color="#2340C9" stop-opacity="0"/></linearGradient></defs>${ticks}${bars}<path d="${area}" fill="url(#ga)"/><path d="${line}" class="rl"/><line class="xh" id="gX" x1="0" x2="0" y1="${pt}" y2="${H-pb}" hidden/>${pts}${labs}<text class="endl" x="${x(5)-10}" y="${y(yrs[5].rev)-12}" text-anchor="end">${fmtCr(yrs[5].rev)}</text>${hits}</svg><div class="tip" hidden></div>`;
    const tip=$('gChart').querySelector('.tip'),xh=$('gX');
    $('gChart').querySelectorAll('.hit').forEach(h=>{h.onmouseenter=()=>{const d=yrs[+h.dataset.i];const svg=$('gChart').querySelector('svg').getBoundingClientRect(),c=$('gChart').getBoundingClientRect();const sx=svg.width/W;
      xh.setAttribute('x1',x(+h.dataset.i));xh.setAttribute('x2',x(+h.dataset.i));xh.removeAttribute('hidden');
      tip.innerHTML=`<b>${d.y}</b><br>Revenue ${fmtCr(d.rev)}<br>EBITDA ${fmtCr(d.eb)}<br>Value ${fmtCr(d.eb*mul)}`;tip.style.left=(svg.left-c.left+x(+h.dataset.i)*sx)+'px';tip.style.top=(svg.top-c.top+y(d.rev)*sx)+'px';tip.hidden=false};
      h.onmouseleave=()=>{tip.hidden=true;xh.setAttribute('hidden','')}});
    $('gInsight').innerHTML=`${ic('spark')}<span>At ${Math.round(g*100)}% growth, revenue roughly ${g>=0.15?'doubles in '+(Math.log(2)/Math.log(1+g)).toFixed(1)+' years':'grows '+((Math.pow(1+g,5)-1)*100).toFixed(0)+'% over five years'}. Each extra point of EBITDA margin adds about <b>${fmtCr(yrs[5].rev*0.01*mul)}</b> to year-5 value at a ${mul}x multiple.</span>`;
  };
  ['wEq','wKe','wKd','wTax'].forEach(id=>$(id).addEventListener('input',wacc));
  ['gRev','gCagr','gMar','gMul'].forEach(id=>$(id).addEventListener('input',grow));
  wacc();grow();
}

/* ---------- Engagement process ---------- */
const processHTML=(alt=true)=>`<section class="sec-proc"><div class="wrap">
  ${svcHead('How an engagement runs','A clear path from <em>first call to closing.</em>','Select a stage to see what happens and what you receive. A structured process means fewer surprises for promoters, investors and lenders alike.')}
  <div class="proc" id="proc">
    <div class="proc-rail" role="tablist" aria-label="Engagement stages"><span class="proc-line"><i id="procFill"></i></span>
      ${PROCESS.map((p,i)=>`<button role="tab" id="pt-${i}" aria-selected="${i===0}" aria-controls="proc-panel" data-i="${i}" tabindex="${i===0?0:-1}"><span class="pdot">${String(i+1).padStart(2,'0')}</span><span class="plbl">${p[0]}</span></button>`).join('')}
    </div>
    <div class="proc-panel" id="proc-panel" role="tabpanel" aria-live="polite">${procPanel(0)}</div>
  </div>
</div></section>`;
function procPanel(i){const p=PROCESS[i];return `<div class="pp-l"><span class="pp-ico">${ic(p[3]==='search'?'target':p[3])}</span><span class="eyebrow">Stage ${i+1} of ${PROCESS.length}</span><h3>${p[0]}</h3><p class="muted">${p[1]}</p></div>
 <div class="pp-r"><span class="xp-h">What you receive</span><ul class="xp-ul">${p[2].map(x=>`<li>${ic('checkc')}${x}</li>`).join('')}</ul>
 <div class="pp-nav"><button class="btn btn-ghost btn-sm" data-pstep="${i-1}" ${i===0?'disabled':''}>Previous</button><button class="btn btn-primary btn-sm" data-pstep="${i+1}" ${i===PROCESS.length-1?'disabled':''}>Next stage ${ic('arrow')}</button></div></div>`}
function bindProcess(){
  const root=document.getElementById('proc');if(!root)return;
  const tabs=[...root.querySelectorAll('[role=tab]')],panel=document.getElementById('proc-panel'),fill=document.getElementById('procFill');
  let cur=0,auto=null;
  const sel=(i,focus)=>{if(i<0||i>=tabs.length)return;cur=i;tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.classList.toggle('done',k<i);t.tabIndex=k===i?0:-1});
    fill.style.width=(i/(tabs.length-1)*100)+'%';panel.innerHTML=procPanel(i);panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
    panel.querySelectorAll('[data-pstep]').forEach(b=>b.onclick=()=>{stop();sel(+b.dataset.pstep)});if(focus)tabs[i].focus()};
  const stop=()=>{clearInterval(auto);auto=null};
  tabs.forEach((t,i)=>{t.onclick=()=>{stop();sel(i)};t.onkeydown=e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();stop();sel((i+k+tabs.length)%tabs.length,true)}}});
  root.addEventListener('pointerenter',stop,{once:true});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)auto=setInterval(()=>sel((cur+1)%tabs.length),6000);
  sel(0);
}

/* ---------- Capital stack (Home) ---------- */
const capitalStack=()=>`<div class="cstack" aria-label="Illustrative capital plan">
  <div class="cs-head"><b>An illustrative capital plan</b><span class="mono">₹ crore</span></div>
  <div class="cs-layers">
    <a class="cs-l cs-ipo" href="#ipo-advisory"><div><b>SME / Mainboard IPO</b><small>Listing in 24 to 36 months</small></div><span class="mono">Next stage</span></a>
    <a class="cs-l cs-eq" href="#fund-raising" style="--w:100%"><div><b>Growth equity</b><small>PE / family office round</small></div><span class="mono">40.00</span></a>
    <a class="cs-l cs-mez" href="#corporate-finance-advisory"><div><b>Structured / mezzanine</b><small>NCDs, convertible instruments</small></div><span class="mono">15.00</span></a>
    <a class="cs-l cs-debt" href="#debt-advisory"><div><b>Senior debt</b><small>Term loan and working capital</small></div><span class="mono">25.00</span></a>
  </div>
  <div class="cs-bar" aria-hidden="true"><i class="s-eq" style="width:50%"></i><i class="s-mez" style="width:18.75%"></i><i class="s-debt" style="width:31.25%"></i></div>
  <div class="cs-leg"><span><i class="s-eq"></i>Equity 50%</span><span><i class="s-mez"></i>Mezzanine 19%</span><span><i class="s-debt"></i>Debt 31%</span></div>
  <p class="cs-foot">Example only. Every plan we build starts from your cash flows, not a template.</p>
</div>`;
const stackSection=()=>`<section class="stack-sec"><div class="wrap stack-g">
  <div class="stack-copy">${secHead('','Capital planning','Capital, structured for the next stage of your business.','Most clients start with one need and stay for the next. A company that raises debt today is often preparing for equity or a listing tomorrow, so we plan the whole stack, not one layer.')}
    <ul class="trust"><li>Led by Chartered Accountants</li><li>Institutional investor and lender network</li><li>Strict confidentiality on every mandate</li></ul>
    <a class="btn btn-ink" href="#contact-us">Plan your capital stack ${ic('arrow')}</a></div>
  ${capitalStack()}
</div></section>`;

/* ---------- Visual effects: glass tiles, spotlight, scroll progress, reveal ---------- */
function addTiles(){
  // translucent glass tiles on some blue sections (never on page heroes): varied corner layouts, some sections left plain
  const PAT=['diag-a','pair-r','none','diag-b','pair-l','none'];
  document.querySelectorAll('main .band,main .sec-proc,main .cta,main .bpanel').forEach((el,i)=>{
    if(el.querySelector(':scope>.gtile'))return;
    // no tiles in the closing banner on the About and Tools & Analytics pages
    if(el.matches('.cta')&&['about-us','toolkit'].includes(route()))return;
    const pat=el.dataset.tiles||PAT[i%PAT.length];if(pat==='none')return;
    const sm=el.matches('.bpanel,.cta')?' sm':'';
    const pos=pat==='diag-a'?['tr','bl']:pat==='diag-b'?['tl','br']:pat==='pair-r'?['br','br2']:['bl','bl2'];
    el.insertAdjacentHTML('afterbegin',pos.map((p,k)=>`<span class="gtile ${k?'t2':'t1'} p-${p}${sm}" aria-hidden="true"></span>`).join(''));
  });
}
function bindTrend(){
  addTiles();
  // spotlight follows the pointer on cards
  if(!window.__bmSpot&&matchMedia('(hover:hover)').matches){window.__bmSpot=true;
    document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.spot');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})}
  // scroll progress
  const bar=document.getElementById('sprog');
  if(bar){const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};f();window.addEventListener('scroll',f,{passive:true})}
  // reveal on scroll
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const els=document.querySelectorAll('main .sh,main .prow,main .aud-c,main .plist li,main .why4>div,main .kb3>div,main .steps4 li,main .mv2>div,main .rv,main .lc-card,main .studio,main .proc,main .mx-wrap,main .scope,main .tool-blk,main .faq2-r .acc');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  els.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight){el.classList.add('in');return}el.classList.add('rv');el.style.setProperty('--d',((i%4)*70)+'ms');io.observe(el)});
}
