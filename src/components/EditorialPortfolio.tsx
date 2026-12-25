import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Download, Shield, Activity, Fingerprint, Network } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { profile, projects, skillCategories } from '../data/portfolio';
import './editorial.css';

const nav = [{ label: 'About', id: 'about' }, { label: 'Expertise', id: 'expertise' }, { label: 'Selected work', id: 'work' }, { label: 'Experience', id: 'experience' }, { label: 'Contact', id: 'contact' }];
const icons = [Activity, Shield, Fingerprint, Network];

function ProjectArtwork({ index }: { index: number }) {
  if (index === 0) return <div className="ep-art ep-art--sentinel" aria-hidden="true"><div className="ep-terminal"><div className="ep-terminal-top"><i/><i/><i/><span>sentinelops / event monitor</span></div><div className="ep-terminal-body"><div className="ep-side-lines"><b/><b/><b/><b/><b/></div><div className="ep-chart"><span>EVENT TELEMETRY</span><div className="ep-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="ep-alert-row"><b>ALERT</b><span>SSH authentication anomaly</span><em>REVIEW</em></div><div className="ep-alert-row"><b>INFO</b><span>Host event normalized</span><em>LOGGED</em></div></div></div></div><div className="ep-orbit-shield"><Shield size={42}/></div></div>;
  return <div className="ep-art ep-art--sigma" aria-hidden="true"><div className="ep-code-window"><div className="ep-code-top"><i/><i/><i/><span>detections / suspicious-auth.yml</span></div><div className="ep-code-lines"><b>title: Suspicious Authentication Pattern</b><span>logsource:</span><span>  product: linux</span><span>detection:</span><span>  selection:</span><span>    event.action: failed_login</span><span>  condition: selection</span><em>✓  VALIDATION PASSED</em></div></div><div className="ep-orbit-cube"><Network size={40}/></div></div>;
}

function HeroVisual() {
  return <div className="ep-hero-visual" aria-label="Illustrative security operations workspace">
    <div className="ep-visual-glow"/>
    <div className="ep-world-map"><span/><span/><span/><span/><span/></div>
    <div className="ep-monitor"><div className="ep-monitor-bar"><i/><i/><i/><span>SECURITY OPERATIONS / OVERVIEW</span></div><div className="ep-monitor-content"><div className="ep-monitor-stat"><small>EVENTS REVIEWED</small><strong>LIVE</strong><i/></div><div className="ep-monitor-stat"><small>DETECTION RULES</small><strong>TESTED</strong><i/></div><div className="ep-monitor-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="ep-monitor-feed"><span>AUTH EVENT NORMALIZED</span><b>INVESTIGATION READY</b></div></div></div>
    <div className="ep-visual-caption">ILLUSTRATIVE SECURITY WORKSPACE · NOT LIVE TELEMETRY</div>
  </div>;
}

function Header() {
  return <header className="ep-header"><a className="ep-brand" href="#top" aria-label="Back to top">SRG<span>.</span></a><nav aria-label="Main navigation">{nav.map(n=><a key={n.id} href={'#'+n.id}>{n.label}</a>)}</nav><a className="ep-resume" href={profile.resume} download><Download size={15}/> Résumé</a></header>;
}

export default function EditorialPortfolio() {
  const hero = useRef<HTMLElement>(null);
  const heroText = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !hero.current || !heroText.current || !visual.current) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: hero.current, start: 'top top', end: '+=115%', scrub: 0.8, pin: true, anticipatePin: 1 } })
        .to(heroText.current, { opacity: 0, y: -55, ease: 'none' }, 0)
        .to(visual.current, { scale: 1.23, xPercent: -4, yPercent: 5, ease: 'none' }, 0);
    }, hero);
    return () => ctx.revert();
  }, []);

  return <div className="ep-site" id="top">
    <Header/>
    <main>
      <section className="ep-hero" ref={hero} aria-label="Introduction">
        <div className="ep-hero-copy" ref={heroText}>
          <p className="ep-kicker">CYBERSECURITY <span/> SECURITY OPERATIONS</p>
          <h1>Investigate.<br/>Understand.<br/><em>Secure.</em></h1>
          <p className="ep-name">{profile.name}</p>
          <p className="ep-role">SOC Analyst <i/> {profile.location}</p>
          <a className="ep-scroll" href="#about"><span className="ep-scroll-icon"><ArrowDown size={15}/></span> Scroll to explore</a>
          <p className="ep-handnote">Evidence before<br/>assumptions.</p>
        </div>
        <div className="ep-hero-art-wrap" ref={visual}><HeroVisual/></div>
        <div className="ep-hero-index">01 — 05 <span>SCROLL TO ENTER</span></div>
      </section>

      <section className="ep-intro" id="about">
        <div className="ep-intro-copy"><p className="ep-section-no">01. <span/></p><h2>Security is a process<br/>of asking <em>better</em><br/>questions.</h2><p>I'm {profile.name} — a cybersecurity professional focused on threat detection, incident response and security operations. I approach investigations by understanding the signal, validating context and preserving evidence.</p><a className="ep-text-link" href="#expertise">Explore my approach <ArrowDownRight size={15}/></a></div>
        <div className="ep-intro-side"><div className="ep-monogram">SRG<span>.</span></div><p>THREAT DETECTION<br/>INCIDENT RESPONSE<br/>SECURITY OPERATIONS</p></div>
      </section>

      <section className="ep-expertise" id="expertise">
        <div className="ep-section-head"><div><p className="ep-section-no">02. <span/></p><h2>Tools, thinking<br/> &amp; <em>technique.</em></h2></div><p className="ep-section-aside">A practical toolkit across security monitoring, detection engineering and defensive automation.</p></div>
        <div className="ep-skill-grid">{skillCategories.map((group,i)=>{const Icon=icons[i]||Shield;return <article className="ep-skill" key={group.id}><div className="ep-skill-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{group.title}</h3><p>{group.blurb}</p><ul>{group.skills.map(s=><li key={s}>{s}</li>)}</ul></article>})}</div>
      </section>

      <section className="ep-work" id="work">
        <div className="ep-section-head ep-work-head"><div><p className="ep-section-no">03. <span/></p><h2>Selected <em>work.</em></h2></div><p className="ep-section-aside">Independent defensive-security projects. Each project has its own codebase, scope and operating boundaries.</p></div>
        <div className="ep-project-list">{projects.map((p,i)=><article className="ep-project" key={p.id}><a className="ep-project-art-link" href={p.dashboardUrl||p.github} target="_blank" rel="noreferrer" aria-label={'Open '+p.title}><ProjectArtwork index={i}/><span className="ep-art-open"><ArrowUpRight size={18}/></span></a><div className="ep-project-copy"><p className="ep-project-meta">0{i+1} / {p.kind} <span>{p.year}</span></p><h3>{p.title}</h3><p className="ep-project-summary">{p.summary}</p><div className="ep-project-metrics">{p.metrics.slice(0,3).map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><div className="ep-project-actions">{p.dashboardUrl&&<a href={p.dashboardUrl} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={14}/></a>}{p.github&&<a href={p.github} target="_blank" rel="noreferrer"><Github size={14}/> Source code <ArrowUpRight size={14}/></a>}</div></div></article>)}</div>
        <p className="ep-footnote">Project test results and local fixtures are engineering checks, not production SOC performance metrics.</p>
      </section>

      <section className="ep-experience" id="experience">
        <div><p className="ep-section-no">04. <span/></p><h2>My <em>journey.</em></h2><p className="ep-section-aside">A continuing practice of learning, building and improving defensive security workflows.</p></div>
        <div className="ep-timeline"><article><span>01</span><div><h3>Security operations</h3><p>Alert review, event analysis, incident documentation and escalation within a structured operations environment.</p></div><b>PROFESSIONAL FOCUS</b></article><article><span>02</span><div><h3>Detection engineering</h3><p>Building and validating rule logic, testing expected matches and documenting query-generation boundaries.</p></div><b>PROJECT PRACTICE</b></article><article><span>03</span><div><h3>Continuous learning</h3><p>Developing practical capability across endpoint telemetry, threat intelligence and defensive automation.</p></div><b>IN PROGRESS</b></article></div>
      </section>

      <section className="ep-contact" id="contact"><p className="ep-section-no">05. <span/></p><h2>Let's build<br/>something <em>secure.</em></h2><p className="ep-contact-lead">For cybersecurity opportunities, project discussions and professional connections.</p><a className="ep-email" href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight size={22}/></a><div className="ep-contact-links"><a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={'mailto:'+profile.email}><Mail size={16}/> Email</a><a href={profile.resume} download><Download size={16}/> Download résumé</a></div><footer><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED FOR CLARITY. BUILT FOR SECURITY.</span></footer></section>
    </main>
  </div>;
}
