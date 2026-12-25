import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Download, Shield, Activity, Fingerprint, Network, MapPin, Phone, ExternalLink } from 'lucide-react';
import { gsap } from '../lib/scroll';
import { profile, projects, skillCategories, experience, certifications, education, languages } from '../data/portfolio';
import './editorial.css';

const nav = [{ label:'About', id:'about' },{ label:'Expertise', id:'expertise' },{ label:'Selected Work', id:'work' },{ label:'Experience', id:'experience' },{ label:'Contact', id:'contact' }];
const icons = [Activity, Shield, Fingerprint, Network, Shield, Activity];

function ProjectArtwork({ index }: { index:number }) {
  if(index===0) return <div className="ep-art ep-art--sentinel" aria-hidden="true"><div className="ep-art-laptop"><div className="ep-art-screen"><Shield size={58}/><span>ENDPOINT SECURITY</span><b>MONITORING LAB</b></div><div className="ep-art-base"/></div><div className="ep-art-sweep"/></div>;
  return <div className="ep-art ep-art--sigma" aria-hidden="true"><div className="ep-sigma-orbit"/><div className="ep-sigma-cube"><Network size={54}/></div><div className="ep-sigma-ring"/></div>;
}

function HeroVisual({ src }: { src:string }) {
  return <div className="ep-hero-visual">
    {src ? <img className="ep-hero-photo" src={src} alt="Illustrative cybersecurity analyst workspace artwork" /> : <div className="ep-hero-photo-fallback"><Shield size={70}/><span>SECURITY OPERATIONS</span></div>}
    <span className="ep-photo-caption">ILLUSTRATIVE PORTFOLIO ARTWORK</span>
  </div>;
}

async function downloadResume() {
  const response = await fetch('/resume.pdf.b64');
  if(!response.ok) throw new Error('Résumé file is not available.');
  const encoded = (await response.text()).trim();
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i);
  const blob = new Blob([bytes],{type:'application/pdf'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sandhya-Rani-Guntuku-Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function Header() {
  return <header className="ep-header"><a className="ep-brand" href="#top" aria-label="Back to top">SRG<span>.</span></a><nav aria-label="Main navigation">{nav.map(n=><a key={n.id} href={'#'+n.id}>{n.label}</a>)}</nav><button className="ep-resume" onClick={()=>void downloadResume()}><Download size={15}/> Résumé</button></header>;
}

export default function EditorialPortfolio() {
  const [heroSrc,setHeroSrc] = useState('');
  const hero = useRef<HTMLElement>(null);
  const heroText = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  useEffect(()=>{fetch('/hero-image.webp.b64').then(r=>r.ok?r.text():'').then(v=>{if(v)setHeroSrc('data:image/webp;base64,'+v.trim());}).catch(()=>{});},[]);
  useEffect(()=>{
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce || !hero.current || !heroText.current || !visual.current) return;
    const ctx = gsap.context(()=>{
      gsap.timeline({scrollTrigger:{trigger:hero.current,start:'top top',end:'+=95%',scrub:0.8,pin:true,anticipatePin:1}})
        .to(heroText.current,{opacity:0,y:-38,ease:'none'},0)
        .to(visual.current,{scale:1.12,xPercent:-2,yPercent:3,ease:'none'},0);
    },hero);
    return ()=>ctx.revert();
  },[]);

  return <div className="ep-site" id="top">
    <Header/>
    <main>
      <section className="ep-hero" ref={hero} aria-label="Introduction">
        <div className="ep-hero-copy" ref={heroText}>
          <p className="ep-kicker">CYBERSECURITY / SECURITY OPERATIONS <span/></p>
          <h1>Investigate.<br/>Understand.<br/><em>Secure.</em></h1>
          <p className="ep-name">{profile.name}</p>
          <p className="ep-role">SOC Analyst <i/><MapPin size={15}/> {profile.location}</p>
          <p className="ep-availability">{profile.availability}</p>
          <a className="ep-scroll" href="#about"><span className="ep-scroll-icon"><ArrowDown size={15}/></span> SCROLL TO EXPLORE</a>
          <p className="ep-handnote">Evidence before<br/>assumptions.</p>
        </div>
        <div className="ep-hero-art-wrap" ref={visual}><HeroVisual src={heroSrc}/></div>
        <div className="ep-hero-index">CYBERSECURITY &amp; SOC ANALYST <span>01 — 05</span></div>
      </section>

      <section className="ep-overview-grid">
        <article className="ep-overview-about" id="about">
          <p className="ep-section-no">01. <span/></p>
          <h2>Security is a process<br/>of asking <em>better</em><br/>questions.</h2>
          <p>I'm {profile.name} — a cybersecurity and SOC Analyst focused on threat detection, incident response, vulnerability remediation and security operations.</p>
          <a className="ep-text-link" href="#experience">More about me <ArrowUpRight size={15}/></a>
          <div className="ep-about-art"><div className="ep-about-monogram">SRG<span>.</span></div><div className="ep-about-red-block"/></div>
        </article>
        <section className="ep-overview-work" id="work">
          <div className="ep-overview-heading"><p>SELECTED WORK <span/></p><a href="#all-projects">View all projects <ArrowUpRight size={14}/></a></div>
          <div className="ep-mini-projects">{projects.map((p,i)=><article className="ep-mini-project" key={p.id}><a href={p.dashboardUrl||p.github} target="_blank" rel="noreferrer" aria-label={'Open '+p.title}><ProjectArtwork index={i}/></a><h3>{p.title}</h3><p>{p.kind}</p><a className="ep-mini-arrow" href={p.dashboardUrl||p.github} target="_blank" rel="noreferrer"><ArrowUpRight size={18}/></a></article>)}</div>
        </section>
        <aside className="ep-overview-journey">
          <div className="ep-overview-heading"><p>MY JOURNEY <span/></p></div>
          <ol>{experience.map((item,i)=><li key={item.company+item.role}><i/><b>{item.role}</b><small>{item.period}</small></li>)}</ol>
          <p className="ep-journey-note">Nearly 2 years of SOC experience</p>
        </aside>
      </section>

      <section className="ep-expertise" id="expertise">
        <div className="ep-section-head"><div><p className="ep-section-no">02. <span/></p><h2>Tools, thinking<br/>&amp; <em>technique.</em></h2></div><p className="ep-section-aside">Core capabilities and technologies from the résumé. Familiarity and awareness areas are identified separately in the labels.</p></div>
        <div className="ep-skill-grid">{skillCategories.map((group,i)=>{const Icon=icons[i]||Shield;return <article className="ep-skill" key={group.id}><div className="ep-skill-top"><span>{group.index}</span><Icon size={22}/></div><h3>{group.title}</h3><p>{group.blurb}</p><ul>{group.skills.map(s=><li key={s}>{s}</li>)}</ul></article>})}</div>
      </section>

      <section className="ep-work-detail" id="all-projects">
        <div className="ep-section-head"><div><p className="ep-section-no">03. <span/></p><h2>Selected <em>work.</em></h2></div><p className="ep-section-aside">Independent technical projects. Metrics below are project validation results, not production SOC performance metrics.</p></div>
        <div className="ep-project-list">{projects.map((p,i)=><article className="ep-project" key={p.id}><a className="ep-project-art-link" href={p.dashboardUrl||p.github} target="_blank" rel="noreferrer" aria-label={'Open '+p.title}><ProjectArtwork index={i}/><span className="ep-art-open"><ArrowUpRight size={18}/></span></a><div className="ep-project-copy"><p className="ep-project-meta">0{i+1} / {p.kind} <span>{p.year}</span></p><h3>{p.title}</h3><p className="ep-project-summary">{p.summary}</p><div className="ep-project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="ep-project-metrics">{p.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><div className="ep-project-actions"><a href={p.dashboardUrl||p.github} target="_blank" rel="noreferrer">Open project <ExternalLink size={13}/></a>{p.github&&<a href={p.github} target="_blank" rel="noreferrer"><Github size={14}/> Source code</a>}</div></div></article>)}</div>
      </section>

      <section className="ep-experience" id="experience">
        <div className="ep-experience-intro"><p className="ep-section-no">04. <span/></p><h2>Professional<br/><em>experience.</em></h2><p className="ep-section-aside">Security operations, technical support and trust-and-safety experience, in résumé order.</p><p className="ep-availability-note">{profile.availability}</p></div>
        <div className="ep-timeline">{experience.map((item,i)=><article key={item.company+item.role}><div className="ep-timeline-index">0{i+1}</div><div className="ep-timeline-main"><p className="ep-company">{item.company} <span>{item.tag}</span></p><h3>{item.role}</h3><p className="ep-period">{item.period}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></article>)}</div>
      </section>

      <section className="ep-credentials">
        <div className="ep-credential-column"><p className="ep-section-no">05. <span/></p><h2>Credentials &amp;<br/><em>education.</em></h2><h3>Certifications &amp; training</h3><ul className="ep-cert-list">{certifications.map(c=><li key={c.name}><span>{c.name}</span><small>{c.detail}</small><b className={c.status==='In progress'?'ep-inprogress':''}>{c.status}</b></li>)}</ul></div>
        <div className="ep-education-column"><h3>Education</h3><h4>{education.degree}</h4><p>{education.institution}</p><div className="ep-education-meta"><span>{education.year}</span><strong>{education.result}</strong></div><h3>Languages</h3><div className="ep-language-list">{languages.map(l=><span key={l}>{l}</span>)}</div></div>
      </section>

      <section className="ep-contact" id="contact"><p className="ep-section-no">06. <span/></p><h2>Let's build<br/>something <em>secure.</em></h2><p className="ep-contact-lead">For cybersecurity opportunities, project discussions and professional connections.</p><a className="ep-email" href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight size={22}/></a><div className="ep-contact-links"><a href={'tel:'+profile.phone.replaceAll(' ','')}><Phone size={16}/> {profile.phone}</a><a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={'mailto:'+profile.email}><Mail size={16}/> Email</a><button onClick={()=>void downloadResume()}><Download size={16}/> Download résumé</button></div><footer><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED FOR CLARITY. BUILT FOR SECURITY.</span></footer></section>
    </main>
  </div>;
}
