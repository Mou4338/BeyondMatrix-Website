/* =====================================================================
   data/services.js
   The practices (services) shown across the site. Each entry drives:
   the menu, footer, practice list, the practice page (#slug), its scope
   grid, key benefits, inquiry fields and interactive tool title.
   features:    [title, description, icon]
   keyBenefits: [title, description]
   fields:      inquiry form fields (CORE = name, email, phone)
   ===================================================================== */

/* Shared form fields and option lists */
const CORE=[
  {n:'firstName',l:'First name',t:'text',req:1,half:1,ac:'given-name'},
  {n:'lastName',l:'Last name',t:'text',req:1,half:1,ac:'family-name'},
  {n:'email',l:'Work email',t:'email',req:1,ac:'email'},
  {n:'phone',l:'Mobile number',t:'tel',req:1,ac:'tel',ph:'+91 98XXX XXXXX'},
];
const TURNOVER=['Less than ₹1 Cr','₹1 – 5 Cr','₹5 – 20 Cr','₹20 Cr+'];
const CIBIL=['Below 600','600 – 649','650+','700+','750+','800+','Don\'t know'];

const SERVICES=[
  /* ---------- IPO Advisory ---------- */
  {
    slug:'ipo-advisory',
    title:'IPO Advisory',
    icon:'bell',
    tag:'SME & Mainboard',
    short:'End-to-end preparation for SME and Mainboard listings, from readiness to listing day.',
    tagline:'Expert guidance for SME & Mainboard IPO listings, from readiness assessment to listing day and beyond.',
    overview:'We offer end-to-end IPO advisory for businesses becoming public companies, to unlock long-term equity capital and build credibility in the capital markets. We assess readiness, strengthen corporate governance and coordinate merchant bankers, legal counsel, auditors and the stock exchanges (BSE/NSE).',
    features:[
      ['IPO readiness assessment','A diagnostic of financial health, regulatory compliance, corporate structure and equity story, the starting point for any listing.','target'],
      ['SME IPO advisory','End-to-end guidance for high-growth SMEs listing on BSE SME or NSE Emerge.','rocket'],
      ['Mainboard IPO advisory','Transaction management and execution for larger companies listing on the main boards.','bell'],
      ['Financial & compliance due diligence','Pre-IPO financial reviews, legal checks and disclosure preparation.','doc'],
      ['Corporate governance framework','Independent board committees and internal financial control (IFC) mechanisms.','shield'],
      ['Restated financial statements','Helping finance teams and auditors recast historical accounts to exchange reporting norms.','layers'],
      ['Regulatory & exchange compliance','Statutory filings and approvals with SEBI, the ROC and the exchanges.','globe'],
      ['Pre-IPO capital planning','Structuring and placing pre-IPO rounds to set valuation benchmarks and attract institutions.','coin']
    ],
    benefits:['Clear listing roadmap','Fewer surprises in due diligence','Governance investors trust','Coordinated adviser ecosystem'],
    keyBenefits:[
      ['Thorough preparation','Builds investor trust and smoother regulatory clearances.'],
      ['Ecosystem management','One coordination point for merchant bankers, legal teams, registrars and auditors.'],
      ['Value maximisation','Timing, pricing and narrative strategy aimed at the best public-market valuation.']
    ],
    fields:[...CORE, {n:'turnover',l:'Tentative turnover / annual revenue',t:'select',req:1,o:TURNOVER}],
    tool:'Compare listing routes'
  },
  /* ---------- Fund Raising ---------- */
  {
    slug:'fund-raising',
    title:'Fund Raising',
    icon:'trend',
    tag:'Equity · PE/VC · Hybrid',
    short:'Equity, PE/VC, angel and hybrid capital sourced and negotiated on terms that fit your growth plan.',
    tagline:'End-to-end equity & hybrid capital solutions connecting high-growth companies with institutional, venture and strategic investors.',
    overview:'Capital is the fuel for expansion. We help businesses raise equity, debt and hybrid capital for growth plans, acquisitions, technology and working capital, working alongside promoters to build the equity story, prepare investor-ready documents, find aligned capital partners and negotiate terms from pitch to closing.',
    features:[
      ['Equity fund raising','Structured raises for growth-stage and mid-market companies expanding without adding debt.','users'],
      ['Private equity & venture capital','Introductions to PE firms and VC funds for Series A through late-stage rounds.','handshake'],
      ['Angel investments','Early-stage syndication, pitch decks and access to HNI networks.','spark'],
      ['Growth capital','Funding for geographic expansion, R&D and new product lines.','trend'],
      ['Strategic investments','Corporate investors, industry partners and JV allies who bring synergies and market access.','target'],
      ['Convertible instruments (CCDs, CCPS)','Bridging valuation gaps while protecting founder ownership.','layers'],
      ['Debt & hybrid funding','Mezzanine debt and revenue-based financing to limit dilution.','coin']
    ],
    benefits:['Investor access','Valuation & term optimisation','Investor-grade documentation','Modelling and negotiation support'],
    keyBenefits:[
      ['Targeted investor access','PE funds, VCs, family offices and HNIs aligned to your stage and sector.'],
      ['Valuation & terms optimisation','Protecting promoter equity while offering investors attractive returns.'],
      ['Turnkey support','Information memoranda, financial models and deal negotiation, end to end.']
    ],
    fields:[...CORE, {n:'company',l:'Company name',t:'text'}, {n:'turnover',l:'Tentative turnover / annual revenue',t:'select',req:1,o:TURNOVER}, {n:'amount',l:'Funding requirement',t:'select',o:['Up to ₹5 Cr','₹5 – 25 Cr','₹25 – 100 Cr','Above ₹100 Cr']}, {n:'message',l:'What will the capital be used for?',t:'textarea',max:1000}],
    tool:'Dilution calculator & route finder'
  },
  /* ---------- Debt Advisory ---------- */
  {
    slug:'debt-advisory',
    title:'Debt Advisory',
    icon:'bank',
    tag:'Working capital · Term · Project',
    short:'Working capital, term loans, project finance and refinancing structured with banks and NBFCs.',
    tagline:'Customised debt & financing solutions: the right capital, on the best terms, matched to your operating and strategic needs.',
    overview:'Getting the right financing on good terms is essential for sustainable growth. Through our network of banks, NBFCs, financial institutions and alternative lenders, we run end-to-end debt syndication: assessing needs, preparing documentation, negotiating with lenders and supporting you to disbursement.',
    features:[
      ['Working capital finance','Fund-based (cash credit, overdraft) and non-fund-based (LC, bank guarantee) facilities for day-to-day liquidity.','coin'],
      ['Term loans','Medium to long-term facilities for expansion, acquisitions and growth.','bank'],
      ['Project finance','Greenfield and brownfield projects: feasibility, Detailed Project Reports (DPRs) and bank syndication.','target'],
      ['Machinery & equipment loans','Asset-backed financing to upgrade machinery without draining working capital.','gauge'],
      ['Loan against property (LAP)','Turning property into business liquidity at competitive rates.','pin'],
      ['Structured debt solutions','Mezzanine, growth capital and special-situation packages for complex cases.','spark'],
      ['Refinancing & restructuring','Replacing costly debt, extending maturities and realigning repayments.','trend']
    ],
    benefits:['Wide lender network','Lower cost of borrowing','Faster sanction cycles','Repayment matched to cash flow'],
    keyBenefits:[
      ['Institutional network','Direct relationships with banks, NBFCs and alternative lenders.'],
      ['Optimised terms','Competitive rates, flexible covenants and structured repayment schedules.'],
      ['Seamless execution','Lender documentation, credit assessment and fast-track sanction handled for you.']
    ],
    fields:[...CORE, {n:'applicant',l:'What do you do?',t:'radio',req:1,o:['Business','Job']}, {n:'loanType',l:'What type of loan do you need?',t:'radio',req:1,o:['Secured','Unsecured']}, {n:'cibil',l:'What is your CIBIL score? (optional)',t:'select',o:CIBIL}, {n:'message',l:'Additional information',t:'textarea',max:1000,ph:'Loan amount, purpose, existing facilities…'}],
    note:'Your CIBIL range only helps us prepare for the first conversation. It is not a credit assessment and does not imply approval. We never ask for passwords, PINs or OTPs.',
    tool:'Facility matcher & EMI estimator'
  },
  /* ---------- Virtual CFO Services ---------- */
  {
    slug:'virtual-cfo-services',
    title:'Virtual CFO Services',
    icon:'gauge',
    tag:'MIS · FP&A · Compliance',
    short:'Senior finance leadership on demand: MIS, budgeting, cash flow and investor reporting.',
    tagline:'On-demand executive financial leadership: senior finance expertise, cash-flow management and MIS reporting without a full-time CFO.',
    overview:'A flexible, cost-effective option for growing businesses that need strategic financial leadership. We work with promoters and leadership teams to improve financial visibility, strengthen internal controls, optimise working capital, raise profitability and support data-driven decisions.',
    features:[
      ['MIS & business dashboards','Management reporting, KPI tracking and executive dashboards.','grid'],
      ['Budgeting & forecasting','Annual operating plans, zero-based budgeting, revenue models and variance monitoring.','calc'],
      ['Cash-flow management','Rolling projections, runway tracking, working capital and liquidity planning.','coin'],
      ['Financial planning & analysis','Unit economics, product and channel profitability, pricing models.','gauge'],
      ['Investor & lender reporting','Quarterly investor updates, board decks and covenant compliance reports.','doc'],
      ['Internal controls & processes','Financial SOPs, approval matrices and audit trails.','shield'],
      ['Compliance monitoring','Ongoing oversight of GST, Income Tax, TDS and governance obligations.','checkc'],
      ['Strategic finance support','A thought partner on capex, cost reduction, expansion and pivots.','compass']
    ],
    benefits:['Lower cost than a full-time CFO','Visibility into performance','Scales as you grow','Structured planning'],
    keyBenefits:[
      ['Cost efficiency','Senior CFO experience at a fraction of a full-time salary.'],
      ['Actionable visibility','Clear insight into business metrics and profit drivers.'],
      ['Scalable engagement','Scope that grows as your business does.']
    ],
    fields:[...CORE, {n:'company',l:'Company name',t:'text'}, {n:'size',l:'Team size',t:'select',o:['1 – 20','21 – 100','101 – 500','500+']}],
    tool:'Virtual vs full-time CFO & health checklist'
  },
  /* ---------- Mergers & Acquisitions ---------- */
  {
    slug:'mergers-acquisitions',
    title:'Mergers & Acquisitions',
    icon:'merge',
    tag:'Buy-side · Sell-side · JV',
    short:'Buy-side, sell-side, valuation and deal execution handled with discretion from first call to close.',
    tagline:'Strategic M&A advisory for deal execution and value creation: buy-side, sell-side, valuation and deal structuring.',
    overview:'Acquisitions, mergers and divestitures help companies enter markets, scale operations and create enterprise value. We advise business owners, strategic acquirers and corporate investors across the whole M&A lifecycle, from deal origination to closing, keeping each deal aligned with strategy while maximising value and reducing execution risk.',
    features:[
      ['Buy-side advisory','Target identification, synergy evaluation, outreach and valuation models.','target'],
      ['Sell-side advisory','Sale readiness, confidential teasers, buyer matching and managed bidding.','handshake'],
      ['Business valuation','Independent fair-value opinions for negotiations, boards and filings.','calc'],
      ['Financial due diligence','Quality of earnings, balance sheet verification and hidden liabilities.','doc'],
      ['Deal structuring & negotiation','Tax-efficient structures, term sheets, SPA and SHA support.','layers'],
      ['Partnerships & joint ventures','Domestic and cross-border JVs, profit-sharing and alliance agreements.','users'],
      ['Business succession planning','Ownership transitions, management buyouts and recapitalisations.','compass'],
      ['Transaction execution','Closing conditions, regulatory approvals and definitive agreements.','checkc']
    ],
    benefits:['Strategic alignment','Risk assessment','Strict confidentiality','Negotiation support'],
    keyBenefits:[
      ['Strategic alignment','Precise target matching for real operating and revenue synergies.'],
      ['Risk mitigation','Diligence and structuring that protect you from transaction risk.'],
      ['Confidentiality & integrity','Discretion throughout buyer and seller interactions.']
    ],
    fields:[...CORE, {n:'company',l:'Company name',t:'text'}, {n:'inquiryType',l:'I am looking at',t:'select',o:['Buy-side (acquire)','Sell-side (divest)','Merger','Joint venture','Succession / MBO','Other']}, {n:'message',l:'Brief (kept strictly confidential)',t:'textarea',max:1000}],
    tool:'Valuation range & deal lifecycle'
  },
  /* ---------- Corporate Finance Advisory ---------- */
  {
    slug:'corporate-finance-advisory',
    title:'Corporate Finance Advisory',
    icon:'compass',
    tag:'Strategy · Valuation · Capital',
    short:'Financial strategy, modelling and capital structure advice that turns plans into decisions.',
    tagline:'Strategic financial advisory for sustainable growth: better capital allocation, stronger performance, long-term value.',
    overview:'We help promoters and leadership teams make financial decisions aimed at sustainable growth and higher shareholder value, at every stage from planning and capital allocation to restructuring and expansion, assessing opportunities, refining financial strategy and preparing the organisation to scale.',
    features:[
      ['Financial strategy & planning','Practical roadmaps that tie budgets to growth goals and adapt to markets.','compass'],
      ['Business valuation','Independent value assessment for deals, compliance, disputes and pitches.','calc'],
      ['Financial modelling & forecasting','Scenario models that test strategies and project cash flows before capital is committed.','gauge'],
      ['Capital structure optimisation','The debt-equity mix that lowers WACC with safe leverage and liquidity.','layers'],
      ['Growth & expansion advisory','Feasibility of new markets, product lines and capacity.','trend'],
      ['Strategic business reviews','Health checks of unit economics, margins and working capital cycles.','target'],
      ['Restructuring & turnaround','Debt renegotiation, cost reduction and restoring cash flow.','shield']
    ],
    benefits:['Better-informed decisions','Improved capital allocation','Stronger planning','Fundraise-ready financials'],
    keyBenefits:[
      ['Informed decision making','Clearer insight from in-depth financial analysis.'],
      ['Capital efficiency','Better balance sheet management and a lower cost of capital.'],
      ['Investor & lender readiness','A solid financial foundation for future fundraising.']
    ],
    fields:[...CORE],
    tool:'Business health check'
  },
  /* ---------- RERA Consulting ---------- */
  {
    slug:'rera-consulting',
    title:'RERA Consulting',
    icon:'building',
    tag:'Registration · QPR · Agents',
    short:'MahaRERA project registration, quarterly progress reports, Form 3 and Form 5 certification, and agent registration.',
    tagline:'RERA compliance for promoters and agents, from project registration to every quarterly and annual filing.',
    overview:'Under the Real Estate (Regulation and Development) Act, 2016, a promoter\'s obligations do not end at registration. Progress, approvals, bookings and the project\'s designated bank account must be reported every quarter, and missed filings can freeze the account and stop sale deeds from being registered. Led by a practising Chartered Accountant, our RERA practice registers projects, certifies withdrawals and keeps every filing on time, and regularises projects that have fallen behind.',
    features:[
      ['Project registration','Title, 7/12 extract, commencement certificate, sanctioned plans and promoter KYC reviewed; project cost worked out; application filed and scrutiny queries answered until the certificate is issued.','building'],
      ['Quarterly progress reports (QPR)','Forms 1, 2 and 3 collected, reconciled and uploaded with the portal update within 20 days of each quarter end.','calc'],
      ['Form 3: CA certificate','Certificate of cost incurred, amounts realised from allottees and the amount that may be withdrawn from the designated account.','doc'],
      ['Form 5: annual statement of accounts','Annual report on the project\'s designated account, filed within six months of the financial year end.','checkc'],
      ['Project extension & correction','Extension of the completion date, correction of project details and change requests on the portal.','edit'],
      ['Regularising pending compliance','Clearing past quarterly and annual filings, and applying to unfreeze the project account and lift abeyance.','shield'],
      ['Real estate agent registration','Fresh registration and renewal for individuals, firms and companies, with competency certificate guidance.','users'],
      ['Ongoing agent compliance','Books of account, registration number on every advertisement and agreement, and renewal tracking.','clock']
    ],
    benefits:['Every due date tracked','Form 3 and Form 5 signed by a practising CA','Architect and engineer data reconciled before filing','Pending compliance cleared'],
    keyBenefits:[
      ['Registration done right the first time','Documents and costing checked before filing, so the application is not stuck in scrutiny.'],
      ['Designated account kept usable','Withdrawals certified on time, so the 70% account is not frozen for missed filings.'],
      ['Sales never stop','Project kept compliant on the portal, so agreements for sale and sale deeds can be registered.']
    ],
    fields:[...CORE, {n:'company',l:'Company / firm name',t:'text',ac:'organization'}, {n:'inquiryType',l:'What do you need help with?',t:'select',req:1,o:['New project registration','Quarterly progress report / Form 3','Form 5 annual statement of accounts','Project extension or correction','Pending compliance / frozen account','Real estate agent registration or renewal','Other']}, {n:'message',l:'Project details (optional)',t:'textarea',max:1000,ph:'Project location, number of units, MahaRERA registration number if any…'}],
    tool:'RERA applicability check & compliance calendar'
  }
];

/* Lookup by slug, e.g. SVC['ipo-advisory'] */
const SVC=Object.fromEntries(SERVICES.map(s=>[s.slug,s]));
