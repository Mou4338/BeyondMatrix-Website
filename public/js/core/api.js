/* =====================================================================
   core/api.js
   Inquiry handling. Validates form data, sends it to /api/inquiry on
   the live site, and falls back to browser-only demo storage when no
   server is configured (or when the page is opened from a file).
   ===================================================================== */
'use strict';

/* ---------- Lead storage (browser demo "backend") ---------- */
let memLeads=null;
function leads(){if(memLeads)return memLeads;memLeads=store.get('bm_leads',null);if(!memLeads){memLeads=seedDemo();store.set('bm_leads',memLeads)}return memLeads}
function saveLeads(){store.set('bm_leads',memLeads)}
function refCode(d=new Date()){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let r='';for(let i=0;i<6;i++)r+=a[Math.floor(Math.random()*a.length)];return `BM-${d.toISOString().slice(0,10).replace(/-/g,'')}-${r}`}
function seedDemo(){
  const fn=['Aarav','Priya','Rohan','Neha','Vikram','Ananya','Karan','Isha','Arjun','Meera','Siddharth','Kavya','Rahul','Pooja','Aditya','Sneha','Nikhil','Riya','Manish','Tanvi','Deepak','Shreya','Varun','Nisha','Harsh','Divya'];
  const ln=['Mehta','Shah','Iyer','Kapoor','Reddy','Agarwal','Nair','Joshi','Desai','Bansal','Gupta','Pillai','Malhotra','Rao','Kulkarni'];
  const co=['Sahyadri Agro','Konkan Polymers','Indus Logistics','Vasant Pharma','Northwind Textiles','Aravali Foods','Bluepeak Tech','Trident Auto Parts','Ganga Ceramics','Meridian Solar'];
  const weights=['ipo-advisory','ipo-advisory','fund-raising','fund-raising','fund-raising','debt-advisory','debt-advisory','debt-advisory','debt-advisory','virtual-cfo-services','virtual-cfo-services','mergers-acquisitions','corporate-finance-advisory','contact'];
  const stw=['NEW','NEW','NEW','CONTACTED','CONTACTED','CONTACTED','QUALIFIED','QUALIFIED','IN_PROGRESS','IN_PROGRESS','CONVERTED','CONVERTED','CLOSED','ON_HOLD'];
  let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const pick=a=>a[Math.floor(rnd()*a.length)];
  const out=[];const now=Date.now();
  for(let i=0;i<38;i++){
    const d=new Date(now-Math.floor(rnd()*29*864e5)-Math.floor(rnd()*864e5));
    const f=pick(fn),l=pick(ln),s=pick(weights);
    const st=(now-d)<2*864e5?'NEW':pick(stw);
    const fd={};
    if(s==='ipo-advisory')fd.turnover=pick(SVC[s].fields[4].o);
    if(s==='debt-advisory'){fd.applicant=pick(['Business','Business','Salaried / Job']);fd.loanType=pick(['Secured','Unsecured']);fd.cibil=pick(['750 – 799','800 and above','700 – 749'])}
    if(s==='fund-raising'){fd.amount=pick(['Up to ₹5 Cr','₹5 – 25 Cr','₹25 – 100 Cr']);fd.stage=pick(['Early revenue','Growth'])}
    out.push({id:'d'+i,ref:refCode(d),service:s,firstName:f,lastName:l,email:`${f}.${l}@example.com`.toLowerCase(),phone:'+91 98'+String(Math.floor(rnd()*1e8)).padStart(8,'0'),company:pick(co),formData:fd,message:s==='contact'?'Would like to discuss options for our expansion plans.':'',status:st,assignedTo:st==='NEW'?'':pick(['R. Jaju','Advisory desk']),notes:[],activity:[{at:d.toISOString(),by:'system',a:'Inquiry received'}],source:s==='contact'?'#contact-us':'#'+s,createdAt:d.toISOString(),updatedAt:d.toISOString(),demo:true});
  }
  return out.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}

/* ---------- Validation (same rules as the server) ---------- */
const RX={email:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,phone:/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/,name:/^[A-Za-zÀ-ÿ.'\s-]{1,60}$/};
function validate(fields,data){
  const e={};
  for(const f of fields){
    const v=(data[f.n]??'').toString().trim();
    if(f.req&&!v){e[f.n]=f.t==='radio'||f.t==='select'?`Choose ${f.l.toLowerCase()}.`:`Enter your ${f.l.toLowerCase()}.`;continue}
    if(!v)continue;
    if(f.t==='email'&&!RX.email.test(v))e[f.n]='Enter a valid email address, like name@company.com.';
    if(f.t==='tel'&&!RX.phone.test(v.replace(/\s+/g,' ')))e[f.n]='Enter a 10-digit Indian mobile number.';
    if((f.n==='firstName'||f.n==='lastName'||f.n==='fullName')&&!RX.name.test(v))e[f.n]='Use letters only.';
    if((f.t==='select'||f.t==='radio')&&!f.o.includes(v))e[f.n]='Choose one of the listed options.';
    if(v.length>(f.max||(f.t==='textarea'?1000:120)))e[f.n]=`Keep this under ${f.max||120} characters.`;
  }
  return e;
}

/* ---------- Demo submit: stores the inquiry in this browser ---------- */
const idem={};
function localSubmit(serviceSlug,fields,raw,key){
  return new Promise((res,rej)=>setTimeout(()=>{
    if(idem[key])return res({status:200,ref:idem[key],dup:true});
    if(raw._hp)return res({status:201,ref:refCode()}); // honeypot: silently drop
    const clean={};for(const f of fields)clean[f.n]=(raw[f.n]??'').toString().trim(); // drop unknown fields
    const errs=validate(fields,clean);
    if(Object.keys(errs).length)return rej({status:422,errors:errs});
    const hist=store.get('bm_rate',[]).filter(t=>Date.now()-t<10*60e3);
    if(hist.length>=5)return rej({status:429,message:'You have sent several inquiries in the last few minutes. Wait a little, or email us directly.'});
    const now=new Date().toISOString();
    const core=['firstName','lastName','fullName','email','phone','company','message'];
    const fd={};for(const k in clean)if(!core.includes(k)&&!k.startsWith('consent')&&clean[k])fd[k]=clean[k];
    let fName=clean.firstName,lName=clean.lastName;
    if(clean.fullName){const p=clean.fullName.split(/\s+/);fName=p.shift();lName=p.join(' ')}
    const lead={id:'l'+Date.now(),ref:refCode(),service:serviceSlug,firstName:fName,lastName:lName||'',email:clean.email.toLowerCase(),phone:clean.phone,company:clean.company||'',formData:fd,message:clean.message||'',status:'NEW',assignedTo:'',notes:[],activity:[{at:now,by:'system',a:'Inquiry received'},{at:now,by:'system',a:'Internal notification queued to '+SITE.email}],consent:raw.consent?{at:now,text:'Privacy notice acknowledged'}:null,source:location.hash||'#home',createdAt:now,updatedAt:now};
    leads().unshift(lead);
    if(!store.set('bm_leads',memLeads)){/* storage blocked: keep in memory for session */}
    hist.push(Date.now());store.set('bm_rate',hist);
    idem[key]=lead.ref;
    res({status:201,ref:lead.ref});
  },650));
}

/* ---------- Live submit: POST /api/inquiry, fall back to demo mode ---------- */
async function apiSubmit(slug,fields,raw,key){
  if(/^https?:$/.test(location.protocol)){
    const clean={};fields.forEach(f=>{clean[f.n]=(raw[f.n]??'').toString().trim()});
    const errs=validate(fields,clean);
    if(Object.keys(errs).length)throw{status:422,errors:errs};
    let r;
    try{r=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({service:slug,fields:clean,consent:!!raw.consent,hp:raw._hp||'',source:location.hash||'#home'})})}
    catch(e){throw{status:0,message:'We could not reach our server. Check your connection and try again, or email '+SITE.email+'.'}}
    let j={};try{j=await r.json()}catch(e){}
    if(r.status===422)throw{status:422,errors:j.errors||{}};
    if(r.ok&&j.delivered){try{localSubmit(slug,fields,raw,key+'-copy').catch(()=>{})}catch(e){}return{status:r.status,ref:j.ref}}
    if(r.status!==503&&r.status!==404)throw{status:r.status,message:j.message||'We could not send your inquiry right now. Please try again.'};
    /* 503 = email delivery not configured yet, 404 = no server function: use demo mode */
  }
  return localSubmit(slug,fields,raw,key);
}
