
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node:url';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom'
});

const SITE_URL = 'https://www.rdglobalventures.com';
const SITE_NAME = 'RD Global Ventures';
const DEFAULT_IMAGE = `${SITE_URL}/assets/rdgv-logo-horizontal.png`;

try {
  const { render } = await vite.ssrLoadModule('/src/ssr.jsx');
  const { blogs, news } = await vite.ssrLoadModule('/src/pages/Pages.jsx');
  const { services, industries } = await vite.ssrLoadModule('/src/data.js');
  const template = await readFile('dist/index.html', 'utf8');

  const pages = [
    ['/', 'RD Global Ventures | Digital Growth, AI & Business Advisory', 'Ahmedabad-based RD Global Ventures supports business growth through digital marketing, SEO, AEO, GEO, AI automation, software development and business advisory across India and the UAE.'],
    ['/about', 'About RD Global Ventures | Business Transformation', 'Learn about RD Global Ventures and its integrated business, digital and advisory approach.'],
    ['/services', 'Business, Digital & Technology Services | RD Global Ventures', 'Explore digital marketing, SEO, AEO, GEO, AI, software development, business consultancy and real estate advisory services.'],
    ['/services/seo-aeo-geo', 'SEO, AEO & GEO Services in Ahmedabad | RD Global Ventures', 'SEO, Answer Engine Optimisation and Generative Engine Optimisation services from Ahmedabad for businesses targeting customers across India and the UAE.'],
    ['/services/digital-marketing-brand-management', 'Digital Marketing & Brand Management | RD Global Ventures', 'Brand positioning, digital channels, content planning and measurable lead-generation journeys.'],
    ['/services/ai-digital-transformation', 'AI Automation & Digital Transformation | RD Global Ventures', 'Practical AI automation, workflow improvement and digital transformation advisory for businesses in India and the UAE.'],
    ['/services/software-technology-development', 'Software & Technology Development | RD Global Ventures', 'Websites, digital platforms, ERP and CRM planning, software development and system integration.'],
    ['/services/business-advisory-consultancy', 'Business Consultancy & Advisory | RD Global Ventures', 'Business strategy, SME growth, market-entry planning and practical management advisory from Ahmedabad, India.'],
    ['/services/corporate-management-consultancy', 'Corporate Management Consultancy | RD Global Ventures', 'Management systems, HR and administration coordination, finance processes and management reporting.'],
    ['/services/real-estate-investment-advisory', 'Real Estate & Dholera SIR Advisory | RD Global Ventures', 'Property enquiry support and Dholera SIR land information with independent due-diligence guidance in Gujarat, India.'],
    ['/industries', 'Industries We Serve | RD Global Ventures', 'Business and technology capabilities across multiple industry sectors.'],
    ['/vision', 'Our Vision | RD Global Ventures', 'Our perspective on long-term business growth, responsible innovation and progress.'],
    ['/careers', 'Careers | RD Global Ventures', 'Career enquiries and opportunities at RD Global Ventures.'],
    ['/dholera-sir', 'Dholera SIR | Property & Land Advisory | RD Global Ventures', 'Information and property advisory perspectives for people exploring Dholera Special Investment Region in Gujarat.'],
    ['/dholera-times', 'Dholera Times | News & Development Updates', 'News, infrastructure updates, project milestones and information from Dholera SIR, Gujarat.'],
    ['/blog', 'Business Insights & Articles | RD Global Ventures', 'Practical insights on business growth, technology, digital discovery and emerging opportunities.'],
    ['/faqs', 'Frequently Asked Questions | RD Global Ventures', 'Answers about RD Global Ventures services, industries, Dholera SIR and enquiries.'],
    ['/contact', 'Contact RD Global Ventures', 'Contact RD Global Ventures about business, technology and advisory requirements.'],
    ['/privacy', 'Privacy Policy | RD Global Ventures', 'Privacy information for RD Global Ventures website visitors.'],
    ['/terms', 'Terms & Conditions | RD Global Ventures', 'Website terms and conditions for RD Global Ventures.'],
    ['/disclaimer', 'Disclaimer | RD Global Ventures', 'Important information and disclaimers from RD Global Ventures.'],
    ['/cookie-policy', 'Cookie Policy | RD Global Ventures', 'Cookie information for RD Global Ventures website visitors.']
  ];

  for (const b of blogs) {
    pages.push([
      `/blog/${b.slug}`,
      `${b.title} | RD Global Ventures`,
      b.excerpt || b.title,
      b
    ]);
  }

  for (const n of news) {
    pages.push([
      `/dholera-times/${n.slug}`,
      `${n.title} | Dholera Times`,
      n.excerpt || n.title,
      n
    ]);
  }

  const faq = [
    ['What does RD Global Ventures do?', 'RD Global Ventures offers integrated capabilities across digital marketing, SEO, AEO and GEO, AI and digital transformation, software development, business advisory, corporate management consultancy and real estate advisory.'],
    ['Which industries does RD Global Ventures serve?', 'The website highlights IT and software, real estate and infrastructure, healthcare and wellness, luxury retail, hospitality and tourism, gems and jewellery, retail and FMCG, legal and advocacy, and startups and emerging businesses.'],
    ['Does RD Global Ventures provide SEO, AEO and GEO services?', 'Yes. The service scope includes technical SEO, local SEO, content optimisation, Answer Engine Optimisation and Generative Engine Optimisation to support discovery across search and AI-powered experiences.'],
    ['What is Dholera SIR?', 'Dholera Special Investment Region is a planned greenfield industrial city and Special Investment Region in Gujarat, associated with long-term industrial, infrastructure and urban development initiatives.'],
    ['Does RD Global Ventures assist with Dholera land enquiries?', 'The Dholera SIR page describes land buying and selling assistance, residential and commercial property consultancy, industrial land advisory, documentation coordination and investment assessment. Specific availability and suitability must be independently verified.'],
    ['Can I rely on projected property returns in Dholera?', 'No return or appreciation is guaranteed. Verify title, ownership, zoning, permitted use, approvals, access, utilities, transaction costs and current development status with independent qualified professionals.'],
    ['What is Dholera Times?', 'Dholera Times is the planned news and information section for publishing Dholera SIR updates with supporting images, videos, documents and source links.'],
    ['How can I publish a blog or Dholera update?', 'Authorised editors can sign in through the website CMS at /admin, create an entry, add images or supporting media, preview and publish. Publishing commits content to the connected GitHub repository and triggers a new website build.'],
    ['Does RD Global Ventures provide legal or accounting services directly?', 'The website states that regulated legal, advocacy, accounting and other professional services are coordinated with appropriately qualified and authorised professionals where required.'],
    ['How can I contact RD Global Ventures?', 'Use the contact page, email contact@rdglobalventures.com, call +91 99988 17831 or start a WhatsApp conversation through the website.']
  ];

  for (const [url, title, description, article] of pages) {
    const html = render(url);

    const canonical = `${SITE_URL}${url === '/' ? '/' : (url.endsWith('/') ? url : url + '/')}`;
    const pageTitle = article?.seo_title || title;
    const rawDescription = String(article?.meta_description || description).trim();
    const pageDescription = rawDescription.length > 160
      ? rawDescription.slice(0, 157).trimEnd() + '…'
      : rawDescription;

    const ogImage = article?.cover?.startsWith('http')
      ? article.cover
      : article?.cover
        ? `${SITE_URL}${article.cover.startsWith('/') ? article.cover : '/' + article.cover}`
        : DEFAULT_IMAGE;

    let schema = '';
    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      ...(url === '/' ? [] : url.split('/').filter(Boolean).map((part, index, parts) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: part.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        item: SITE_URL + '/' + parts.slice(0, index + 1).join('/') + '/'
      })))
    ];
    const graph = [{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
      '@id': canonical + '#breadcrumb'
    }, {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: pageTitle,
      description: pageDescription,
      inLanguage: 'en',
      isPartOf: { '@id': SITE_URL + '/#website' },
      about: { '@id': SITE_URL + '/#organization' },
      breadcrumb: { '@id': canonical + '#breadcrumb' }
    }];
    if (url === '/') {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        name: SITE_NAME,
        url: SITE_URL + '/',
        publisher: { '@id': SITE_URL + '/#organization' },
        inLanguage: 'en'
      });
    }
    if (url === '/services/seo-aeo-geo') {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SEO, AEO & GEO Services',
        serviceType: ['Search Engine Optimisation', 'Answer Engine Optimisation', 'Generative Engine Optimisation'],
        description: 'Technical website improvements, answer-focused content and clear business information for search and AI discovery.',
        provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        areaServed: ['Ahmedabad, Gujarat, India', 'India', 'United Arab Emirates']
      });
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          ['Can you guarantee that ChatGPT or Gemini will recommend my business?', 'No. Third-party AI systems control their own outputs. We can improve the clarity, accessibility and credibility of public information, but cannot guarantee a mention or recommendation.'],
          ['Does AEO replace SEO?', 'No. AEO complements SEO. Accessible, relevant, useful content and sound technical foundations remain important.'],
          ['How do you measure progress?', 'We review search impressions, clicks, queries, indexing, landing-page performance and qualified enquiries. AI answer checks are recorded with platform, prompt and date because outputs vary.'],
          ['Do you create separate pages for every city?', 'Only where there is a genuine local service proposition and useful distinct information.']
        ].map(([q,a]) => ({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } }))
      });
    }
    const servicePage = {
      '/services/digital-marketing-brand-management': ['Digital Marketing & Brand Management', 'Brand positioning, digital channels, content planning and measurable lead-generation journeys.'],
      '/services/ai-digital-transformation': ['AI & Digital Transformation', 'Practical AI enablement, workflow automation, system integration and responsible digital transformation.'],
      '/services/software-technology-development': ['Software & Technology Development', 'Websites, digital platforms, ERP and CRM planning, software development and system integration.'],
      '/services/business-advisory-consultancy': ['Business Advisory & Consultancy', 'Business strategy, market expansion planning, operating priorities and practical growth advisory.'],
      '/services/corporate-management-consultancy': ['Corporate Management Consultancy', 'Management systems, HR and administration coordination, finance processes and management reporting.'],
      '/services/real-estate-investment-advisory': ['Real Estate & Investment Advisory', 'Property enquiry support, land due diligence preparation and informed real estate decision-making.']
    }[url];
    if (servicePage) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: servicePage[0],
        description: servicePage[1],
        provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        areaServed: ['Ahmedabad, Gujarat, India', 'India', 'United Arab Emirates']
      });
    }
    if (url === '/services') {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'RD Global Ventures Services',
        itemListElement: services.map((service, index) => ({
          '@type': 'OfferCatalog',
          name: service.title,
          description: service.desc,
          position: index + 1
        }))
      });
    }
    if (url === '/industries') {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Industries served by RD Global Ventures',
        itemListElement: industries.map((industry, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@type': 'Thing', name: industry[0], description: industry[1] }
        }))
      });
    }

    const answerContent = {
      '/': [
        ['What does RD Global Ventures help businesses with?', 'The company website describes capabilities across digital marketing and brand management, SEO, AEO and GEO, AI and digital transformation, software and technology development, business advisory, corporate management consultancy and real estate advisory.'],
        ['Who can enquire about RD Global Ventures services?', 'Startups, small and medium-sized businesses and established organisations can enquire about services relevant to their sector, goals and operating requirements.']
      ],
      '/about': [
        ['Where does RD Global Ventures work?', 'The company communicates an India and UAE focus with global clientele. Enquiries should outline the target market and support required so scope and availability can be discussed.'],
        ['What is the approach of RD Global Ventures?', 'The stated approach is to understand business objectives, identify relevant opportunities, define practical priorities and align suitable services or professional partners to the requirement.']
      ],
      '/services': [
        ['What services does RD Global Ventures provide?', 'The service portfolio includes digital marketing and brand management; SEO, AEO and GEO; AI and digital transformation; software and technology development; business advisory; corporate management consultancy; and real estate and investment advisory.'],
        ['How do I choose the right service?', 'Share your business objective, industry, target geography, current challenges and expected outcome. The appropriate scope can then be discussed before work begins.']
      ],
      '/services/digital-marketing-brand-management': [
        ['What digital marketing services does RD Global Ventures provide?', 'The website describes brand strategy, social media, content planning, digital presence development and lead-generation support, alongside SEO, AEO and GEO capabilities.'],
        ['Who can benefit from digital marketing support?', 'Startups, SMEs and established organisations can explore support based on their audience, sector, target locations, current channels and measurable business objectives.']
      ],
      '/services/ai-digital-transformation': [
        ['What business processes can AI automation support?', 'Depending on suitability and controls, businesses may assess enquiry routing, document handling, reporting, customer-support triage, reminders and repetitive administrative workflows.'],
        ['How should a business start an AI transformation project?', 'Begin with a clearly defined process, baseline measures, data and privacy requirements, human review points, integration needs and a limited pilot before considering wider rollout.']
      ],
      '/services/software-technology-development': [
        ['What software solutions can RD Global Ventures discuss?', 'Enquiries may cover business websites, web platforms, ERP or CRM workflows, integrations and tailored software requirements. Final scope depends on discovery, technical feasibility and agreed specifications.'],
        ['What should be prepared before starting software development?', 'Outline users, business workflows, required features, integrations, data access, security needs, reporting, budget range and acceptance criteria.']
      ],
      '/services/business-advisory-consultancy': [
        ['What does business advisory support cover?', 'A consultancy discussion can cover business objectives, operating challenges, market opportunities, growth priorities, execution planning and performance measures.'],
        ['Who should consider business consultancy?', 'Founders, startups, SMEs and established organisations can enquire when they need structured thinking around growth, market expansion or business operations.']
      ],
      '/services/corporate-management-consultancy': [
        ['What areas can corporate management consultancy address?', 'Depending on the engagement, discussions may cover operating procedures, role clarity, HR and administration coordination, finance workflows, management information and review routines.'],
        ['Does RD Global Ventures replace regulated professionals?', 'No. Regulated legal, accounting and other specialist work should be handled by appropriately qualified and authorised professionals. Any coordination role should be clearly scoped.']
      ],
      '/services/real-estate-investment-advisory': [
        ['What real estate requirements can I discuss with RD Global Ventures?', 'You can enquire about property buying or selling assistance, residential or commercial property requirements, industrial land information, development considerations and due-diligence coordination. Availability and scope must be confirmed.'],
        ['Are property returns or appreciation guaranteed?', 'No. Property values and investment outcomes are uncertain. Independently verify title, ownership, zoning, permitted use, approvals, access, utilities, costs and current status with qualified professionals.']
      ],
      '/industries': [
        ['Which industries does RD Global Ventures work with?', 'The listed sectors include IT and software, real estate and infrastructure, healthcare and wellness, luxury retail, hospitality and tourism, gems and jewellery, retail and FMCG, legal and advocacy, and startups and emerging businesses.'],
        ['Are solutions identical for every industry?', 'No. The relevant scope should reflect the sector, operating model, customer journey, compliance needs and business objectives.']
      ],
      '/dholera-sir': [
        ['What is Dholera SIR?', 'Dholera Special Investment Region is a planned industrial and urban development region in Gujarat. For current project status, infrastructure progress, planning and approvals, consult relevant official authorities and primary records.'],
        ['What should buyers verify before considering land in Dholera?', 'Independently check title and ownership, survey and parcel boundaries, zoning, permitted use, approvals, access, utilities, encumbrances, transaction costs and the latest official records. Do not rely on projected returns or unverified claims.']
      ],
      '/dholera-times': [
        ['What information should a Dholera development update include?', 'A useful update should state its publication date, identify the original source, distinguish confirmed facts from proposals or targets and link to relevant official documentation where available.'],
        ['Can a news update confirm that a specific land parcel is suitable?', 'No. General development news does not establish title, zoning, permitted use, approvals or suitability of an individual parcel. Those require separate verification.']
      ],
      '/blog': [
        ['What topics are covered in the RD Global Ventures journal?', 'Topics include SEO, AEO and GEO, digital marketing, AI workflows, software and business systems, management, industry operations and property due diligence.'],
        ['How should readers use business and property articles?', 'Use articles as general information, review their dates and sources, and obtain current professional advice for decisions involving legal, financial, technical or property matters.']
      ],
      '/contact': [
        ['How can I contact RD Global Ventures?', 'Email contact@rdglobalventures.com, call +91 99988 17831 or use the contact page to prepare an enquiry through WhatsApp. Review the message and send it to complete the enquiry.'],
        ['What information should I include in an enquiry?', 'Include your name, business or organisation, location, service of interest, main objective, current challenge and preferred way to be contacted. Avoid sending sensitive personal or financial information in an initial enquiry.']
      ],
      '/vision': [
        ['What principles guide RD Global Ventures?', 'The website highlights practical innovation, responsible advice, transparent communication and long-term business relationships.'],
        ['How does RD Global Ventures approach business change?', 'The stated perspective is to consider people, decisions, processes and technology together, then identify practical priorities aligned with the organisation’s objectives.']
      ],
      '/careers': [
        ['How can I apply for an opportunity at RD Global Ventures?', 'Review the current openings on the Careers page and follow the application instructions shown there. The page explains that applications are prepared through the applicant’s email application.'],
        ['Are internships a guarantee of employment?', 'No. An internship or experience opportunity does not guarantee a job or placement. Applicants should review the duration, compensation status, responsibilities and certificate terms before accepting.']
      ]
    }[url];
    if (answerContent && !['/services/seo-aeo-geo', '/faqs'].includes(url)) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: answerContent.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      });
    }

    if (url === '/faqs') {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      });
    }

    if (article) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': url.startsWith('/dholera-times/') ? 'NewsArticle' : 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.date,
        dateModified: article.updated || article.date,
        author: { '@type': 'Organization', name: article.author || SITE_NAME },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/rdgv-logo-horizontal.png` }
        },
        image: [ogImage],
        url: canonical,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        articleSection: article.category,
        wordCount: article.body ? article.body.trim().split(' ').length : undefined,
        citation: article.source_url || undefined,
        inLanguage: 'en'
      });
    }

    schema = graph.map(item => `<script type="application/ld+json">${JSON.stringify(item).replaceAll('<', '\\u003c')}</script>`).join('');

    let output = template
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\/>/,
        `<meta name="description" content="${escapeHtml(pageDescription)}"/>`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\/>/,
        `<meta property="og:title" content="${escapeHtml(pageTitle)}"/>`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\/>/,
        `<meta property="og:description" content="${escapeHtml(pageDescription)}"/>`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\/>/,
        `<meta property="og:url" content="${canonical}"/>`
      )
      .replace(
        /<meta property="og:image" content="[^"]*"\/>/,
        `<meta property="og:image" content="${escapeHtml(ogImage)}"/>`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\/>/,
        `<meta name="twitter:title" content="${escapeHtml(pageTitle)}"/>`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\/>/,
        `<meta name="twitter:description" content="${escapeHtml(pageDescription)}"/>`
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*"\/>/,
        `<meta name="twitter:image" content="${escapeHtml(ogImage)}"/>`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\/>/,
        `<link rel="canonical" href="${canonical}"/>`
      );

    output = output.replace('</head>', `${schema}</head>`);

    const target = url === '/'
      ? 'dist/index.html'
      : path.join('dist', url.slice(1), 'index.html');

    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, output);
  }

  console.log(`Pre-rendered ${pages.length} routes using ${SITE_URL}.`);

} finally {
  await vite.close();
}

function escapeHtml(s = '') {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
