/* =====================================================================
   pages/admin.js
   Staff console (#admin): sign-in, dashboard, leads table with
   filters and CSV copy, lead drawer and site-content editor.
   Prototype only: data stays in this browser.
   ===================================================================== */
'use strict';

const STATUSES=['NEW','CONTACTED','QUALIFIED','IN_PROGRESS','CONVERTED','CLOSED','ON_HOLD'];
const TRANSITIONS={NEW:['CONTACTED','ON_HOLD','CLOSED'],CONTACTED:['QUALIFIED','ON_HOLD','CLOSED'],QUALIFIED:['IN_PROGRESS','ON_HOLD','CLOSED'],IN_PROGRESS:['CONVERTED','ON_HOLD','CLOSED'],ON_HOLD:['CONTACTED','QUALIFIED','IN_PROGRESS','CLOSED'],CONVERTED:['CLOSED'],CLOSED:['NEW']};
const slabel=s=>s.replace('_',' ').toLowerCase().replace(/^\w/,c=>c.toUpperCase());
const ADMIN={user:'admin@beyondmatrix.in',pass:'Matrix@2026'};
let adm={view:'dashboard',q:'',svc:'',st:'',range:'30',page:1,open:null};
function authed(){try{return sessionStorage.getItem('bm_admin')==='1'}catch(e){return window._bmAuth===true}}
function setAuth(v){try{v?sessionStorage.setItem('bm_admin','1'):sessionStorage.removeItem('bm_admin')}catch(e){}window._bmAuth=v}
P.admin=()=>authed()?adminShell():`<div class="login"><div class="form-card"><div class="form-head"><h3>Staff sign in</h3><p>Beyondmatrix lead console</p></div>
<form class="bm" id="loginForm" novalidate><div class="alert e" role="alert" hidden></div>
<div class="field"><label for="lu">Email</label><input id="lu" type="email" autocomplete="username" value="${ADMIN.user}"></div>
<div class="field"><label for="lp">Password</label><input id="lp" type="password" autocomplete="current-password"></div>
<button class="btn btn-primary" style="justify-content:center">Sign in</button>
<p class="form-note">${ic('alert')} Prototype credentials: ${ADMIN.user} / ${ADMIN.pass}. Production uses hashed passwords and server sessions.</p></form></div></div>`;
const svcName=s=>s==='contact'?'General contact':SVC[s]?.title||s;
function filtered(){
  const L=leads();const q=adm.q.toLowerCase();const cut=adm.range==='all'?0:Date.now()-(+adm.range)*864e5;
  return L.filter(l=>(!adm.svc||l.service===adm.svc)&&(!adm.st||l.status===adm.st)&&new Date(l.createdAt)>=cut&&(!q||`${l.firstName} ${l.lastName} ${l.email} ${l.ref} ${l.company}`.toLowerCase().includes(q)));
}
function adminShell(){
  const L=leads();const hasDemo=L.some(l=>l.demo);
  return `<div class="adm"><aside class="adm-side"><span class="logo adm-logo"><img class="logo-img" src="${LOGO_SRC.white}" alt="Beyond Matrix Capital" width="886" height="332"><small>Staff console</small></span>
  <button data-av="dashboard" class="${adm.view==='dashboard'?'on':''}">${ic('grid')} Dashboard</button>
  <button data-av="leads" class="${adm.view==='leads'?'on':''}">${ic('inbox')} Leads <span style="margin-left:auto;font-size:.75rem;background:rgba(255,255,255,.12);padding:1px 8px;border-radius:999px">${L.filter(l=>l.status==='NEW').length}</span></button>
  <button data-av="content" class="${adm.view==='content'?'on':''}">${ic('edit')} Site content</button>
  <button id="logout">${ic('logout')} Sign out</button></aside>
  <div class="adm-main">${hasDemo?`<div class="alert" style="background:var(--warn-bg);color:var(--warn)">${ic('alert')}<span>The console is pre-loaded with <b>demo inquiries</b> (marked DEMO) so you can see the analytics working. Real submissions from this browser appear alongside them. <button class="copy" id="clearDemo" style="color:inherit;border-color:currentColor">Remove demo data</button></span></div>`:''}
  ${adm.view==='dashboard'?dashView():adm.view==='leads'?leadsView():contentView()}</div></div>
  ${adm.open?drawer(L.find(l=>l.id===adm.open)):''}`;
}
function dashView(){
  const L=leads();const now=Date.now();
  const in30=L.filter(l=>now-new Date(l.createdAt)<30*864e5);const prev=L.filter(l=>{const a=now-new Date(l.createdAt);return a>=30*864e5&&a<60*864e5});
  const cnt=s=>L.filter(l=>l.status===s).length;
  const conv=L.length?Math.round(cnt('CONVERTED')/L.length*100):0;
  const contacted=L.filter(l=>l.status!=='NEW').length;
  // daily series 14d
  const days=[...Array(14)].map((_,i)=>{const d=new Date(now-(13-i)*864e5);const k=d.toISOString().slice(0,10);return{k,lab:d.toLocaleDateString('en-IN',{day:'numeric',month:'short'}),v:L.filter(l=>l.createdAt.slice(0,10)===k).length}});
  const max=Math.max(4,...days.map(d=>d.v));const W=600,H=220,pl=28,pb=26,pt=10,bw=(W-pl)/14;
  const ticks=[0,Math.ceil(max/2),max];
  const y=v=>pt+(H-pt-pb)*(1-v/max);
  const svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily inquiries, last 14 days">${ticks.map(t=>`<line class="gl" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text x="${pl-8}" y="${y(t)+4}" text-anchor="end">${t}</text>`).join('')}${days.map((d,i)=>{const x=pl+i*bw+bw*.2,w=bw*.6,h=H-pb-y(d.v);return `<rect class="hit" x="${pl+i*bw}" y="${pt}" width="${bw}" height="${H-pt-pb}" fill="transparent" data-tip="${d.lab}: ${d.v} inquir${d.v===1?'y':'ies'}"/>${d.v?`<path class="bar" d="M${x} ${H-pb}V${y(d.v)+4}q0-4 4-4h${w-8}q4 0 4 4V${H-pb}z" pointer-events="none"/>`:''}${i%2===0||i===13?`<text x="${pl+i*bw+bw/2}" y="${H-8}" text-anchor="middle">${d.lab}</text>`:''}`}).join('')}<line x1="${pl}" x2="${W}" y1="${H-pb}" y2="${H-pb}" stroke="var(--line-strong)"/></svg>`;
  const bySvc=[...SERVICES.map(s=>s.slug),'contact'].map(s=>({s,v:L.filter(l=>l.service===s).length})).sort((a,b)=>b.v-a.v);const mx=Math.max(1,...bySvc.map(b=>b.v));
  const funnel=[['Received',L.length],['Contacted',L.filter(l=>['CONTACTED','QUALIFIED','IN_PROGRESS','CONVERTED'].includes(l.status)).length],['Qualified',L.filter(l=>['QUALIFIED','IN_PROGRESS','CONVERTED'].includes(l.status)).length],['In progress',L.filter(l=>['IN_PROGRESS','CONVERTED'].includes(l.status)).length],['Converted',cnt('CONVERTED')]];
  const delta=prev.length?Math.round((in30.length-prev.length)/prev.length*100):null;
  return `<div class="adm-top"><div><h2>Dashboard</h2><span class="muted" style="font-size:.88rem">Computed live from ${L.length} stored inquiries</span></div><button class="btn btn-primary btn-sm" data-av="leads">View all leads ${ic('arrow')}</button></div>
  <div class="kpis">
    <div class="kpi"><span>Total inquiries</span><b>${L.length}</b><small>${in30.length} in last 30 days${delta!==null?` · ${delta>=0?'+':''}${delta}% vs prior`:''}</small></div>
    <div class="kpi"><span>New, awaiting contact</span><b style="color:var(--cobalt)">${cnt('NEW')}</b><small>Target: first reply within 1 business day</small></div>
    <div class="kpi"><span>Contacted or beyond</span><b>${contacted}</b><small>${L.length?Math.round(contacted/L.length*100):0}% of all inquiries</small></div>
    <div class="kpi"><span>Qualified pipeline</span><b>${cnt('QUALIFIED')+cnt('IN_PROGRESS')}</b><small>${cnt('IN_PROGRESS')} in progress</small></div>
    <div class="kpi"><span>Converted</span><b style="color:var(--good)">${cnt('CONVERTED')}</b><small>${conv}% conversion rate</small></div>
  </div>
  <div class="chart-grid">
    <div class="panel-c"><div><h3>Inquiries per day</h3><span class="sub">Last 14 days · hover a bar for the count</span></div><div class="chart" id="dayChart">${svg}<div class="tip" hidden></div></div></div>
    <div class="panel-c"><div><h3>Pipeline funnel</h3><span class="sub">All inquiries by furthest stage reached</span></div><div class="funnel">${funnel.map(([l,v],i)=>`<div class="f"><span>${l}</span><div class="t"><i style="width:${L.length?v/L.length*100:0}%;--o:${100-i*14}%"></i></div><b>${v} <span class="muted" style="font-weight:400">${L.length?Math.round(v/L.length*100):0}%</span></b></div>`).join('')}</div></div>
  </div>
  <div class="chart-grid" style="grid-template-columns:1fr 1.2fr">
    <div class="panel-c"><div><h3>Inquiries by service</h3><span class="sub">All time</span></div><div class="hbars">${bySvc.map(b=>`<div class="hbar"><span>${svcName(b.s)}</span><div class="t"><i style="width:${b.v/mx*100}%"></i></div><b>${b.v}</b></div>`).join('')}</div></div>
    <div class="panel-c"><div><h3>Recent submissions</h3><span class="sub">Latest 6</span></div><div class="tbl-wrap" style="border:0"><table class="leads" style="min-width:480px"><tbody>${L.slice(0,6).map(l=>`<tr data-open="${l.id}"><td><b>${esc(l.firstName)} ${esc(l.lastName)}</b>${l.demo?'<span class="demo-tag">DEMO</span>':''}<br><span class="muted" style="font-size:.8rem">${svcName(l.service)}</span></td><td><span class="st st-${l.status}">${slabel(l.status)}</span></td><td class="muted" style="font-size:.8rem">${ago(l.createdAt)}</td></tr>`).join('')}</tbody></table></div></div>
  </div>`;
}
function ago(iso){const m=Math.round((Date.now()-new Date(iso))/6e4);if(m<60)return m<=1?'just now':m+' min ago';const h=Math.round(m/60);if(h<24)return h+' h ago';return Math.round(h/24)+' d ago'}
function leadsView(){
  const F=filtered();const per=10;const pages=Math.max(1,Math.ceil(F.length/per));adm.page=Math.min(adm.page,pages);const rows=F.slice((adm.page-1)*per,adm.page*per);
  return `<div class="adm-top"><div><h2>Leads</h2><span class="muted" style="font-size:.88rem">${F.length} matching inquiries</span></div><button class="btn btn-ghost btn-sm" id="copyCsv">${ic('doc')} Copy as CSV</button></div>
  <div class="filters"><label class="hp" for="aq">Search</label><input type="search" id="aq" placeholder="Search name, email, company or reference" value="${esc(adm.q)}">
  <label class="hp" for="asvc">Service</label><select id="asvc"><option value="">All services</option>${[...SERVICES.map(s=>s.slug),'contact'].map(s=>`<option value="${s}" ${adm.svc===s?'selected':''}>${svcName(s)}</option>`).join('')}</select>
  <label class="hp" for="ast">Status</label><select id="ast"><option value="">All statuses</option>${STATUSES.map(s=>`<option value="${s}" ${adm.st===s?'selected':''}>${slabel(s)}</option>`).join('')}</select>
  <label class="hp" for="arange">Date range</label><select id="arange">${[['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days'],['all','All time']].map(([v,l])=>`<option value="${v}" ${adm.range===v?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="tbl-wrap"><table class="leads"><thead><tr><th>Reference</th><th>Contact</th><th>Service</th><th>Status</th><th>Assigned</th><th>Received</th></tr></thead><tbody>
  ${rows.length?rows.map(l=>`<tr data-open="${l.id}" tabindex="0"><td class="mono">${l.ref}${l.demo?'<span class="demo-tag">DEMO</span>':''}</td><td><b>${esc(l.firstName)} ${esc(l.lastName)}</b><br><span class="muted" style="font-size:.8rem">${esc(l.email)}</span></td><td>${svcName(l.service)}</td><td><span class="st st-${l.status}">${slabel(l.status)}</span></td><td>${esc(l.assignedTo)||'<span class="muted">Unassigned</span>'}</td><td class="num">${new Date(l.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td></tr>`).join(''):`<tr><td colspan="6"><div class="empty">No inquiries match these filters. Clear the search or widen the date range.</div></td></tr>`}
  </tbody></table></div>
  <div class="pager"><span>Page ${adm.page} of ${pages}</span><span style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" id="pPrev" ${adm.page<=1?'disabled':''}>Previous</button><button class="btn btn-ghost btn-sm" id="pNext" ${adm.page>=pages?'disabled':''}>Next</button></span></div>`;
}
function drawer(l){
  if(!l)return'';
  const fd=Object.entries(l.formData||{});
  return `<div class="drawer-bg" id="dbg"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Lead details">
  <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><span class="mono muted">${l.ref}</span><h2 style="font-size:1.4rem;margin-top:4px">${esc(l.firstName)} ${esc(l.lastName)}</h2><span class="muted">${svcName(l.service)}</span></div><button class="icon-btn" id="dclose" aria-label="Close">${ic('x')}</button></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="st st-${l.status}">${slabel(l.status)}</span>${l.demo?'<span class="demo-tag">DEMO RECORD</span>':''}</div>
  <dl class="kv"><dt>Email</dt><dd>${esc(l.email)}</dd><dt>Phone</dt><dd>${esc(l.phone)||'—'}</dd><dt>Company</dt><dd>${esc(l.company)||'—'}</dd>${fd.map(([k,v])=>`<dt>${esc(k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()))}</dt><dd>${esc(v)}</dd>`).join('')}<dt>Message</dt><dd>${esc(l.message)||'—'}</dd><dt>Source page</dt><dd class="mono">${esc(l.source)}</dd><dt>Received</dt><dd>${new Date(l.createdAt).toLocaleString('en-IN')}</dd><dt>Consent</dt><dd>${l.consent?'Acknowledged '+new Date(l.consent.at).toLocaleString('en-IN'):(l.demo?'Demo':'—')}</dd></dl>
  <div class="panel-c"><h3>Update</h3>
    <div class="field"><label for="dst">Move to status</label><select id="dst"><option value="">Choose next stage…</option>${(TRANSITIONS[l.status]||[]).map(s=>`<option value="${s}">${slabel(s)}</option>`).join('')}</select><span class="sub">Only valid next stages from ${slabel(l.status)} are listed.</span></div>
    <div class="field"><label for="das">Assigned to</label><select id="das">${['','R. Jaju','V. Dixit','Advisory desk','Debt team','IPO team','RERA team'].map(a=>`<option value="${a}" ${l.assignedTo===a?'selected':''}>${a||'Unassigned'}</option>`).join('')}</select></div>
    <div class="field"><label for="dnote">Internal note</label><textarea id="dnote" maxlength="600" placeholder="Visible to staff only"></textarea></div>
    <button class="btn btn-primary btn-sm" id="dsave" style="justify-self:start">Save changes</button></div>
  ${l.notes?.length?`<div><h3 style="font-size:1rem;margin-bottom:8px">Internal notes</h3><ul class="timeline">${l.notes.map(n=>`<li><time>${new Date(n.at).toLocaleString('en-IN')} · ${esc(n.by)}</time>${esc(n.t)}</li>`).join('')}</ul></div>`:''}
  <div><h3 style="font-size:1rem;margin-bottom:8px">Activity</h3><ul class="timeline">${[...l.activity].reverse().map(a=>`<li><time>${new Date(a.at).toLocaleString('en-IN')} · ${esc(a.by)}</time>${esc(a.a)}</li>`).join('')}</ul></div></aside>`;
}
function contentView(){
  return `<div class="adm-top"><div><h2>Site content</h2><span class="muted" style="font-size:.88rem">Edit the approved figures and contact details shown across the site</span></div></div>
  <div class="panel-c"><h3>Headline statistics</h3><span class="sub">Shown on Home, About and Services. Publish only figures the business has approved and documented.</span>
  <div class="grid g2" style="gap:12px">${SITE.stats.map((s,i)=>`<div class="frow" style="grid-template-columns:110px 1fr"><div class="field"><label for="sv${i}">Value</label><input id="sv${i}" value="${esc(s.v+s.s)}"></div><div class="field"><label for="sl${i}">Label</label><input id="sl${i}" value="${esc(s.l)}"></div></div>`).join('')}</div></div>
  <div class="panel-c"><h3>Contact details</h3><div class="field"><label for="ce">Email</label><input id="ce" value="${esc(SITE.email)}"></div><div class="field"><label for="ca">Office address</label><textarea id="ca">${esc(SITE.address)}</textarea></div><div class="field"><label for="ch">Business hours</label><input id="ch" value="${esc(SITE.hours)}"></div>
  <button class="btn btn-primary btn-sm" id="saveContent" style="justify-self:start">Publish changes</button></div>`;
}

function bindAdmin(){
  const lf=document.getElementById('loginForm');
  if(lf){let tries=store.get('bm_login_tries',[]).filter(t=>Date.now()-t<5*60e3);lf.onsubmit=e=>{e.preventDefault();const a=lf.querySelector('.alert');if(tries.length>=5){a.innerHTML=`${ic('alert')}<span>Too many attempts. Wait 5 minutes and try again.</span>`;a.hidden=false;return}
    if(lu.value.trim().toLowerCase()===ADMIN.user&&lp.value===ADMIN.pass){setAuth(true);store.set('bm_login_tries',[]);render()}else{tries.push(Date.now());store.set('bm_login_tries',tries);a.innerHTML=`${ic('alert')}<span>Email or password is incorrect.</span>`;a.hidden=false}};return}
  const rr=()=>render(true);
  document.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{adm.view=b.dataset.av;adm.open=null;rr()});
  document.getElementById('logout').onclick=()=>{setAuth(false);adm.open=null;render()};
  const cd=document.getElementById('clearDemo');if(cd)cd.onclick=()=>{memLeads=leads().filter(l=>!l.demo);saveLeads();adm.open=null;toast('Demo data removed');rr()};
  document.querySelectorAll('[data-open]').forEach(t=>{t.onclick=()=>{adm.open=t.dataset.open;rr()};t.onkeydown=e=>{if(e.key==='Enter'){adm.open=t.dataset.open;rr()}}});
  // chart tooltip
  const ch=document.getElementById('dayChart');if(ch){const tip=ch.querySelector('.tip');ch.querySelectorAll('[data-tip]').forEach(h=>{h.onmouseenter=()=>{const r=h.getBoundingClientRect(),c=ch.getBoundingClientRect();tip.textContent=h.dataset.tip;tip.style.left=(r.left-c.left+r.width/2)+'px';tip.style.top=(r.top-c.top+r.height*0.35)+'px';tip.hidden=false};h.onmouseleave=()=>tip.hidden=true})}
  // filters
  const aq=document.getElementById('aq');
  if(aq){let t;aq.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{adm.q=aq.value;adm.page=1;rr();const n=document.getElementById('aq');n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)};
    asvc.onchange=()=>{adm.svc=asvc.value;adm.page=1;rr()};ast.onchange=()=>{adm.st=ast.value;adm.page=1;rr()};arange.onchange=()=>{adm.range=arange.value;adm.page=1;rr()};
    pPrev.onclick=()=>{adm.page--;rr()};pNext.onclick=()=>{adm.page++;rr()};
    copyCsv.onclick=()=>{const F=filtered();const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;const csv=['Reference,First name,Last name,Email,Phone,Company,Service,Status,Assigned,Received',...F.map(l=>[l.ref,l.firstName,l.lastName,l.email,l.phone,l.company,svcName(l.service),l.status,l.assignedTo,l.createdAt].map(q).join(','))].join('\n');copyText(csv)}}
  // drawer
  if(adm.open){const close=()=>{adm.open=null;rr()};dclose.onclick=close;dbg.onclick=close;document.onkeydown=e=>{if(e.key==='Escape'&&adm.open)close()};dclose.focus();
    dsave.onclick=()=>{const l=leads().find(x=>x.id===adm.open);const now=new Date().toISOString();let changed=false;
      if(dst.value&&TRANSITIONS[l.status].includes(dst.value)){l.activity.push({at:now,by:ADMIN.user,a:`Status ${slabel(l.status)} → ${slabel(dst.value)}`});l.status=dst.value;changed=true}
      if(das.value!==l.assignedTo){l.activity.push({at:now,by:ADMIN.user,a:`Assigned to ${das.value||'nobody'}`});l.assignedTo=das.value;changed=true}
      const n=dnote.value.trim();if(n){l.notes=l.notes||[];l.notes.push({at:now,by:ADMIN.user,t:n});l.activity.push({at:now,by:ADMIN.user,a:'Internal note added'});changed=true}
      if(!changed){toast('Nothing to save');return}l.updatedAt=now;saveLeads();toast('Lead updated');rr()}}
  // content
  const sc=document.getElementById('saveContent');if(sc)sc.onclick=()=>{SITE.stats.forEach((s,i)=>{const raw=document.getElementById('sv'+i).value.trim();const m=raw.match(/^(₹?\s?\d+)(.*)$/);if(m){s.v=m[1];s.s=m[2]}s.l=document.getElementById('sl'+i).value.trim()||s.l});SITE.email=ce.value.trim()||SITE.email;SITE.address=ca.value.trim()||SITE.address;SITE.hours=ch.value.trim()||SITE.hours;store.set('bm_site',{stats:SITE.stats,email:SITE.email,address:SITE.address,hours:SITE.hours});toast('Published. Changes now show across the site.');rr()};
}
