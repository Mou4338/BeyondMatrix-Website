/* =====================================================================
   pages/legal.js
   Legal pages (#privacy-policy, #terms-and-conditions) and the 404 page.
   ===================================================================== */
'use strict';

function legal(title,crumb,sections){FIGN=0;
  return `${pageHead(`<span>${crumb}</span>`,'Legal',title,`Effective and last updated: ${SITE.policyDate}`)}
  <section><div class="wrap legal"><aside aria-label="On this page"><span class="kicker">Contents</span>${sections.map((s,i)=>`<a href="#lg${i}" data-jump="lg${i}"><span class="mono">${pad2(i+1)}</span>${s[0]}</a>`).join('')}</aside><article>${sections.map((s,i)=>`<h2 id="lg${i}"><span class="mono">${pad2(i+1)}</span>${s[0]}</h2>${s[1]}`).join('')}</article></div></section>`;
}

P['privacy-policy']=()=>legal('Privacy Policy','Privacy Policy',[
 ['Overview & commitment',`<p>${SITE.name} ("Beyondmatrix", "we") respects your privacy. This policy explains what personal information we collect through this website, why, and the choices you have.</p>`],
 ['Information we collect',`<p>When you submit an inquiry we collect the details you provide, which may include:</p><ul><li>Name, email address and phone number</li><li>Company name, designation and industry</li><li>Indicative business turnover, funding or loan requirements</li><li>Anything you choose to write in a message</li></ul><p>We do not ask for bank passwords, PINs, OTPs or card details, and you should never send them to us.</p>`],
 ['Technical & usage information',`<p>Our servers may record standard technical data such as browser type, device, IP address, pages visited and referral source to keep the website secure and working.</p>`],
 ['How we use information',`<ul><li>To evaluate and respond to your advisory inquiry</li><li>To communicate with you about the services you asked about</li><li>To improve the website and protect it from abuse</li><li>To meet legal and regulatory obligations</li></ul>`],
 ['Cookies & analytics',`<p>This website uses only essential browser storage to remember your cookie choice and display preference. If optional analytics are introduced, they will load only after you consent, and this section will be updated to name them.</p>`],
 ['Data sharing',`<p>We do not sell personal information. We may share it with service providers who help us operate (for example email delivery), with your consent with potential investors or lenders for your mandate, or where required by law.</p>`],
 ['Retention & security',`<p>Inquiry records are kept only as long as needed to respond and for legitimate business or legal purposes, after which they are deleted or anonymised. Access is restricted to authorised staff and protected with technical and organisational safeguards.</p>`],
 ['Your rights & grievances',`<p>Subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may request access to, correction or erasure of your personal information, withdraw consent, or raise a grievance by writing to <b>${SITE.email}</b>.</p>`],
 ['Third-party links',`<p>Links to other websites are provided for convenience. We are not responsible for their privacy practices.</p>`],
 ['Changes to this policy',`<p>We may update this policy from time to time. The date at the top shows when it last changed.</p>`],
 ['Contact',`<p>Privacy questions: <b>${SITE.email}</b><br>${SITE.address}</p>`]]);
P['terms-and-conditions']=()=>legal('Terms & Conditions','Terms & Conditions',[
 ['Acceptance of terms',`<p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>`],
 ['Website & services',`<p>The website describes the corporate finance advisory services of ${SITE.name}, including IPO advisory, fund raising, debt advisory, Virtual CFO services, mergers & acquisitions and corporate finance advisory.</p>`],
 ['Informational nature of content',`<p>Content on this site, including toolkit calculators, is general information. It is not financial, legal, investment or tax advice and should not be relied on as such. Calculator outputs are indicative estimates only.</p>`],
 ['No client relationship',`<p>Browsing the website or submitting an inquiry does not create an advisory relationship. An engagement begins only when both parties sign a written agreement.</p>`],
 ['Intellectual property',`<p>Text, graphics, logos and design on this website belong to Beyondmatrix or its licensors and may not be reproduced without permission.</p>`],
 ['Acceptable use',`<p>You must not use the website unlawfully, attempt unauthorised access, introduce malicious code, or scrape content through automated means.</p>`],
 ['Third-party links',`<p>We are not responsible for the content or availability of external websites linked from this site.</p>`],
 ['Limitation of liability',`<p>To the extent permitted by law, Beyondmatrix is not liable for losses arising from use of, or reliance on, information on this website or from its unavailability.</p>`],
 ['Changes to terms',`<p>We may revise these terms at any time. Continued use after changes means you accept the revised terms.</p>`],
 ['Governing law',`<p>These terms are governed by the laws of India. Courts in Mumbai, Maharashtra have exclusive jurisdiction.</p>`],
 ['Contact',`<p>Questions about these terms: <b>${SITE.email}</b></p>`]]);

P.notfound=()=>`<section class="nf"><div class="wrap"><span class="mono nf-code">404</span><h1>This page is not on our books.</h1><p class="lead">The link may be outdated or mistyped.</p><div class="actions"><a class="btn btn-ink" href="#home">Go to home</a><a class="btn btn-line" href="#services">View practices</a></div></div></section>`;
