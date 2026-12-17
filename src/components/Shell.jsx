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
        <Link to="/contact">Contact our team <MoveUpRight size={14}/></Link>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} RD Global Ventures. All rights reserved.</span>
      <span>India · UAE · Global clientele</span>
      <span><Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link></span>
    </div>
  </footer>;
}

function MotionEnhancer({pathname}) {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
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
export function Layout({children}){
  const loc=useLocation();

  useEffect(()=>{
    window.scrollTo({top:0,behavior:'auto'});
    const titles={
      '/':'RD Global Ventures | Strategy, Innovation & Growth',
      '/about':'About RD Global Ventures | Business Transformation',
      '/services':'Business, Digital & Technology Services | RD Global Ventures',
      '/services/seo-aeo-geo':'SEO, AEO & GEO Services | RD Global Ventures',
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
      '/':'RD Global Ventures brings business strategy, digital innovation, technology and advisory capabilities together to help organisations establish, transform and scale.',
      '/services':'Explore digital marketing, SEO, AEO, GEO, AI, software development, business consultancy and real estate advisory services.',
      '/services/seo-aeo-geo':'Technical website improvements, answer-focused content and clear business information for search and AI discovery experiences.',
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
    canonical.href='https://www.rdglobalventures.com'+(loc.pathname==='/'?'/':loc.pathname);
  },[loc.pathname]);

  return <>
    <Header/>
    <MotionEnhancer pathname={loc.pathname}/>
    <AnimatePresence mode="wait">
      <motion.main key={loc.pathname} initial={{opacity:0,y:18,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-12,filter:'blur(3px)'}} transition={{duration:.42,ease:[.22,1,.36,1]}}>
        {children}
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
  const sceneRef=useRef(null);
  const px=useMotionValue(0);
  const py=useMotionValue(0);
  const sx=useSpring(px,{stiffness:90,damping:22,mass:.7});
  const sy=useSpring(py,{stiffness:90,damping:22,mass:.7});
  const rotateY=useTransform(sx,[-1,1],[-13,13]);
  const rotateX=useTransform(sy,[-1,1],[10,-10]);
  useEffect(()=>{
    if(reduceMotion||!sceneRef.current) return;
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
  },[reduceMotion,px,py]);
  return <div ref={sceneRef} className={`premium-scene premium-scene-${variant}`} aria-hidden="true">
    <motion.div className="premium-scene-orbit" style={reduceMotion?{}:{rotateX,rotateY}} animate={reduceMotion?{}:{rotateZ:[0,360]}} transition={{rotateZ:{duration:64,repeat:Infinity,ease:"linear"}}}>
      <motion.svg viewBox="0 0 600 600" className="premium-orbit-svg" initial={false}>
        <motion.circle cx="300" cy="300" r="238" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 12" initial={{pathLength:0,opacity:.2}} animate={{pathLength:1,opacity:.7}} transition={{duration:2.4,ease:[.22,1,.36,1]}}/>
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
