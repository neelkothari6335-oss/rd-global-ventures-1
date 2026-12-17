import React,{useEffect,useState,useRef}from'react';
import{Link,useLocation}from'react-router-dom';
import{ArrowUpRight,Menu,X,Instagram,Linkedin,MoveUpRight}from'lucide-react';
import{motion,AnimatePresence,animate,useReducedMotion,useMotionValue,useSpring,useTransform,useScroll}from'framer-motion';
import * as THREE from 'three';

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
  const hostRef=useRef(null);
  const reduceMotion=useReducedMotion();
  useEffect(()=>{
    const host=hostRef.current;
    if(!host) return;
    let renderer,frame=0,observer,disposed=false;
    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2(0x071522,.035);
    const camera=new THREE.PerspectiveCamera(42,1,.1,100);
    camera.position.set(0,.2,10);
    const world=new THREE.Group();
    scene.add(world);
    const gold=new THREE.MeshStandardMaterial({color:0xc7a66a,metalness:.92,roughness:.22,emissive:0x6b4516,emissiveIntensity:.45});
    const paleGold=new THREE.MeshStandardMaterial({color:0xf2d7a0,metalness:.78,roughness:.18,emissive:0x9b6c2b,emissiveIntensity:.75});
    const glass=new THREE.MeshPhysicalMaterial({color:0x163a50,metalness:.35,roughness:.12,transparent:true,opacity:.32,transmission:.25,thickness:.8,clearcoat:1});
    const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.02,4),glass);
    world.add(core);
    const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(.66,3),new THREE.MeshStandardMaterial({color:0x1a4056,metalness:.8,roughness:.2,emissive:0x102d45,emissiveIntensity:1.2,wireframe:true}));
    world.add(inner);
    const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.22,2),new THREE.MeshBasicMaterial({color:0xd9b878,wireframe:true,transparent:true,opacity:.24}));
    world.add(wire);
    const rings=[];
    [[1.8,.012,0,0,.22],[2.25,.009,.7,.35,-.42],[2.75,.006,1.2,-.5,.16],[3.25,.004,.2,1.1,.62]].forEach(([radius,tube,rx,ry,rz],i)=>{
      const mesh=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,12,220),i%2?paleGold:gold);
      mesh.rotation.set(rx,ry,rz);world.add(mesh);rings.push(mesh);
      const orbit=new THREE.Mesh(new THREE.SphereGeometry(i===0?.075:.045,20,20),paleGold);
      const pivot=new THREE.Group();pivot.rotation.set(rx,ry,rz);pivot.add(orbit);world.add(pivot);rings.push(pivot);
    });
    const halo=new THREE.Mesh(new THREE.TorusGeometry(3.65,.018,8,240),new THREE.MeshBasicMaterial({color:0x8f744a,transparent:true,opacity:.42}));
    halo.rotation.set(1.08,.2,.3);world.add(halo);
    const starsCount=1900,positions=new Float32Array(starsCount*3),sizes=new Float32Array(starsCount);
    for(let i=0;i<starsCount;i++){
      const radius=3.5+Math.random()*11,theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1);
      positions[i*3]=radius*Math.sin(phi)*Math.cos(theta);
      positions[i*3+1]=radius*Math.sin(phi)*Math.sin(theta);
      positions[i*3+2]=radius*Math.cos(phi);
      sizes[i]=.4+Math.random()*1.8;
    }
    const starGeo=new THREE.BufferGeometry();
    starGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
    starGeo.setAttribute('size',new THREE.BufferAttribute(sizes,1));
    const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xd7bd8b,size:.027,transparent:true,opacity:.8,sizeAttenuation:true,blending:THREE.AdditiveBlending,depthWrite:false}));
    scene.add(stars);
    const dustCount=850,dustPositions=new Float32Array(dustCount*3);
    for(let i=0;i<dustCount;i++){dustPositions[i*3]=(Math.random()-.5)*13;dustPositions[i*3+1]=(Math.random()-.5)*8;dustPositions[i*3+2]=(Math.random()-.5)*7;}
    const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPositions,3));
    const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xf4d9a2,size:.018,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
    scene.add(dust);
    const grid=new THREE.GridHelper(22,44,0x8b7149,0x234052);
    grid.position.y=-3.35;grid.material.transparent=true;grid.material.opacity=.18;scene.add(grid);
    const ambient=new THREE.AmbientLight(0x9ab4c6,.9);scene.add(ambient);
    const key=new THREE.PointLight(0xe4bd78,85,18);key.position.set(3,3,5);scene.add(key);
    const blue=new THREE.PointLight(0x28658b,65,16);blue.position.set(-4,-1,2);scene.add(blue);
    const rim=new THREE.PointLight(0xd9a95e,45,14);rim.position.set(0,4,-4);scene.add(rim);
    let targetX=0,targetY=0,pointerX=0,pointerY=0;
    const onMove=(e)=>{const r=host.getBoundingClientRect();targetX=((e.clientX-r.left)/r.width-.5)*.6;targetY=((e.clientY-r.top)/r.height-.5)*.4;};
    const onLeave=()=>{targetX=0;targetY=0;};
    host.addEventListener('pointermove',onMove,{passive:true});host.addEventListener('pointerleave',onLeave,{passive:true});
    const resize=()=>{
      if(!renderer)return;
      const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
    };
    try{
      renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
      renderer.setSize(Math.max(1,host.clientWidth),Math.max(1,host.clientHeight),false);
      renderer.outputColorSpace=THREE.SRGBColorSpace;
      renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
      renderer.domElement.className='vfx-webgl-canvas';renderer.domElement.setAttribute('aria-hidden','true');
      host.appendChild(renderer.domElement);
    }catch(error){host.classList.add('vfx-fallback');}
    window.addEventListener('resize',resize,{passive:true});resize();
    let visible=true;
    if('IntersectionObserver'in window){observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});observer.observe(host);}
    const clock=new THREE.Clock();
    const render=()=>{
      if(disposed)return;
      frame=requestAnimationFrame(render);
      if(!renderer||!visible)return;
      const t=clock.getElapsedTime();
      pointerX+=(targetX-pointerX)*.035;pointerY+=(targetY-pointerY)*.035;
      world.rotation.y=pointerX+Math.sin(t*.16)*.13;
      world.rotation.x=pointerY+Math.cos(t*.13)*.08;
      world.rotation.z=Math.sin(t*.11)*.045;
      core.rotation.y=t*.11;core.rotation.x=t*.07;
      inner.rotation.y=-t*.19;inner.rotation.z=t*.12;
      wire.rotation.y=t*-.055;wire.rotation.x=t*.035;
      rings.forEach((item,i)=>{if(item.isGroup){item.rotation.y+=.002+(i*.00015);}else item.rotation.z+=.0008+(i*.0002);});
      halo.rotation.z=t*.035;
      stars.rotation.y=t*.006;dust.rotation.y=-t*.009;dust.rotation.x=Math.sin(t*.08)*.06;
      camera.position.x=pointerX*.75;camera.position.y=.2-pointerY*.55;camera.lookAt(0,0,0);
      if(!reduceMotion){key.intensity=78+Math.sin(t*1.4)*12;blue.intensity=58+Math.cos(t*.9)*9;}
      renderer.render(scene,camera);
      if(reduceMotion)cancelAnimationFrame(frame);
    };
    if(renderer){if(reduceMotion)renderer.render(scene,camera);else render();}
    return()=>{
      disposed=true;cancelAnimationFrame(frame);observer?.disconnect();
      window.removeEventListener('resize',resize);
      host.removeEventListener('pointermove',onMove);host.removeEventListener('pointerleave',onLeave);
      scene.traverse(o=>{o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});
      renderer?.dispose();if(renderer?.domElement.parentNode===host)host.removeChild(renderer.domElement);
    };
  },[reduceMotion,variant]);
  return <div ref={hostRef} className={`premium-scene premium-scene-${variant} vfx-stage`} aria-hidden="true">
    <div className="vfx-vignette"/><div className="vfx-scanlines"/><div className="vfx-light-leak"/>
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
