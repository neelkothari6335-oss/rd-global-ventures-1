import React,{useEffect,useState,useRef}from'react';
import{Link,useLocation}from'react-router-dom';
import{ArrowUpRight,Menu,X,Instagram,Linkedin,MoveUpRight}from'lucide-react';
import{motion,AnimatePresence,animate,useReducedMotion,useMotionValue,useSpring,useTransform,useScroll}from'framer-motion';

const assetPath=(path)=>{
  const value=String(path||'');
  return /^(?:[a-z]+:|\/\/|#)/i.test(value)
    ? value
    : `${import.meta.env.BASE_URL}${value.replace(/^\//,'')}`;
};

const links=[
  ['Home','/'],
  ['About','/about'],
  ['Services','/services'],
  ['Industries','/industries'],
  ['Our Vision','/vision'],
  ['Careers','/careers'],
  ['Dholera SIR','/dholera-sir'],
  ['Contact','/contact']
];

const exploreLinks=[['About RD Global','/about'],['Service overview','/services'],['Industries served','/industries'],['Our vision','/vision'],['Join our team','/careers'],['Dholera SIR guide','/dholera-sir']];
const resourceLinks=[['Business insights','/blog'],['Common questions','/faqs']];

export function Header(){
  const[open,setOpen]=useState(false);
  const loc=useLocation();
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:110,damping:28,restDelta:.001});

  useEffect(()=>setOpen(false),[loc]);

  return <>
    <motion.div className="scroll-progress" style={{scaleX:progress,transformOrigin:"0% 50%"}}/>
    <header className="site-header">
      <Link to="/" className="logo" aria-label="RD Global Ventures home">
        {/* Header: retain the navy-blue and gold transparent symbol */}
        <img src={assetPath("assets/rdgv-symbol.png")} alt="RD Global Ventures symbol"/>
      </Link>
      <nav className="desktop-nav">
        {links.map(([t,u])=><Link key={u} className={loc.pathname===u?'active':''} to={u}>{t}</Link>)}
      </nav>
      <Link className="header-cta" to="/contact">Let's talk <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">
        {open?<X/>:<Menu/>}
      </button>
    </header>
    <AnimatePresence>
      {open&&<motion.nav className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>
        {links.map(([t,u])=><Link key={u} to={u}>{t}<ArrowUpRight size={15}/></Link>)}
      </motion.nav>}
    </AnimatePresence>
  </>;
}

export function Footer(){
  return <footer className="footer">
    <div className="footer-top">
      <div>
        <Link to="/" className="footer-logo" aria-label="RD Global Ventures home">
          {/* Footer: use the separate white-font logo with transparent background */}
          <img src={assetPath("assets/rdgv-footer-logo-white.png")} alt="RD Global Ventures — Your Partner in Growth and Innovation"/>
        </Link>
        <p>Strategy, technology and advisory for businesses building what comes next.</p>
        <div className="socials">
          <a href="https://www.instagram.com/rdglobal_ventures/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram aria-hidden="true"/></a>
          <a href="https://www.linkedin.com/company/rd-globalventures/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
          <a href="https://x.com/rdglobalventure" target="_blank" rel="noreferrer" aria-label="X">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.901 1.153h3.68L14.54 10.05 24 22.5h-7.406l-5.8-7.584L4.16 22.5H.478l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.29 19.154h2.039L6.486 3.23H4.298z"/></svg>
          </a>
          <a href="https://wa.me/919998817831" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <img className="social-whatsapp" src={assetPath("assets/whatsapp-icon.svg")} alt="WhatsApp chat"/>
          </a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        {exploreLinks.map(([t,u])=><Link key={u} to={u}>{t}</Link>)}
      </div>
      <div>
        <h4>Resources</h4>
        {resourceLinks.map(([t,u])=><Link key={u} to={u}>{t}</Link>)}
      </div>
      <div>
        <h4>Connect</h4>
        <a href="mailto:contact@rdglobalventures.com">contact@rdglobalventures.com</a>
        <a href="tel:+919998817831">+91 99988 17831</a>
        <a href="https://www.rdglobalventures.com">www.rdglobalventures.com</a>
        <Link to="/contact">Contact our team <MoveUpRight size={14}/></Link>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} RD Global Ventures. All rights reserved.</span>
      <span>India · UAE · Global clientele</span>
      <span><Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link> · <Link to="/disclaimer">Disclaimer</Link> · <Link to="/cookie-policy">Cookie policy</Link></span>
    </div>
  </footer>;
}

function MotionEnhancer({pathname}) {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    // Keep scroll-triggered reveal work off smaller touch devices; the content remains fully visible.
    if (reduceMotion || window.matchMedia('(max-width: 800px)').matches || !('IntersectionObserver' in window)) return;
    const selector = 'main .page-hero .container > *, main .section-pad, main section:not(.hero):not(.page-hero), main .service-card, main .industry-card, main .article-card, main .service-row, main .faq-item, main .contact-detail, main .stat-strip > div, main .section-heading, main .cta-inner > *, main .split-layout > *';
    const unique = [...new Set(document.querySelectorAll(selector))];
    const controls = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        entry.target.classList.remove('motion-reveal-pending');
        controls.push(animate(entry.target, {opacity:1,y:0,filter:'blur(0px)'}, {duration:.72,ease:[.22,1,.36,1]}));
      });
    }, {threshold:.08,rootMargin:'0px 0px -45px 0px'});
    unique.forEach((el) => { el.classList.add('motion-reveal-pending'); observer.observe(el); });
    const heroItems = [...document.querySelectorAll('main .hero-content > *')];
    heroItems.forEach((el,index) => controls.push(animate(el, {opacity:[0,1],y:[24,0],filter:['blur(6px)','blur(0px)']}, {duration:.85,delay:.12+index*.11,ease:[.22,1,.36,1]})));
    return () => { observer.disconnect(); controls.forEach((control) => control.stop()); unique.forEach((el) => el.classList.remove('motion-reveal-pending')); };
  }, [pathname,reduceMotion]);
  return null;
}

export const aeoPageAnswers = {
  '/': {
    title: 'RD Global Ventures: business, digital and technology support',
    intro: 'RD Global Ventures brings together business advisory, digital growth, technology and real estate information services for organisations exploring opportunities in India, the UAE and wider markets.',
    items: [
      ['What does RD Global Ventures help businesses with?', 'The company website describes capabilities across digital marketing and brand management, SEO, AEO and GEO, AI and digital transformation, software and technology development, business advisory, corporate management consultancy and real estate advisory.'],
      ['Who can enquire about RD Global Ventures services?', 'Startups, small and medium-sized businesses and established organisations can enquire about the services relevant to their sector, goals and operating requirements.']
    ]
  },
  '/about': {
    title: 'About RD Global Ventures',
    intro: 'RD Global Ventures positions its work around business growth, innovation and practical execution, connecting strategy, technology and advisory capabilities.',
    items: [
      ['Where does RD Global Ventures work?', 'The company communicates an India and UAE focus with global clientele. Enquiries should outline the target market and the support required so scope and availability can be discussed.'],
      ['What is the approach of RD Global Ventures?', 'The stated approach is to understand business objectives, identify relevant opportunities, define practical priorities and align suitable services or professional partners to the requirement.']
    ]
  },
  '/services': {
    title: 'Business, digital and technology services',
    intro: 'RD Global Ventures lists services spanning digital marketing, SEO, AEO and GEO, AI transformation, software development, business advisory, corporate management consultancy and real estate advisory.',
    items: [
      ['What services does RD Global Ventures provide?', 'The service portfolio includes digital marketing and brand management; SEO, AEO and GEO; AI and digital transformation; software and technology development; business advisory; corporate management consultancy; and real estate and investment advisory.'],
      ['How do I choose the right service?', 'Share your business objective, industry, target geography, current challenges and expected outcome. The appropriate scope can then be discussed before work begins.']
    ]
  },
  '/services/seo-aeo-geo': {
    title: 'SEO, AEO and GEO services',
    intro: 'RD Global Ventures describes search visibility support through technical website foundations, useful answer-led content, consistent business information and measurement of search performance.',
    items: [
      ['What is included in SEO, AEO and GEO support?', 'Work may include technical SEO reviews, search intent and keyword mapping, page structure, answer-focused content, internal linking, structured data where appropriate, business information consistency and performance measurement.'],
      ['Can an agency guarantee a Google ranking or AI recommendation?', 'No. Search engines and AI platforms control their own ranking and answer systems. Responsible optimisation improves accessibility, clarity and relevance but cannot guarantee rankings, citations or recommendations.']
    ]
  },
  '/services/digital-marketing-brand-management': {
    title: 'Digital marketing and brand management',
    intro: 'RD Global Ventures offers digital marketing and brand-management support focused on positioning, digital channels, content planning and enquiry journeys.',
    items: [
      ['What digital marketing services does RD Global Ventures provide?', 'The website describes brand strategy, social media, content planning, digital presence development and lead-generation support, alongside SEO, AEO and GEO capabilities.'],
      ['Who can benefit from digital marketing support?', 'Startups, SMEs and established organisations can explore support based on their audience, sector, target locations, current channels and measurable business objectives.']
    ]
  },
  '/services/ai-digital-transformation': {
    title: 'AI and digital transformation',
    intro: 'RD Global Ventures describes practical AI enablement, workflow automation, process improvement and system integration to help businesses assess and improve how work gets done.',
    items: [
      ['What business processes can AI automation support?', 'Depending on suitability and controls, businesses may assess enquiry routing, document handling, reporting, customer-support triage, reminders and repetitive administrative workflows.'],
      ['How should a business start an AI transformation project?', 'Begin with a clearly defined process, baseline measures, data and privacy requirements, human review points, integration needs and a limited pilot before considering wider rollout.']
    ]
  },
  '/services/software-technology-development': {
    title: 'Software and technology development',
    intro: 'RD Global Ventures describes website and digital-platform development, business systems, ERP and CRM planning, integrations and technology support.',
    items: [
      ['What software solutions can RD Global Ventures discuss?', 'Enquiries may cover business websites, web platforms, ERP or CRM workflows, integrations and tailored software requirements. Final scope depends on discovery, technical feasibility and agreed specifications.'],
      ['What should be prepared before starting software development?', 'Outline users, business workflows, required features, integrations, data access, security needs, reporting, budget range and acceptance criteria.']
    ]
  },
  '/services/business-advisory-consultancy': {
    title: 'Business advisory and consultancy',
    intro: 'RD Global Ventures describes business strategy, startup advisory, market-entry readiness, expansion planning and operating priorities.',
    items: [
      ['What does business advisory support cover?', 'A consultancy discussion can cover business objectives, operating challenges, market opportunities, growth priorities, execution planning and performance measures.'],
      ['Who should consider business consultancy?', 'Founders, startups, SMEs and established organisations can enquire when they need structured thinking around growth, market expansion or business operations.']
    ]
  },
  '/services/corporate-management-consultancy': {
    title: 'Corporate management consultancy',
    intro: 'RD Global Ventures describes management and operational support involving systems, administration, HR coordination, finance processes and management reporting.',
    items: [
      ['What areas can corporate management consultancy address?', 'Depending on the engagement, discussions may cover operating procedures, role clarity, HR and administration coordination, finance workflows, management information and review routines.'],
      ['Does RD Global Ventures replace regulated professionals?', 'No. Regulated legal, accounting and other specialist work should be handled by appropriately qualified and authorised professionals. Any coordination role should be clearly scoped.']
    ]
  },
  '/services/real-estate-investment-advisory': {
    title: 'Real estate and investment advisory',
    intro: 'RD Global Ventures describes property information and advisory support, including land-related enquiries and due-diligence preparation. Every property and transaction requires independent verification.',
    items: [
      ['What real estate requirements can I discuss with RD Global Ventures?', 'You can enquire about property buying or selling assistance, residential or commercial property requirements, industrial land information, development considerations and due-diligence coordination. Availability and scope must be confirmed.'],
      ['Are property returns or appreciation guaranteed?', 'No. Property values and investment outcomes are uncertain. Independently verify title, ownership, zoning, permitted use, approvals, access, utilities, costs and current status with qualified professionals.']
    ]
  },
  '/industries': {
    title: 'Industries served by RD Global Ventures',
    intro: 'The website identifies capabilities relevant to technology, real estate, healthcare, luxury retail, hospitality, gems and jewellery, retail and FMCG, legal and advocacy coordination, and startups.',
    items: [
      ['Which industries does RD Global Ventures work with?', 'The listed sectors include IT and software, real estate and infrastructure, healthcare and wellness, luxury retail, hospitality and tourism, gems and jewellery, retail and FMCG, legal and advocacy, and startups and emerging businesses.'],
      ['Are solutions identical for every industry?', 'No. The relevant scope should reflect the sector, operating model, customer journey, compliance needs and business objectives.']
    ]
  },
  '/dholera-sir': {
    title: 'Dholera SIR information and property enquiries',
    intro: 'RD Global Ventures provides information and enquiry support for people exploring Dholera Special Investment Region in Gujarat. Development status and individual land conditions must be checked against current official records.',
    items: [
      ['What is Dholera SIR?', 'Dholera Special Investment Region is a planned industrial and urban development region in Gujarat. For current project status, infrastructure progress, planning and approvals, consult the relevant official authorities and primary records.'],
      ['What should buyers verify before considering land in Dholera?', 'Independently check title and ownership, survey and parcel boundaries, zoning, permitted use, approvals, access, utilities, encumbrances, transaction costs and the latest official records. Do not rely on projected returns or unverified claims.']
    ]
  },
  '/dholera-times': {
    title: 'Dholera Times updates and information',
    intro: 'Dholera Times is RD Global Ventures’ editorial section for Dholera SIR news and development updates. Readers should check publication dates and original sources before making decisions.',
    items: [
      ['What information should a Dholera development update include?', 'A useful update should state its publication date, identify the original source, distinguish confirmed facts from proposals or targets and link to relevant official documentation where available.'],
      ['Can a news update confirm that a specific land parcel is suitable?', 'No. General development news does not establish title, zoning, permitted use, approvals or suitability of an individual parcel. Those require separate verification.']
    ]
  },
  '/blog': {
    title: 'Business insights and practical guides',
    intro: 'RD Global Ventures publishes articles covering business growth, digital discovery, technology, automation, operations and Dholera-related information.',
    items: [
      ['What topics are covered in the RD Global Ventures journal?', 'Topics include SEO, AEO and GEO, digital marketing, AI workflows, software and business systems, management, industry operations and property due diligence.'],
      ['How should readers use business and property articles?', 'Use articles as general information, review their dates and sources, and obtain current professional advice for decisions involving legal, financial, technical or property matters.']
    ]
  },
  '/contact': {
    title: 'Contact RD Global Ventures',
    intro: 'Businesses can contact RD Global Ventures to discuss digital growth, technology, business advisory and real estate-related requirements.',
    items: [
      ['How can I contact RD Global Ventures?', 'Email contact@rdglobalventures.com, call +91 99988 17831 or use the contact page to prepare an enquiry through WhatsApp. Review the message and send it to complete the enquiry.'],
      ['What information should I include in an enquiry?', 'Include your name, business or organisation, location, service of interest, main objective, current challenge and preferred way to be contacted. Avoid sending sensitive personal or financial information in an initial enquiry.']
    ]
  },
  '/vision': {
    title: 'RD Global Ventures vision and approach',
    intro: 'RD Global Ventures communicates a long-term approach to business growth built around sound decisions, practical innovation and connected business capabilities.',
    items: [
      ['What principles guide RD Global Ventures?', 'The website highlights practical innovation, responsible advice, transparent communication and long-term business relationships.'],
      ['How does RD Global Ventures approach business change?', 'The stated perspective is to consider people, decisions, processes and technology together, then identify practical priorities aligned with the organisation’s objectives.']
    ]
  },
  '/careers': {
    title: 'Careers and internship enquiries',
    intro: 'RD Global Ventures publishes career and internship opportunities on its careers page. Applicants should review each opening and its stated terms before applying.',
    items: [
      ['How can I apply for an opportunity at RD Global Ventures?', 'Review the current openings on the Careers page and follow the application instructions shown there. The page explains that applications are prepared through the applicant’s email application.'],
      ['Are internships a guarantee of employment?', 'The current internships are fully remote, two-month unpaid opportunities. Participants can receive a completion certificate and practical collaborative experience after fulfilling agreed responsibilities. They do not guarantee employment or placement.']
    ]
  }
};

function AEOAnswerSection({pathname}) {
  const content = aeoPageAnswers[pathname];
  if (!content) return null;
  const whatsappText = encodeURIComponent('Hello RD Global Ventures, I would like to discuss: ' + content.title);
  return <section className="section-pad muted aeo-answer-section" aria-labelledby="aeo-answer-heading">
    <div className="container">
      <div className="section-heading"><div><span className="eyebrow">HELPFUL ANSWERS · RD GLOBAL VENTURES</span><h2 id="aeo-answer-heading">{content.title}</h2><p className="lead">{content.intro}</p></div></div>
      <div className="split-layout aeo-answer-grid">
        {content.items.map(([question,answer])=><article className="aeo-answer-card" key={question}><h3>{question}</h3><p>{answer}</p></article>)}
      </div>
      <div className="editorial-note aeo-enquiry-note"><p>Have a related requirement? Share your objectives and location so the relevant scope can be discussed.</p><a className="btn btn-dark" href={'https://wa.me/919998817831?text='+whatsappText} target="_blank" rel="noreferrer">Discuss this requirement <ArrowUpRight/></a> <Link className="text-link" to="/contact">Use the contact page <ArrowUpRight/></Link></div>
    </div>
  </section>;
}

export function Layout({children}){
  const loc=useLocation();

  useEffect(()=>{
    window.scrollTo({top:0,behavior:'auto'});
    const titles={
      '/':'RD Global Ventures | Digital Growth, AI & Business Advisory',
      '/about':'About RD Global Ventures | Business Transformation',
      '/services':'Business, Digital & Technology Services | RD Global Ventures',
      '/services/seo-aeo-geo':'SEO, AEO & GEO Services in Ahmedabad | RD Global Ventures',
      '/services/digital-marketing-brand-management':'Digital Marketing & Brand Management | RD Global Ventures',
      '/services/ai-digital-transformation':'AI & Digital Transformation | RD Global Ventures',
      '/services/software-technology-development':'Software & Technology Development | RD Global Ventures',
      '/services/business-advisory-consultancy':'Business Advisory & Consultancy | RD Global Ventures',
      '/services/corporate-management-consultancy':'Corporate Management Consultancy | RD Global Ventures',
      '/services/real-estate-investment-advisory':'Real Estate & Investment Advisory | RD Global Ventures',
      '/industries':'Industries We Serve | RD Global Ventures',
      '/vision':'Our Vision | RD Global Ventures',
      '/careers':'Careers | RD Global Ventures',
      '/dholera-sir':'Dholera SIR | Property & Land Advisory | RD Global Ventures',
      '/dholera-times':'Dholera Times | News & Development Updates',
      '/blog':'Business Insights & Articles | RD Global Ventures',
      '/faqs':'Frequently Asked Questions | RD Global Ventures',
      '/contact':'Contact RD Global Ventures'
    };
    const descriptions={
      '/':'Ahmedabad-based RD Global Ventures helps businesses with digital marketing, SEO, AEO, GEO, AI automation and business advisory across India and the UAE.',
      '/about':'Based in Ahmedabad, Gujarat, RD Global Ventures supports organisations across India, the UAE and wider markets with business, digital and technology advisory.',
      '/services':'Explore digital marketing, SEO, AEO, GEO, AI automation, software development and business consultancy from Ahmedabad for India and UAE markets.',
      '/services/seo-aeo-geo':'SEO, Answer Engine Optimisation and Generative Engine Optimisation services from Ahmedabad for businesses targeting customers across India and the UAE.',
      '/services/digital-marketing-brand-management':'Brand strategy, digital marketing, social media planning, content systems and measurable lead-generation journeys for growing businesses.',
      '/services/ai-digital-transformation':'Practical AI enablement, workflow automation, process improvement, system integration and responsible digital transformation.',
      '/services/software-technology-development':'Website development, custom web platforms, ERP and CRM workflows, system integrations, testing and technical handover.',
      '/services/business-advisory-consultancy':'Business strategy, startup advisory, market-entry readiness, expansion planning, operating models and execution roadmaps.',
      '/services/corporate-management-consultancy':'Management systems, HR and administration coordination, finance processes, SOPs and management information reporting.',
      '/services/real-estate-investment-advisory':'Property research, land due-diligence coordination, transaction readiness and Dholera SIR property information support.',
      '/dholera-sir':'Information and property advisory perspectives for people exploring Dholera Special Investment Region in Gujarat.',
      '/dholera-times':'News, infrastructure updates, project milestones and information from Dholera SIR, Gujarat.',
      '/blog':'Practical insights on business growth, technology, digital discovery and emerging opportunities.',
      '/faqs':'Answers about RD Global Ventures services, industries, Dholera SIR and enquiries.'
    };
    document.title=titles[loc.pathname]||'RD Global Ventures | Business Growth & Advisory';
    let desc=document.querySelector('meta[name="description"]');
    if(!desc){
      desc=document.createElement('meta');
      desc.name='description';
      document.head.appendChild(desc);
    }
    desc.content=descriptions[loc.pathname]||'Connect with RD Global Ventures for business, technology and advisory enquiries.';
    let canonical=document.querySelector('link[rel="canonical"]');
    if(!canonical){
      canonical=document.createElement('link');
      canonical.rel='canonical';
      document.head.appendChild(canonical);
    }
    const canonicalPath=loc.pathname==='/'?'/':(loc.pathname.endsWith('/')?loc.pathname:loc.pathname+'/');
    canonical.href='https://www.rdglobalventures.com'+canonicalPath;
  },[loc.pathname]);

  return <>
    <Header/>
    <MotionEnhancer pathname={loc.pathname}/>
    <AnimatePresence mode="wait">
      <motion.main key={loc.pathname} initial={{opacity:0,y:18,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-12,filter:'blur(3px)'}} transition={{duration:.42,ease:[.22,1,.36,1]}}>
        {children}
        <AEOAnswerSection pathname={loc.pathname}/>
      </motion.main>
    </AnimatePresence>
    <Footer/>
    <a className="whatsapp-float" href="https://wa.me/919998817831" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <img src={assetPath("assets/whatsapp-icon.svg")} alt="WhatsApp chat"/>
    </a>
  </>;
}

export function Reveal({children,className='',delay=0}){
  return <motion.div className={className} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>
    {children}
  </motion.div>;
}

export function PremiumScene({variant="hero"}) {
  const reduceMotion=useReducedMotion();
  const [isMobile,setIsMobile]=useState(false);
  const sceneRef=useRef(null);
  useEffect(()=>{
    const media=window.matchMedia('(max-width: 800px)');
    const update=()=>setIsMobile(media.matches);
    update();
    media.addEventListener('change',update);
    return()=>media.removeEventListener('change',update);
  },[]);
  const shouldAnimate=!reduceMotion&&!isMobile;
  const px=useMotionValue(0);
  const py=useMotionValue(0);
  const sx=useSpring(px,{stiffness:90,damping:22,mass:.7});
  const sy=useSpring(py,{stiffness:90,damping:22,mass:.7});
  const rotateY=useTransform(sx,[-1,1],[-13,13]);
  const rotateX=useTransform(sy,[-1,1],[10,-10]);
  useEffect(()=>{
    if(!shouldAnimate||!sceneRef.current) return;
    const surface=sceneRef.current.parentElement;
    if(!surface) return;
    const onMove=(event)=>{
      const rect=surface.getBoundingClientRect();
      px.set(((event.clientX-rect.left)/rect.width-.5)*2);
      py.set(((event.clientY-rect.top)/rect.height-.5)*2);
    };
    const reset=()=>{px.set(0);py.set(0)};
    surface.addEventListener('pointermove',onMove,{passive:true});
    surface.addEventListener('pointerleave',reset,{passive:true});
    return()=>{surface.removeEventListener('pointermove',onMove);surface.removeEventListener('pointerleave',reset)};
  },[shouldAnimate,px,py]);
  return <div ref={sceneRef} className={`premium-scene premium-scene-${variant}`} aria-hidden="true">
    <motion.div className="premium-scene-orbit" style={shouldAnimate?{rotateX,rotateY}:{}} animate={shouldAnimate?{rotateZ:[0,360]}:{}} transition={{rotateZ:{duration:64,repeat:Infinity,ease:"linear"}}}>
      <motion.svg viewBox="0 0 600 600" className="premium-orbit-svg" initial={false}>
        <motion.circle cx="300" cy="300" r="238" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 12" initial={false} animate={shouldAnimate?{pathLength:1,opacity:.7}:{pathLength:1,opacity:.45}} transition={{duration:2.4,ease:[.22,1,.36,1]}}/>
        <motion.circle cx="300" cy="300" r="184" fill="none" stroke="currentColor" strokeWidth="1.2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:3,delay:.2,ease:"easeInOut"}}/>
        <motion.circle cx="300" cy="300" r="118" fill="none" stroke="currentColor" strokeWidth="1" opacity=".55" initial={{scale:.7,opacity:0}} animate={{scale:[.7,1,1],opacity:[0,.7,.45]}} transition={{duration:2.2,ease:"easeOut"}}/>
        <motion.path d="M300 38V562 M38 300H562 M115 115L485 485 M485 115L115 485" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.6,delay:.35,ease:"easeInOut"}}/>
        <motion.circle cx="300" cy="300" r="8" fill="currentColor" animate={{scale:[1,1.45,1],opacity:[.65,1,.65]}} transition={{duration:3.8,repeat:Infinity,ease:"easeInOut"}}/>
      </motion.svg>
      <motion.span className="premium-orbit-node node-one" animate={reduceMotion?{}:{rotateZ:-360}} transition={{duration:64,repeat:Infinity,ease:"linear"}}/>
      <motion.span className="premium-orbit-node node-two" animate={reduceMotion?{}:{rotateZ:-360}} transition={{duration:48,repeat:Infinity,ease:"linear"}}/>
    </motion.div>
    <motion.div className="premium-scene-glow" animate={reduceMotion?{}:{scale:[.92,1.08,.92],opacity:[.22,.42,.22]}} transition={{duration:9,repeat:Infinity,ease:"easeInOut"}}/>
  </div>;
}

export function PageHero({eyebrow,title,desc,image,watermark=false}){
  return <section className={`page-hero${watermark?" page-hero-watermarked":""}`} style={image?{backgroundImage:`linear-gradient(90deg,rgba(9,20,30,.92),rgba(9,20,30,.38)),url(${image})`}:{}}><PremiumScene variant="page"/>
    <div className="container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {desc&&<p>{desc}</p>}
    </div>
    {watermark&&<img className="page-hero-watermark" src="/assets/rdgv-footer-logo-white.png" alt="RD Global Ventures logo watermark"/>}
  </section>;
}
