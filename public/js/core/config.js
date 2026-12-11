/* =====================================================================
   core/config.js
   Site-wide settings: firm name, contact details, headline figures,
   image paths and links. Edit contact details and figures here.
   ===================================================================== */
'use strict';

/* Page registry: each pages/*.js file adds its page function to P */
const P={};

const SITE={
  name:'Beyondmatrix Capital Private Limited', short:'Beyondmatrix',
  email:'info@beyondmatrix.in',
  address:'B Wing, 601 to 605, Raylon Arcade, Kondivita, J.B. Nagar, Andheri East, Mumbai, Maharashtra 400059',
  hours:'Mon – Sat, 10:00 – 19:00 IST',
  stats:[{v:'12',s:'+',l:'Years of advisory experience'},{v:'₹500',s:' Cr+',l:'Capital raised for clients'},{v:'100',s:'+',l:'Active client profiles'},{v:'7',s:'',l:'Integrated practice areas'}],
  policyDate:'1 August 2026'
};

/* Images and links */
const LOGO_SRC={full:'images/logo-full.png',white:'images/logo-full-white.png'};
const HERO_SRC='images/hero-advisers.webp';
const SKIN=['#F1C7A5','#D9A47E','#B97E58','#8A5A3C','#E8B48F'];
const LINKEDIN='https://www.linkedin.com/company/beyondmatrix-capital-private-limited/';
const MAP_Q='https://www.google.com/maps/search/?api=1&query=Raylon+Arcade+Kondivita+Andheri+East+Mumbai';

/* Restore figures and contact details edited in the staff console */
(()=>{const s=store.get('bm_site',null);if(s){Object.assign(SITE,{email:s.email,address:s.address,hours:s.hours});if(Array.isArray(s.stats))SITE.stats=s.stats}})();
