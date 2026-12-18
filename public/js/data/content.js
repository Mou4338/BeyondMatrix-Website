/* =====================================================================
   data/content.js
   Editable site content used across pages: FAQs, audiences,
   engagement process, principles, team and founder profile, sectors,
   lifecycle mapping, contact form fields and the mandates ribbon.
   ===================================================================== */
'use strict';

/* ---------- Fees and FAQs ---------- */
const FEES_A='Fundraising and IPO mandates usually combine a fixed retainer with a success fee linked to closing. Virtual CFO services are a fixed monthly fee based on scope. Everything is agreed in writing before work starts.';
const FAQ_HOME=[
 ['Does submitting an inquiry create an engagement?','No. An inquiry starts a conversation. An engagement begins only when both sides sign a written mandate setting out scope and fees.'],
 ['Is the information I share kept confidential?','Yes. Inquiries are visible only to our advisory team and are used solely to respond to you. Transaction details are handled on a strict need-to-know basis.'],
 ['Do you work with early-stage companies?','Yes. Our fund raising practice supports angel and early venture rounds, and our Virtual CFO team often helps younger companies build the reporting investors expect.'],
 ['Can you help if a bank has already declined our loan?','Often, yes. We review why, restructure the proposal and approach lenders whose credit appetite matches your profile. We cannot guarantee approval.'],
 ['How are your fees structured?',FEES_A],
 ['What size of company do you work with?','Mostly growing private companies, from early-growth businesses raising their first institutional round to mid-market enterprises preparing for a listing. If you are unsure, a first conversation will tell us both quickly.'],
 ['How long does an SME IPO take?','Usually 6 to 12 months from appointment to listing for a company whose financials and governance are already in order. Restating accounts, converting to a public limited company or fixing compliance gaps adds time, which is why we start with a readiness review.',['ipo-advisory']],
 ['Do you only work with companies in Mumbai?','No. We are based in Andheri East, Mumbai, and work with companies across India, meeting in person where it helps and online otherwise.']
];

/* "Start from your business need" (Services page) */
const NEEDS=[['Looking to secure growth capital or plan an IPO?','We help with fundraising strategy, IPO documentation, regulatory filings and investor introductions.',['fund-raising','ipo-advisory']],['Need financial leadership without a full-time CFO?','Our Virtual CFO team handles planning, cash flow, budgeting, MIS reports and compliance oversight.',['virtual-cfo-services']],['Looking for business loans or lower interest rates?','We arrange working capital, term loans and project funding, and refinance expensive debt.',['debt-advisory']],['Buying, selling or merging a business?','Valuation, due diligence, negotiation and transaction support from first approach to close.',['mergers-acquisitions','corporate-finance-advisory']],['Developing a real estate project or behind on RERA filings?','Project registration, quarterly progress reports, Form 3 and Form 5 certification, extensions, and clearing pending compliance on MahaRERA.',['rera-consulting']]];

/* ---------- Who we advise (Home, About, Services) ---------- */
const AUD=[['spark','Early-stage businesses','Angel and early venture rounds, pitch decks and the finance basics investors expect.','fund-raising'],['trend','Growth companies','Growth capital, debt and a Virtual CFO to scale with control.','virtual-cfo-services'],['bank','Mid-market enterprises','Debt syndication, capital structure, acquisitions and strategic investors.','debt-advisory'],['bell','Pre-IPO companies','Readiness, governance, restated financials and pre-IPO placements.','ipo-advisory']];

/* ---------- Engagement process (5 stages) ---------- */
const PROCESS=[
 ['Discovery','A confidential first conversation about goals, timelines and constraints.',['Confidential first meeting','NDA where needed','Note of objectives and constraints'],'search'],
 ['Diagnosis','A review of financials, structure and readiness against what investors and lenders expect.',['Financial and compliance review','Readiness gap list','Options paper with trade-offs'],'gauge'],
 ['Structuring','The right instrument, partner and terms, modelled and stress-tested.',['Recommended structure','Financial model and scenarios','Term and pricing framework'],'layers'],
 ['Execution','Documentation, outreach, negotiation and regulatory coordination.',['Investor or lender documents','Outreach and negotiation','Filings and approvals'],'handshake'],
 ['Close & beyond','Closing, post-deal compliance and ongoing CFO-level support.',['Closing checklist','Post-deal compliance','Ongoing CFO-level support'],'checkc']];

/* ---------- Principles (Home) ---------- */
const PRINCIPLES=[['Trusted financial shield','Oversight, regulatory compliance and transaction integrity built into every engagement.'],['Extensive investor reach','Working relationships with institutional investors, banks, NBFCs and lenders.'],['Maximise and retain value','Cash-flow discipline, budgeting and a capital structure that protects owner value.'],['Partner with experts','Investment bankers who stay with you from first equity raise through IPO execution.']];

/* ---------- Leadership (About) ----------
   LEADERS: one equal card each on the About page; clicking a card opens the
   full profile. Card shows: photo (or initials), badge, name, role, quals,
   short and the first 3 expertise tags. Profile adds bio, creds, all
   expertise and "helps". Leave img out to show initials instead.
   ADVISORY: the slim strip under the cards. */
const LEADERS=[
  {id:'vijay',init:'VJ',badge:'Founder',img:'images/card-vijay-jaju.webp',
   name:'CA Vijay Jaju',title:'Founder · Chartered Accountant',quals:['Chartered Accountant','Ex-EY'],
   short:'Leads corporate finance, IPO and fundraising mandates, with a grounding in audit and reporting from EY.',
   creds:['Chartered Accountant','Professional experience at EY','Advisor to companies across multiple industries'],
   bio:['A Chartered Accountant and finance consultant with extensive experience in Virtual CFO services, fund raising, IPO advisory, valuations, strategic finance and statutory audit.',
        'His professional experience at EY gives him strong grounding in financial reporting, audit, compliance and business advisory.',
        'Having advised companies across multiple industries, he works closely with promoters and management teams to drive growth, optimise financial performance and create long-term value for stakeholders.'],
   expertise:['Virtual CFO Services','Fund Raising','IPO Advisory','Valuations','Strategic Finance','Statutory Audit'],
   helps:['Raise capital through equity and debt','Improve profitability and financial performance','Strengthen financial controls and reporting','Navigate regulatory and compliance requirements']},
  {id:'vinay',init:'VD',badge:'Director',img:'images/card-vinay-dixit.webp',avatar:'images/team-vinay-dixit.webp',
   name:'CA Vinay Dixit',title:'Director · Chartered Accountant',quals:['B.Com, M.Com','FCA','CPA (Australia)'],
   short:'15+ years in auditing, accounting, taxation and RERA compliance. Leads the RERA consulting practice and represents clients before MahaRERA.',
   creds:['B.Com, M.Com, FCA, CPA (Australia)','15+ years in auditing, accounting, taxation and RERA','Regularly represents clients before MahaRERA'],
   bio:['A Chartered Accountant with more than 15 years of experience in auditing, accounting, taxation and RERA compliance.',
        'He leads our RERA consulting practice: project registration, extensions and corrections, quarterly progress reports, and the Form 3 and Form 5 certificates a Chartered Accountant must sign.',
        'He regularly represents promoters before MahaRERA and has brought projects with years of pending filings back into compliance, getting frozen project accounts released and sale deed registration restarted.'],
   expertise:['RERA Compliance','Project Registration','Form 3 & Form 5','Auditing','Accounting','Taxation'],
   helps:['Register real estate projects on MahaRERA','Keep quarterly and annual RERA filings on time','Clear pending compliance and unfreeze project accounts','Stay on top of audit, accounting and tax obligations']},
  {id:'bhaumik',init:'BK',badge:'Director',img:'images/card-bhaumik-kaji.webp',
   name:'CA Bhaumik Kaji',title:'Director · Head of Investments & Insurance',quals:['Chartered Accountant'],
   short:'Chartered Accountant with 10+ years in corporate tax and finance. Leads investments and insurance, planning money around real goals.',
   creds:['Chartered Accountant','10+ years in corporate tax and finance','Previously at NTT, Swan Energy and BAM DLR Data Center Services'],
   bio:['A Chartered Accountant with more than 10 years in corporate tax and finance at NTT, Swan Energy and BAM DLR Data Center Services.',
        'He now leads investments and insurance at Beyondmatrix, helping families, professionals and business owners plan their money around real goals such as education, a home, retirement and growing the business.',
        'He brings a Chartered Accountant\'s eye for tax, cash flow and risk, and explains it in plain language. His approach is simple: understand first, suggest later.'],
   expertise:['Investments','Insurance','Goal-based Planning','Tax Planning','Cash Flow','Risk'],
   helps:['Plan for education, a home and retirement','Build a money plan that supports growing the business','Make tax-aware investment and insurance choices','Understand cash flow and risk in plain language']},
  {id:'rahul',init:'RJ',badge:'Director',
   name:'Rahul Jaju',title:'Director',quals:[],
   short:'Leads client relationships and transaction execution.',
   creds:['Director, Beyondmatrix Capital'],
   bio:['Rahul leads client relationships and transaction execution at Beyondmatrix Capital.'],
   expertise:['Client Relationships','Transaction Execution'],
   helps:[]}
];
const ADVISORY={title:'Advisory team',role:'CAs · Analysts · Bankers',text:'Financial modelling, diligence, documentation and MIS, working alongside the directors on every mandate.'};

/* ---------- Sectors (About) ---------- */
const SECTORS=['Manufacturing','Infrastructure & EPC','Real estate','Healthcare & pharma','FMCG & consumer','Textiles','Chemicals','Logistics','Technology & SaaS','Renewable energy','Hospitality','Trading & distribution'];

/* ---------- "Best suited to" lists per practice ---------- */
const WHO_FOR={'ipo-advisory':['Profitable companies planning to list in 1 to 3 years','Promoters wanting liquidity and a stronger brand','Businesses needing large, long-term growth capital'],
 'fund-raising':['Growth-stage companies raising ₹5 to 200 crore','Promoters seeking a strategic or financial partner','Companies planning a pre-IPO round'],
 'debt-advisory':['Companies expanding capacity or entering new markets','Businesses paying above-market interest rates','Promoters needing finance against receivables or assets'],
 'virtual-cfo-services':['Companies with ₹10 to 250 crore turnover','Founders spending too much time on finance','Businesses preparing for a raise or listing'],
 'mergers-acquisitions':['Promoters planning an exit or partial sale','Companies growing through acquisition','Family groups restructuring holdings'],
 'corporate-finance-advisory':['Boards planning the next three to five years','Companies weighing equity against debt','Promoters planning succession or reorganisation'],
 'rera-consulting':['Builders and developers launching a new project','Promoters needing an extension, correction or change of completion date','Projects with pending QPR, Form 3 or Form 5 filings','Real estate agents registering or renewing']};

/* ---------- Capital lifecycle: stage spans per practice (Home, Services) ---------- */
const STAGES=['Founding','Early','Growth','Mid-market','Pre-IPO','Listed'];
const SPANS=[['corporate-finance-advisory',0,5],['fund-raising',1,3],['virtual-cfo-services',1,4],['debt-advisory',2,5],['mergers-acquisitions',3,5],['ipo-advisory',4,5],['rera-consulting',0,5]];

/* ---------- Mandates ribbon and capital network (Home, Services) ---------- */
const RIBBON=[['SME IPO','ipo-advisory'],['Mainboard IPO','ipo-advisory'],['Pre-IPO placement','ipo-advisory'],['Angel & seed','fund-raising'],['Series A to C','fund-raising'],['Private equity','fund-raising'],['Working capital','debt-advisory'],['Term loans','debt-advisory'],['Project finance','debt-advisory'],['Loan against property','debt-advisory'],['MIS & FP&A','virtual-cfo-services'],['Cash-flow management','virtual-cfo-services'],['Buy-side M&A','mergers-acquisitions'],['Sell-side M&A','mergers-acquisitions'],['Business valuation','mergers-acquisitions'],['Capital structure','corporate-finance-advisory'],['Financial modelling','corporate-finance-advisory'],['Restructuring','corporate-finance-advisory'],['RERA registration','rera-consulting'],['QPR & Form 3','rera-consulting'],['Form 5 audit','rera-consulting']];
const NET_NODES=[['Banks',0],['NBFCs',1],['PE / VC funds',2],['HNIs & family offices',3],['Stock exchanges',4],['Strategic buyers',5]];

/* ---------- Contact form ---------- */
const TOPICS=['IPO Advisory','Fund Raising','Debt Advisory','Virtual CFO Services','Mergers & Acquisitions','Corporate Finance Advisory','RERA Consulting','General inquiry'];
const CONTACT_FIELDS=[
 {n:'firstName',l:'First name',t:'text',req:1,half:1,ac:'given-name',ph:'Enter your first name'},{n:'lastName',l:'Last name',t:'text',req:1,half:1,ac:'family-name',ph:'Enter your last name'},
 {n:'email',l:'Email',t:'email',req:1,half:1,ac:'email',ph:'name@company.in'},{n:'phone',l:'Phone number',t:'tel',half:1,ac:'tel',ph:'+91 98XXX XXXXX'},
 {n:'company',l:'Company name',t:'text',ac:'organization',ph:'Enter your company name'},
 {n:'subject',l:'What would you like to discuss?',t:'select',req:1,o:['General inquiry','IPO Advisory','Fund Raising','Debt Advisory','Virtual CFO Services','Mergers & Acquisitions','Corporate Finance Advisory','RERA Consulting','Media / partnerships']},
 {n:'message',l:'Add comments',t:'textarea',req:1,max:1500,ph:'Briefly describe your requirement, e.g. raising ₹25 crore growth capital for a new plant.'}
];
