/* =====================================================================
   pages/contact.js
   Contact page (#contact-us): "Get in touch" form card, info cards,
   office location, quick topics, practices and what happens next.
   ===================================================================== */
'use strict';

/* ---------- Get in touch: blue panel + inquiry form ---------- */
function gtCard(){
  let f=formHTML('contact',CONTACT_FIELDS,'Get in touch','We will get back to you within one business day.');
  f=f.replace('<div class="form-card">','<div class="gt-form">').replace('<div class="form-head">','<div class="gt-head">')
     .replace(/Submit inquiry /,'Send ').replace('class="btn btn-primary" type="submit"','class="btn gt-send" type="submit"');
  return `<section class="gt-sec" id="consult"><div class="wrap"><div class="gt">
  <div class="gt-side">
    <span class="gt-shape s1" aria-hidden="true"></span><span class="gt-shape s2" aria-hidden="true"></span><span class="gt-shape s3" aria-hidden="true"></span>
    <div class="gt-side-in">
      <span class="kicker inv">Beyond Matrix Capital</span>
      <h2>One partner for capital, listing and growth.</h2>
      <p>Raise capital, borrow better, list with confidence and run finance with discipline, with one senior team from first call to closing.</p>
      <div class="gt-list"><span class="gt-lh">Our practices</span><ul>${SERVICES.map(s=>`<li>${ic('check')}<a href="#${s.slug}">${s.title}</a></li>`).join('')}</ul></div>
      <div class="gt-meta"><div><small>Email</small><b class="mono">${SITE.email}</b></div><div><small>Response</small><b>Within one business day</b></div></div>
    </div>
  </div>
  ${f}
</div></div></section>`;
}

/* ---------- Office location card and info cards ---------- */
const locCard=()=>{let g='';for(let i=1;i<10;i++)g+=`<line x1="${i*48}" y1="0" x2="${i*48}" y2="300"/>`;for(let i=1;i<7;i++)g+=`<line x1="0" y1="${i*48}" x2="480" y2="${i*48}"/>`;
  return `<div class="loc">
  <svg class="loc-map" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="lm-grid">${g}</g>
    <path class="lm-road" d="M-10 210 C 90 190, 150 120, 250 128 S 420 70, 490 52"/><path class="lm-road thin" d="M120 -10 C 140 80, 170 160, 160 310"/><path class="lm-road thin" d="M300 310 C 290 230, 330 170, 360 -10"/>
    <circle class="lm-ring r2" cx="252" cy="128" r="46"/><circle class="lm-ring" cx="252" cy="128" r="24"/><circle class="lm-dot" cx="252" cy="128" r="7"/></svg>
  <div class="loc-in"><span class="kicker inv">Head office</span><h3>Raylon Arcade, Andheri East</h3><p>${SITE.address}</p>
    <div class="loc-meta"><span class="mono">19.11° N · 72.87° E</span><span>J.B. Nagar business corridor</span></div>
    <div class="loc-act"><a class="btn btn-white btn-sm" href="${MAP_Q}" target="_blank" rel="noopener">Get directions</a><button class="btn btn-line-inv btn-sm" data-copy="${SITE.address}">Copy address</button></div></div>
</div>`};
const infoCards=()=>`<div class="ci4">${[
  ['mail','Write to us',`<span class="mono">${SITE.email}</span>`,`<button class="ci-act" data-copy="${SITE.email}">Copy email</button>`],
  ['clock','Office hours',SITE.hours,'<span class="ci-note">Closed on Sundays and public holidays</span>'],
  ['users','Connect','Beyondmatrix Capital on LinkedIn',`<a class="ci-act" href="${LINKEDIN}" target="_blank" rel="noopener">Open LinkedIn</a>`],
  ['shield','Response','Within one business day','<span class="ci-note">Every inquiry is read by a senior adviser</span>']
 ].map(([i,t,v,a])=>`<div class="ci spot"><span class="ci-ico">${ic(i)}</span><span class="kicker">${t}</span><b>${v}</b>${a}</div>`).join('')}</div>`;

/* ---------- Page ---------- */
P['contact-us']=()=>{FIGN=0;return `${pageHead('<span>Contact</span>','Contact','Strategic advisory hub in Mumbai.','Headquartered at Raylon Arcade in the J.B. Nagar business corridor, Andheri East. Write to us, visit, or send an inquiry below.')}
${gtCard()}
<section class="ct3-sec"><div class="wrap">
  ${infoCards()}
  <div class="ct3">
    ${locCard()}
    <div class="ct3-r">
      ${secHead('','Quick topics','What would you like to discuss?','Pick a topic and we will prefill the form above for you.')}
      <div class="topics pills">${TOPICS.map(t=>`<button class="topic" data-topic="${t}">${t}</button>`).join('')}</div>
      <div class="help2"><span class="kicker">Prefer email?</span><p>Questions about raising capital, IPOs or loans? Write to <b class="mono">${SITE.email}</b> and a senior adviser will reply within one business day.</p></div>
    </div>
  </div>
</div></section>
<section class="band band-blue"><div class="wrap">${secHead('','How we can help','Seven practices, one senior team.','Not sure which to choose? Pick the closest match, or simply describe your situation in the form above.')}<div class="aud4 g3">${SERVICES.map(x=>`<a class="aud-c spot" href="#${x.slug}"><span class="aud-n">${pad2(SERVICES.indexOf(x)+1)}</span><h3>${x.title}</h3><p>${x.short}</p><span class="lnk">View practice ${ic('arrow')}</span></a>`).join('')}</div></div></section>
<section class="tl-sec"><div class="wrap">${secHead('','What happens next','From inquiry to proposal in three steps.','')}
  <ol class="tl3">${[['Inquiry received','You get a reference number on screen straight away.','Day 0'],['Adviser call','A senior adviser calls to understand your goals, in confidence.','Within 1 business day'],['Scoped proposal','If there is a fit, you receive scope, timeline and fees in writing.','Within a week']].map(([t,d,w],i)=>`<li><span class="tl-n">${pad2(i+1)}</span><span class="tl-w mono">${w}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
</div></section>`};

function bindContact(){
  // Quick topics: pick a topic, prefill the form's subject, scroll to the form and focus the first field
  document.querySelectorAll('.topic').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('.topic').forEach(x=>x.classList.toggle('on',x===b));
    const sel=document.getElementById('f-contact-subject');
    if(sel){sel.value=b.dataset.topic;sel.dispatchEvent(new Event('input',{bubbles:true}))}
    document.getElementById('consult').scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(()=>document.getElementById('f-contact-firstName')?.focus({preventScroll:true}),460);
  });
}
