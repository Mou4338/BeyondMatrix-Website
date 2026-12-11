/* =====================================================================
   components/figures.js
   Computed SVG charts: the capital-lifecycle figure (Home), the
   practice-by-stage matrix (Services) and one header figure per practice.
   ===================================================================== */
'use strict';

let FIGN=0;
const figure=(svg,cap,note='Illustrative')=>`<figure class="fig"><div class="fig-body">${svg}</div><figcaption><b>Figure ${++FIGN}</b><span>${cap}</span>${note?`<em>${note}</em>`:''}</figcaption></figure>`;

/* Figure: where practices engage across the capital lifecycle (home hero) */
function lifecycleFig(){
  const W=620,H=430,pl=118,pr=14,top=26,ch=150,cw=(W-pl-pr)/6;
  const xc=i=>pl+cw*i+cw/2, ev=[5,11,24,44,72,100], y=v=>top+ch-(v/100)*ch;
  const line=ev.map((v,i)=>`${i?'L':'M'}${xc(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const area=line+` L${xc(5)} ${top+ch} L${xc(0)} ${top+ch} Z`;
  const rowY=i=>top+ch+48+i*30;
  let s=`<svg class="lc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Where Beyondmatrix practices engage across a company's capital lifecycle">`;
  s+=STAGES.map((st,i)=>`<rect class="lc-col" data-i="${i}" x="${pl+cw*i}" y="${top-14}" width="${cw}" height="${H-top-6}"/>`).join('');
  for(let g=0;g<=4;g++){const yy=top+ch*g/4;s+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}"/>`}
  s+=`<text class="ax" x="${pl-12}" y="${top+4}" text-anchor="end">Enterprise</text><text class="ax" x="${pl-12}" y="${top+18}" text-anchor="end">value</text>`;
  s+=`<path class="lc-area" d="${area}"/><path class="lc-line" d="${line}"/>`;
  s+=ev.map((v,i)=>`<circle class="lc-pt" data-i="${i}" cx="${xc(i)}" cy="${y(v)}" r="4.5"/>`).join('');
  s+=STAGES.map((st,i)=>`<text class="lc-st" data-i="${i}" x="${xc(i)}" y="${top+ch+24}" text-anchor="middle">${st}</text>`).join('');
  s+=`<line class="gl strong" x1="${pl}" x2="${W-pr}" y1="${top+ch}" y2="${top+ch}"/>`;
  SPANS.forEach(([slug,a,b],k)=>{const yy=rowY(k);
    s+=`<text class="lc-lbl" x="${pl-12}" y="${yy+5}" text-anchor="end">${SVC[slug].title.replace(' Advisory','').replace('Virtual CFO Services','Virtual CFO').replace('Mergers & Acquisitions','M&A').replace('RERA Consulting','RERA')}</text>`;
    s+=`<line class="lc-track" x1="${pl+6}" x2="${W-pr-6}" y1="${yy}" y2="${yy}"/>`;
    s+=`<a href="#${slug}"><rect class="lc-bar" data-a="${a}" data-b="${b}" x="${pl+cw*a+6}" y="${yy-7}" width="${cw*(b-a+1)-12}" height="14" rx="3"><title>${SVC[slug].title}: ${STAGES[a]} to ${STAGES[b]}</title></rect></a>`});
  s+=STAGES.map((st,i)=>`<rect class="lc-hit" data-i="${i}" x="${pl+cw*i}" y="${top-14}" width="${cw}" height="${H-top-6}" tabindex="0" aria-label="${st} stage"><title>${st}</title></rect>`).join('');
  return s+'</svg>';
}
function bindLifecycle(){
  const svg=document.querySelector('svg.lc');if(!svg)return;const out=document.getElementById('lcOut');
  const show=i=>{svg.setAttribute('data-stage',i);svg.querySelectorAll('.lc-bar').forEach(b=>b.classList.toggle('on',i>=+b.dataset.a&&i<=+b.dataset.b));
    svg.querySelectorAll('.lc-col,.lc-pt,.lc-st').forEach(e=>e.classList.toggle('on',+e.dataset.i===i));
    const list=SPANS.filter(([,a,b])=>i>=a&&i<=b).map(([s])=>`<a href="#${s}">${SVC[s].title}</a>`).join('');
    if(out)out.innerHTML=`<span class="kicker">At the ${STAGES[i]} stage</span><div class="lc-links">${list}</div>`};
  svg.querySelectorAll('.lc-hit').forEach(h=>{const i=+h.dataset.i;h.addEventListener('mouseenter',()=>show(i));h.addEventListener('focus',()=>show(i));h.addEventListener('click',()=>show(i))});
  show(2);
}

/* Practice figures */
const FIGS={
 'ipo-advisory':()=>{const ph=[['Readiness assessment',0,2],['Restatement & governance',1,4.2],['Team & draft offer document',3,6.2],['Regulatory approvals',5,8.2],['Marketing & pricing',7.4,9.2],['Listing',9.2,10]];
   const W=560,H=300,pl=190,pr=16,t=18,rh=40,x=v=>pl+(W-pl-pr)*v/10;
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Indicative sequencing of an IPO programme">`;
   for(let g=0;g<=10;g+=2.5)s+=`<line class="gl" x1="${x(g)}" x2="${x(g)}" y1="${t-6}" y2="${t+rh*6}"/>`;
   ph.forEach(([n,a,b],i)=>{const yy=t+i*rh;s+=`<text class="lbl" x="${pl-12}" y="${yy+22}" text-anchor="end">${n}</text><rect class="${i===5?'s3':'s1'}" x="${x(a)}" y="${yy+10}" width="${x(b)-x(a)}" height="18" rx="3"><title>${n}</title></rect>`});
   s+=`<text class="ax" x="${x(0)}" y="${H-10}">Mandate</text><text class="ax" x="${x(10)}" y="${H-10}" text-anchor="end">Listing day</text>`;
   return s+'</svg>'},
 'fund-raising':()=>{const W=560,H=250,pl=86,pr=16,bw=W-pl-pr,rows=[['Before',[[80,'Founders','s1'],[20,'Other holders','s2']]],['After round',[[64,'Founders','s1'],[16,'Others','s2'],[20,'New investors','s3']]]];
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ownership before and after a ₹25 crore raise at ₹100 crore pre-money">`;
   rows.forEach(([n,segs],r)=>{const yy=40+r*92;let x0=pl;s+=`<text class="lbl b" x="${pl-12}" y="${yy+27}" text-anchor="end">${n}</text>`;
     segs.forEach(([v,l,c])=>{const w=bw*v/100;s+=`<rect class="${c}" x="${x0}" y="${yy}" width="${w-2}" height="44" rx="3"><title>${l}: ${v}%</title></rect><text class="in" x="${x0+10}" y="${yy+20}">${v}%</text><text class="in sm" x="${x0+10}" y="${yy+36}">${l}</text>`;x0+=w})});
   s+=`<text class="ax" x="${pl}" y="${H-8}">0%</text><text class="ax" x="${W-pr}" y="${H-8}" text-anchor="end">100%</text>`;
   return s+'</svg>'},
 'debt-advisory':()=>{const P=10,n=60,rates=[9,10.5,12];const it=rates.map(r=>{const m=r/1200,e=P*m*Math.pow(1+m,n)/(Math.pow(1+m,n)-1);return e*n-P});
   const W=560,H=290,pl=56,pr=16,t=30,ch=200,mx=Math.ceil(Math.max(...it)/1)*1+0.5,y=v=>t+ch-(v/mx)*ch,bw=88,gap=(W-pl-pr-bw*3)/4;
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Total interest on a ₹10 crore five-year loan at three interest rates">`;
   for(let g=0;g<=Math.floor(mx);g++){s+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y(g)}" y2="${y(g)}"/><text class="ax" x="${pl-8}" y="${y(g)+4}" text-anchor="end">${g}</text>`}
   it.forEach((v,i)=>{const x=pl+gap+(bw+gap)*i;s+=`<rect class="${i===0?'s1':'s1 dim'}" x="${x}" y="${y(v)}" width="${bw}" height="${t+ch-y(v)}" rx="3"><title>${rates[i]}%: ${crN(v)} interest</title></rect><text class="val" x="${x+bw/2}" y="${y(v)-8}" text-anchor="middle">${crN(v)}</text><text class="lbl b" x="${x+bw/2}" y="${t+ch+20}" text-anchor="middle">${rates[i]}% p.a.</text>`});
   s+=`<text class="ax" x="${pl-8}" y="${t-12}" text-anchor="end">₹ Cr</text><line class="gl strong" x1="${pl}" x2="${W-pr}" y1="${t+ch}" y2="${t+ch}"/>`;
   s+=`<text class="note" x="${W-pr}" y="${t-12}" text-anchor="end">3 points of rate = ${crN(it[2]-it[0])} over 5 years</text>`;
   return s+'</svg>'},
 'virtual-cfo-services':()=>{const bal=[42,38,35,37,31,28,30,24,17,22,27,31,36],min=20,W=560,H=280,pl=48,pr=16,t=24,ch=200,x=i=>pl+(W-pl-pr)*i/12,y=v=>t+ch-(v/50)*ch;
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Thirteen-week cash balance forecast against a minimum cash threshold">`;
   for(let g=0;g<=50;g+=10)s+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y(g)}" y2="${y(g)}"/><text class="ax" x="${pl-8}" y="${y(g)+4}" text-anchor="end">${g}</text>`;
   const ln=bal.map((v,i)=>`${i?'L':'M'}${x(i)} ${y(v)}`).join(' ');
   s+=`<path class="area1" d="${ln} L${x(12)} ${y(0)} L${x(0)} ${y(0)} Z"/><path class="line1" d="${ln}"/>`;
   s+=`<line class="thr" x1="${pl}" x2="${W-pr}" y1="${y(min)}" y2="${y(min)}"/><text class="note" x="${W-pr}" y="${y(min)-6}" text-anchor="end">Minimum cash ₹20 L</text>`;
   bal.forEach((v,i)=>{s+=`<circle class="${v<min?'pt-bad':'pt'}" cx="${x(i)}" cy="${y(v)}" r="${v<min?5.5:3}"><title>Week ${i+1}: ₹${v} L</title></circle>`});
   s+=`<text class="note bad" x="${x(8)+10}" y="${y(17)+18}">Week 9 shortfall flagged early</text>`;
   [1,4,8,13].forEach(w=>s+=`<text class="ax" x="${x(w-1)}" y="${t+ch+18}" text-anchor="middle">W${w}</text>`);
   s+=`<text class="ax" x="${pl-8}" y="${t-10}" text-anchor="end">₹ L</text>`;
   return s+'</svg>'},
 'mergers-acquisitions':()=>{const ebitda=20,mult=9,ev=ebitda*mult,debt=40,cash=10,eq=ev-debt+cash;const st=[['Enterprise value',0,ev,'s1'],['Less: debt',ev-debt,ev,'s3'],['Plus: cash',ev-debt,ev-debt+cash,'s2'],['Equity value',0,eq,'s1 dk']];
   const W=560,H=290,pl=52,pr=16,t=34,ch=196,mx=200,y=v=>t+ch-(v/mx)*ch,bw=84,gap=(W-pl-pr-bw*4)/5;
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bridge from enterprise value to equity value">`;
   for(let g=0;g<=200;g+=50)s+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y(g)}" y2="${y(g)}"/><text class="ax" x="${pl-8}" y="${y(g)+4}" text-anchor="end">${g}</text>`;
   st.forEach(([n,a,b,c],i)=>{const x=pl+gap+(bw+gap)*i,v=b-a;s+=`<rect class="${c}" x="${x}" y="${y(b)}" width="${bw}" height="${y(a)-y(b)}" rx="3"><title>${n}: ${crN(i===1?-v:v)}</title></rect><text class="val" x="${x+bw/2}" y="${y(b)-8}" text-anchor="middle">${i===1?'−':i===2?'+':''}${crN(v)}</text><text class="lbl b" x="${x+bw/2}" y="${t+ch+20}" text-anchor="middle">${n}</text>`;
     if(i<3){const nx=x+bw,ny=y(i===0?ev:i===1?ev-debt:eq);s+=`<line class="conn" x1="${nx}" x2="${nx+gap}" y1="${ny}" y2="${ny}"/>`}});
   s+=`<text class="note" x="${pl}" y="${t-14}">EBITDA ₹${ebitda} Cr × ${mult.toFixed(1)}x EV/EBITDA</text><text class="ax" x="${W-pr}" y="${t-14}" text-anchor="end">₹ Cr</text><line class="gl strong" x1="${pl}" x2="${W-pr}" y1="${t+ch}" y2="${t+ch}"/>`;
   return s+'</svg>'},
 'rera-consulting':()=>{const M=['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],W=560,H=290,pl=92,pr=16,t=40,cw=(W-pl-pr)/12,x=m=>pl+cw*m;
   const rows=[['QPR due',122,[[0+19/30,'20 Apr','Q4 of previous FY'],[3+19/31,'20 Jul','Q1 Apr–Jun'],[6+19/31,'20 Oct','Q2 Jul–Sep'],[9+19/31,'20 Jan','Q3 Oct–Dec']],'s1'],['Form 5',200,[[6,'30 Sep','Annual statement of accounts']],'s3']];
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="MahaRERA filing calendar: quarterly progress reports due 20 April, 20 July, 20 October and 20 January, and Form 5 due 30 September">`;
   ['Q1','Q2','Q3','Q4'].forEach((q,i)=>{s+=`<rect x="${x(i*3)}" y="${t}" width="${cw*3}" height="${H-t-44}" fill="${i%2?'var(--paper)':'transparent'}"/><text class="ax" x="${x(i*3)+cw*1.5}" y="${t-14}" text-anchor="middle">${q}</text>`});
   for(let m=0;m<=12;m++)s+=`<line class="gl" x1="${x(m)}" x2="${x(m)}" y1="${t}" y2="${H-44}"/>`;
   M.forEach((m,i)=>s+=`<text class="ax" x="${x(i)+cw/2}" y="${H-26}" text-anchor="middle">${m}</text>`);
   s+=`<line class="gl strong" x1="${pl}" x2="${W-pr}" y1="${H-44}" y2="${H-44}"/><text class="ax" x="${pl}" y="${H-8}">Financial year: April to March</text>`;
   rows.forEach(([n,yy,pts,c])=>{s+=`<text class="lbl b" x="${pl-12}" y="${yy+4}" text-anchor="end">${n}</text><line class="conn" x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}"/>`;
     pts.forEach(([m,d,tip],k)=>{const cx=x(m);s+=`<rect class="${c}" x="${cx-7}" y="${yy-7}" width="14" height="14" rx="2" transform="rotate(45 ${cx} ${yy})"><title>${d}: ${tip}</title></rect><text class="val" x="${cx}" y="${yy-16}" text-anchor="middle">${d}</text>`})});
   return s+'</svg>'},
 'corporate-finance-advisory':()=>{const tax=0.252,ds=[];for(let d=0;d<=0.7001;d+=0.025)ds.push(+d.toFixed(3));
   const ke=d=>15+9*(d/(1-d))*0.5, kd=d=>(9+8*d*d)*(1-tax), w=d=>(1-d)*ke(d)+d*kd(d);
   let best=ds[0];ds.forEach(d=>{if(w(d)<w(best))best=d});
   const W=560,H=290,pl=46,pr=104,t=20,ch=210,x=d=>pl+(W-pl-pr)*d/0.7,y=v=>t+ch-((v-5)/22)*ch;
   const path=f=>ds.map((d,i)=>`${i?'L':'M'}${x(d).toFixed(1)} ${y(f(d)).toFixed(1)}`).join(' ');
   let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cost of equity, after-tax cost of debt and weighted average cost of capital as leverage rises">`;
   for(let g=5;g<=27;g+=5)s+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y(g)}" y2="${y(g)}"/><text class="ax" x="${pl-8}" y="${y(g)+4}" text-anchor="end">${g}%</text>`;
   [0,0.2,0.4,0.6].forEach(d=>s+=`<text class="ax" x="${x(d)}" y="${t+ch+18}" text-anchor="middle">${Math.round(d*100)}%</text>`);
   s+=`<text class="ax" x="${(pl+W-pr)/2}" y="${t+ch+38}" text-anchor="middle">Debt share of funding →</text>`;
   s+=`<path class="ln s2" d="${path(ke)}"/><path class="ln s3" d="${path(kd)}"/><path class="ln s1 thick" d="${path(w)}"/>`;
   const end=0.7;s+=`<text class="dl" x="${x(end)+8}" y="${y(ke(end))+4}">Cost of equity</text><text class="dl" x="${x(end)+8}" y="${y(kd(end))}">Cost of debt</text><text class="ax" x="${x(end)+8}" y="${y(kd(end))+14}">(after tax)</text><text class="dl b" x="${x(end)+8}" y="${y(w(end))+4}">WACC</text>`;
   s+=`<line class="thr" x1="${x(best)}" x2="${x(best)}" y1="${y(w(best))}" y2="${t+ch}"/><circle class="pt-key" cx="${x(best)}" cy="${y(w(best))}" r="6"><title>Lowest WACC ${w(best).toFixed(1)}% at ${Math.round(best*100)}% debt</title></circle><text class="note" x="${x(best)}" y="${y(w(best))-14}" text-anchor="middle">Lowest WACC ${w(best).toFixed(1)}%</text>`;
   return s+'</svg>'}};
const FIG_CAP={'ipo-advisory':'Indicative sequencing of an IPO programme, from mandate to listing day','fund-raising':'Ownership before and after a ₹25 Cr raise at ₹100 Cr pre-money valuation','debt-advisory':'Total interest on a ₹10 Cr, 5-year term loan at three interest rates','virtual-cfo-services':'13-week cash-flow forecast: a shortfall is flagged weeks before it happens','mergers-acquisitions':'Bridge from enterprise value to equity value','corporate-finance-advisory':'How leverage changes the cost of capital, and where WACC is lowest','rera-consulting':'A MahaRERA project\'s filing year: four quarterly progress reports and one annual Form 5'};

/* ---------- Practice relevance by company stage (Services page) ---------- */
const MATRIX=()=>`<div class="mx-wrap"><table class="mx" id="mx"><thead><tr><th>Practice</th>${STAGES.map((s,i)=>`<th data-c="${i}">${s}</th>`).join('')}</tr></thead><tbody>${SPANS.slice().sort((a,b)=>SERVICES.findIndex(s=>s.slug===a[0])-SERVICES.findIndex(s=>s.slug===b[0])).map(([slug,a,b])=>`<tr><th><a href="#${slug}">${SVC[slug].title}</a></th>${STAGES.map((st,i)=>`<td data-c="${i}">${i>=a&&i<=b?`<span class="dot" title="${SVC[slug].title}: relevant at ${st}"></span>`:'<span class="dash"></span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function bindMatrix(){const t=document.getElementById('mx');if(!t)return;t.querySelectorAll('td,th[data-c]').forEach(c=>{c.onmouseenter=()=>{const i=c.dataset.c;t.querySelectorAll('[data-c]').forEach(e=>e.classList.toggle('mxh',e.dataset.c===i));c.parentElement.classList.add('hr')};c.onmouseleave=()=>{t.querySelectorAll('.mxh').forEach(e=>e.classList.remove('mxh'));c.parentElement.classList.remove('hr')}})}
