/* =====================================================================
   components/forms.js
   Inquiry form builder and behaviour: renders fields, saves drafts,
   validates on blur and submit, and shows the reference number.
   ===================================================================== */
'use strict';

function fieldHTML(f,fid){
  const id=`${fid}-${f.n}`;const r=f.req?' <span class="req" aria-hidden="true">*</span>':'';
  const common=`id="${id}" name="${f.n}" ${f.req?'aria-required="true"':''} aria-describedby="${id}-e"`;
  let ctl;
  if(f.t==='select')ctl=`<select ${common}><option value="">Select…</option>${f.o.map(o=>`<option>${o}</option>`).join('')}</select>`;
  else if(f.t==='textarea')ctl=`<textarea ${common} maxlength="${f.max||1000}" placeholder="${f.ph||''}"></textarea>`;
  else if(f.t==='radio')return `<div class="field" role="radiogroup" aria-labelledby="${id}-l"><span class="lbl" id="${id}-l">${f.l}${r}</span><div class="seg">${f.o.map((o,i)=>`<label><input type="radio" name="${f.n}" id="${id}-${i}" value="${o}"> ${o}</label>`).join('')}</div><span class="ferr" id="${id}-e" aria-live="polite"></span></div>`;
  else ctl=`<input ${common} type="${f.t}" autocomplete="${f.ac||'off'}" placeholder="${f.ph||''}" maxlength="${f.max||120}" ${f.t==='tel'?'inputmode="tel"':''}>`;
  return `<div class="field"><label for="${id}">${f.l}${r}</label>${ctl}<span class="ferr" id="${id}-e" aria-live="polite"></span></div>`;
}
function formHTML(slug,fields,title,sub,note){
  const fid='f-'+slug;let html='',buf=[];
  fields.forEach(f=>{if(f.half){buf.push(fieldHTML(f,fid));if(buf.length===2){html+=`<div class="frow">${buf.join('')}</div>`;buf=[]}}else{if(buf.length){html+=buf.join('');buf=[]}html+=fieldHTML(f,fid)}});
  html+=buf.join('');
  return `<div class="form-card"><div class="form-head"><h3>${title}</h3><p>${sub}</p></div>
  <div data-form-wrap="${slug}"><form class="bm" data-slug="${slug}" novalidate>
    <div class="alert e" role="alert" hidden></div>
    ${html}
    <div class="hp" aria-hidden="true"><label for="${fid}-hp">Leave blank</label><input id="${fid}-hp" name="_hp" tabindex="-1" autocomplete="off"></div>
    <label class="consent"><input type="checkbox" name="consent" id="${fid}-consent"><span>I have read the <a href="#privacy-policy">Privacy Policy</a> and agree to be contacted about this inquiry. <span class="req">*</span></span></label>
    <span class="ferr" id="${fid}-consent-e" aria-live="polite"></span>
    ${note?`<p class="form-note" style="align-items:flex-start">${ic('lock')}<span>${note}</span></p>`:''}
    <button class="btn btn-primary" type="submit" style="justify-content:center">Submit inquiry ${ic('arrow')}</button>
    <p class="form-note">${ic('lock')} Shared only with our advisory team. No engagement is created until agreed in writing.</p>
  </form></div></div>`;
}

function bindForm(form){
  const slug=form.dataset.slug;const fields=slug==='contact'?CONTACT_FIELDS:SVC[slug].fields;
  let key=slug+'-'+Date.now()+'-'+Math.random().toString(36).slice(2);
  const fid='f-'+slug;const alertBox=form.querySelector('.alert');
  const draftKey='bm_draft_'+slug;const draft=store.get(draftKey,null);
  if(draft)for(const[k,v]of Object.entries(draft)){const els=form.querySelectorAll(`[name="${k}"]`);els.forEach(el=>{if(el.type==='radio')el.checked=el.value===v;else if(el.type!=='checkbox')el.value=v})}
  form.addEventListener('input',()=>{const d={};new FormData(form).forEach((v,k)=>{if(k!=='_hp'&&k!=='consent')d[k]=v});store.set(draftKey,d)});
  const showErr=(errs)=>{
    form.querySelectorAll('.field').forEach(f=>f.classList.remove('err'));form.querySelectorAll('.ferr').forEach(e=>e.textContent='');
    for(const[k,m]of Object.entries(errs)){const e=document.getElementById(`${fid}-${k}-e`);if(e){e.textContent=m;e.closest('.field')?.classList.add('err')}}
    const first=Object.keys(errs)[0];if(first){const el=form.querySelector(`[name="${first}"]`);el?.focus()}
  };
  form.querySelectorAll('input,select,textarea').forEach(el=>el.addEventListener('blur',()=>{const f=fields.find(x=>x.n===el.name);if(!f)return;const v=f.t==='radio'?(form.querySelector(`[name="${f.n}"]:checked`)?.value||''):el.value;const e=validate([f],{[f.n]:v});const box=document.getElementById(`${fid}-${f.n}-e`);if(!box)return;if(v||e[f.n]===undefined){box.textContent=e[f.n]||'';box.closest('.field')?.classList.toggle('err',!!e[f.n])}}));
  form.onsubmit=async ev=>{
    ev.preventDefault();alertBox.hidden=true;
    const data={};new FormData(form).forEach((v,k)=>data[k]=v);
    const errs=validate(fields,data);
    if(!form.querySelector('[name="consent"]').checked)errs.consent='Please confirm you have read the Privacy Policy.';
    showErr(errs);if(Object.keys(errs).length)return;
    const btn=form.querySelector('button[type=submit]');btn.disabled=true;const orig=btn.innerHTML;btn.innerHTML='<span class="spinner"></span> Submitting…';
    try{
      const res=await apiSubmit(slug,fields,data,key);
      try{localStorage.removeItem(draftKey)}catch(e){}
      const wrap=form.parentElement;const name=(data.firstName||data.fullName||'').split(' ')[0];
      wrap.innerHTML=`<div class="success" role="status"><span class="tick">${ic('check')}</span><h3>Thank you${name?', '+esc(name):''}. Your inquiry is in.</h3><p class="muted">Keep this reference for any follow-up. A senior adviser will reply to <b>${esc(data.email)}</b> within one business day.</p><span class="refbox">${res.ref}</span><p class="form-note">${ic('lock')} Receiving your inquiry does not mean any loan, investment or transaction is approved.</p><button class="btn btn-ghost btn-sm" id="again-${slug}">Send another inquiry</button></div>`;
      document.getElementById('again-'+slug).onclick=()=>render(true);
    }catch(err){
      btn.disabled=false;btn.innerHTML=orig;
      if(err.status===422){showErr(err.errors);alertBox.innerHTML=`${ic('alert')}<span>Please correct the highlighted fields.</span>`}
      else alertBox.innerHTML=`${ic('alert')}<span>${esc(err.message||'We couldn\'t submit your inquiry. Your details are still here; try again in a moment.')}</span>`;
      alertBox.hidden=false;
    }
  };
}
