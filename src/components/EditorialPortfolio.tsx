import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download, Shield, Activity, Fingerprint, Network, MapPin, Phone, ExternalLink, X, Search, Menu, CheckCircle2, ChevronRight, Sun, Moon, SunMoon, LocateFixed } from 'lucide-react';
import { gsap } from '../lib/scroll';
const AnimatedAnalystScene = lazy(() => import('./AnimatedAnalystScene'));
import { profile, projects, skillCategories, experience, certifications, education, languages } from '../data/portfolio';
import './editorial.css';

const nav = [{label:'About',id:'about'},{label:'Expertise',id:'expertise'},{label:'Selected Work',id:'work'},{label:'Experience',id:'experience'},{label:'Contact',id:'contact'}];
const icons = [Activity,Shield,Fingerprint,Network,Shield,Activity];

function ProjectArtwork({index}:{index:number}) {
  return index===0
    ? <div className="ep-art ep-art--sentinel" aria-hidden="true"><div className="ep-art-laptop"><div className="ep-art-screen"><Shield size={58}/><span>ENDPOINT SECURITY</span><b>MONITORING LAB</b></div><div className="ep-art-base"/></div><div className="ep-art-sweep"/></div>
    : <div className="ep-art ep-art--sigma" aria-hidden="true"><div className="ep-sigma-orbit"/><div className="ep-sigma-cube"><Network size={54}/></div><div className="ep-sigma-ring"/></div>;
}

function HeroVisual({progressRef,theme}:{progressRef:React.MutableRefObject<number>;theme:'light'|'dark'}){return <div className="ep-hero-visual"><div className="ep-hero-glow"/><Suspense fallback={<div className="ep-3d-loading">Preparing the motion sequence...</div>}><AnimatedAnalystScene progressRef={progressRef} theme={theme}/></Suspense><div className="ep-scene-caption"><span/> CYBERSECURITY / SIGNAL ENVIRONMENT</div></div>}


type ThemeMode = 'auto' | 'light' | 'dark';
type SolarPoint = { latitude:number; longitude:number };
function solarEvent(date:Date, latitude:number, longitude:number, sunrise:boolean):Date|null {
 const rad=Math.PI/180;
 const day=Math.floor((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(date.getFullYear(),0,0))/86400000);
 const lngHour=longitude/15;
 const t=day+((sunrise?6:18)-lngHour)/24;
 const mean=(.9856*t)-3.289;
 const trueLon=((mean+1.916*Math.sin(mean*rad)+.020*Math.sin(2*mean*rad)+282.634)%360+360)%360;
 let rightAsc=Math.atan(.91764*Math.tan(trueLon*rad))/rad;
 rightAsc=((rightAsc%360)+360)%360;
 rightAsc+=(Math.floor(trueLon/90)*90)-(Math.floor(rightAsc/90)*90);
 rightAsc/=15;
 const sinDec=.39782*Math.sin(trueLon*rad);
 const cosDec=Math.cos(Math.asin(sinDec));
 const cosHour=(Math.cos(90.833*rad)-sinDec*Math.sin(latitude*rad))/(cosDec*Math.cos(latitude*rad));
 if(cosHour>1||cosHour< -1)return null;
 const hourAngle=(sunrise?360-Math.acos(cosHour)/rad:Math.acos(cosHour)/rad)/15;
 const localMean=hourAngle+rightAsc-(.06571*t)-6.622;
 const utcHour=((localMean-lngHour)%24+24)%24;
 let event=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())+utcHour*3600000);
 const wanted=date.getFullYear()+'-'+date.getMonth()+'-'+date.getDate();
 for(let i=0;i<2;i++){
  const key=event.getFullYear()+'-'+event.getMonth()+'-'+event.getDate();
  if(key===wanted)break;
  const eventDay=new Date(event.getFullYear(),event.getMonth(),event.getDate()).getTime();
  const wantedDay=new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime();
  event=new Date(event.getTime()+(eventDay<wantedDay?86400000:-86400000));
 }
 return event;
}
function isNightTime(date:Date, point:SolarPoint|null):boolean {
 if(point){
  const rise=solarEvent(date,point.latitude,point.longitude,true);
  const set=solarEvent(date,point.latitude,point.longitude,false);
  if(rise&&set)return date<rise||date>=set;
 }
 const h=date.getHours()+date.getMinutes()/60;
 return h<6.5||h>=18.5;
}
function requestLocation(setPoint:(value:SolarPoint)=>void,setStatus:(value:string)=>void){
 if(!navigator.geolocation){setStatus('Location is unavailable; using local time.');return;}
 setStatus('Checking daylight at your location...');
 navigator.geolocation.getCurrentPosition(
  pos=>{setPoint({latitude:pos.coords.latitude,longitude:pos.coords.longitude});setStatus('Auto theme follows local sunrise and sunset.');},
  ()=>setStatus('Location not shared; using local time.'),
  {enableHighAccuracy:false,maximumAge:3600000,timeout:9000}
 );
}
function ThemeControls({mode,onMode,hasLocation,onLocation,status}:{mode:ThemeMode;onMode:(v:ThemeMode)=>void;hasLocation:boolean;onLocation:()=>void;status:string}){
 return <div className="ep-theme-wrap">
  <div className="ep-theme-controls" role="group" aria-label="Appearance mode">
   <button className={mode==='auto'?'is-active':''} aria-pressed={mode==='auto'} onClick={()=>onMode('auto')} title="Automatically follow local daylight"><SunMoon size={14}/><span>Auto</span></button>
   <button className={mode==='light'?'is-active':''} aria-pressed={mode==='light'} onClick={()=>onMode('light')} title="Use light appearance"><Sun size={14}/><span>Light</span></button>
   <button className={mode==='dark'?'is-active':''} aria-pressed={mode==='dark'} onClick={()=>onMode('dark')} title="Use dark appearance"><Moon size={14}/><span>Dark</span></button>
  </div>
  <button className={hasLocation?'ep-daylight-button is-enabled':'ep-daylight-button'} onClick={onLocation} aria-label="Use this device location for sunrise and sunset theme changes" title={status}><LocateFixed size={15}/></button>
  <span className="ep-theme-status" aria-live="polite">{mode==='auto'?(hasLocation?'Daylight sync':'Local time'):mode==='light'?'Light mode':'Dark mode'}</span>
 </div>;
}

async function downloadResume(){
 const r=await fetch('/resume.pdf'); if(!r.ok) throw new Error('Resume file is unavailable.');
 const blob=await r.blob(); const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='Sandhya-Rani-Guntuku-Resume.pdf';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}

function Header({themeProps}:{themeProps:{mode:ThemeMode;onMode:(v:ThemeMode)=>void;hasLocation:boolean;onLocation:()=>void;status:string}}){
 const [open,setOpen]=useState(false);
 return <header className="ep-header"><a className="ep-brand" href="#top" aria-label="Back to top">SRG<span>.</span></a><nav className={open?'ep-nav-open':''} aria-label="Main navigation">{nav.map(n=><a key={n.id} href={'#'+n.id} onClick={()=>setOpen(false)}>{n.label}</a>)}</nav><ThemeControls {...themeProps}/><div className="ep-header-actions"><button className="ep-resume" onClick={()=>void downloadResume()}><Download size={15}/> Resume</button><button className="ep-menu-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button></div></header>;
}

function ProjectDialog({project,onClose}:{project:(typeof projects)[number]|null;onClose:()=>void}){
 useEffect(()=>{if(!project)return;const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',fn);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',fn);document.body.style.overflow='';}},[project,onClose]);
 if(!project)return null;
 return <div className="ep-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="ep-project-modal" role="dialog" aria-modal="true" aria-labelledby="ep-modal-title"><button className="ep-modal-close" onClick={onClose} aria-label="Close project details"><X/></button><div className="ep-modal-art"><ProjectArtwork index={projects.findIndex(p=>p.id===project.id)}/></div><div className="ep-modal-content"><p className="ep-project-meta">{project.index} / {project.kind} <span>{project.year}</span></p><h2 id="ep-modal-title">{project.title}</h2><p>{project.summary}</p><h3>What this project includes</h3><ul>{project.features.map(x=><li key={x}><CheckCircle2 size={15}/>{x}</li>)}</ul><h3>My implementation work</h3><ul>{project.contribution.map(x=><li key={x}><ChevronRight size={15}/>{x}</li>)}</ul><div className="ep-project-stack">{project.stack.map(x=><span key={x}>{x}</span>)}</div><div className="ep-project-actions"><a href={project.dashboardUrl||project.github} target="_blank" rel="noreferrer">Open live project <ExternalLink size={14}/></a>{project.github&&<a href={project.github} target="_blank" rel="noreferrer"><Github size={14}/> Source code</a>}</div></div></section></div>;
}

export default function EditorialPortfolio(){
 const hero=useRef<HTMLElement>(null),heroText=useRef<HTMLDivElement>(null),visual=useRef<HTMLDivElement>(null),heroProgress=useRef(0);
 const [selected,setSelected]=useState<(typeof projects)[number]|null>(null);
 const [skillQuery,setSkillQuery]=useState('');
 const [themeMode,setThemeMode]=useState<ThemeMode>(()=>{try{const saved=window.localStorage.getItem('srg-theme-mode');return saved==='light'||saved==='dark'||saved==='auto'?saved:'auto';}catch{return 'auto';}});
 const [clock,setClock]=useState(()=>new Date());
 const [solarPoint,setSolarPoint]=useState<SolarPoint|null>(null);
 const [themeStatus,setThemeStatus]=useState('Using device local time. Select the location icon to sync sunrise and sunset.');
 const effectiveTheme: 'light'|'dark'=themeMode==='auto'?(isNightTime(clock,solarPoint)?'dark':'light'):themeMode;
 const [scrollProgress,setScrollProgress]=useState(0);
 useEffect(()=>{const timer=window.setInterval(()=>setClock(new Date()),60000);return()=>window.clearInterval(timer);},[]);
 useEffect(()=>{try{window.localStorage.setItem('srg-theme-mode',themeMode);}catch{}},[themeMode]);
 useEffect(()=>{document.documentElement.dataset.theme=effectiveTheme;document.documentElement.style.colorScheme=effectiveTheme;document.documentElement.style.background=effectiveTheme==='dark'?'#111820':'#fbfaf8';document.body.style.background=effectiveTheme==='dark'?'#111820':'#fbfaf8';},[effectiveTheme]);
 useEffect(()=>{if(themeMode!=='auto'||!navigator.permissions)return;navigator.permissions.query({name:'geolocation' as PermissionName}).then(permission=>{if(permission.state==='granted')requestLocation(setSolarPoint,setThemeStatus);}).catch(()=>{});},[themeMode]);
 const filteredSkills=useMemo(()=>skillCategories.map(g=>({...g,skills:g.skills.filter(s=>(g.title+' '+g.blurb+' '+s).toLowerCase().includes(skillQuery.toLowerCase()))})).filter(g=>g.skills.length),[skillQuery]);
 useEffect(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||window.matchMedia('(max-width: 640px)').matches||!hero.current||!heroText.current||!visual.current)return;
  const ctx=gsap.context(()=>{
   gsap.timeline({scrollTrigger:{trigger:hero.current,start:'top top',end:'+=125%',scrub:.8,pin:true,anticipatePin:1,onUpdate:self=>{heroProgress.current=self.progress;}}})
    .to(heroText.current,{opacity:0,y:-46,scale:.97,ease:'none'},0)
    .to('.ep-handnote',{opacity:0,y:-15,ease:'none'},0);
  },hero);return()=>ctx.revert();
 },[]);
 useEffect(()=>{
  const onScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setScrollProgress(max>0?window.scrollY/max*100:0);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>window.removeEventListener('scroll',onScroll);
 },[]);
 return <div className="ep-site" id="top" data-theme={effectiveTheme}><div className="ep-scroll-progress" style={{transform:'scaleX('+scrollProgress/100+')'}}/><Header themeProps={{mode:themeMode,onMode:setThemeMode,hasLocation:!!solarPoint,onLocation:()=>requestLocation(setSolarPoint,setThemeStatus),status:themeStatus}}/>
 <main>
  <section className="ep-hero" ref={hero} aria-label="Introduction"><div className="ep-hero-copy" ref={heroText}><p className="ep-kicker">CYBERSECURITY / SECURITY OPERATIONS <span/></p><h1>Investigate.<br/>Understand.<br/><em>Secure.</em></h1><p className="ep-name">{profile.name}</p><p className="ep-role">SOC Analyst <i/><MapPin size={15}/>{profile.location}</p><p className="ep-availability">{profile.availability}</p><a className="ep-scroll" href="#about"><span className="ep-scroll-icon"><ArrowDown size={15}/></span> SCROLL TO EXPLORE</a><p className="ep-handnote">Evidence before<br/>assumptions.</p></div><div className="ep-hero-art-wrap" ref={visual}><HeroVisual progressRef={heroProgress} theme={effectiveTheme}/></div><div className="ep-hero-index">CYBERSECURITY &amp; SOC ANALYST <span>01 - 06</span></div></section>

  <section className="ep-overview-grid"><article className="ep-overview-about" id="about"><p className="ep-section-no">01. <span/></p><h2>Security is a process<br/>of asking <em>better</em><br/>questions.</h2><p>{profile.summary}</p><a className="ep-text-link" href="#experience">Explore my journey <ArrowUpRight size={15}/></a><div className="ep-about-art"><div className="ep-about-monogram">SRG<span>.</span></div><div className="ep-about-red-block"/></div></article>
  <section className="ep-overview-work" id="work"><div className="ep-overview-heading"><p>SELECTED WORK <span/></p><a href="#all-projects">View all projects <ArrowUpRight size={14}/></a></div><div className="ep-mini-projects">{projects.map((p,i)=><article className="ep-mini-project" key={p.id}><button className="ep-art-button" onClick={()=>setSelected(p)} aria-label={'View '+p.title+' details'}><ProjectArtwork index={i}/></button><h3>{p.title}</h3><p>{p.kind}</p><button className="ep-mini-arrow" onClick={()=>setSelected(p)} aria-label={'View '+p.title+' details'}><ArrowUpRight size={18}/></button></article>)}</div></section>
  <aside className="ep-overview-journey"><div className="ep-overview-heading"><p>MY JOURNEY <span/></p></div><ol>{experience.map(item=><li key={item.company+item.role}><i/><b>{item.role}</b><small>{item.period}</small></li>)}</ol><p className="ep-journey-note">SOC operations - technical support - trust &amp; safety</p></aside></section>

  <section className="ep-expertise" id="expertise"><div className="ep-section-head"><div><p className="ep-section-no">02. <span/></p><h2>Tools, thinking<br/>&amp; <em>technique.</em></h2></div><p className="ep-section-aside">Search the skills and technologies listed in the resume. Familiarity and awareness areas remain explicitly labelled.</p></div><label className="ep-skill-search"><Search size={17}/><input value={skillQuery} onChange={e=>setSkillQuery(e.target.value)} placeholder="Search tools, methods or capabilities..." aria-label="Search skills"/>{skillQuery&&<button onClick={()=>setSkillQuery('')}>Clear</button>}</label><div className="ep-skill-grid">{filteredSkills.map((group)=>{const Icon=icons[skillCategories.findIndex(g=>g.id===group.id)]||Shield;return <article className="ep-skill" key={group.id}><div className="ep-skill-top"><span>{group.index}</span><Icon size={22}/></div><h3>{group.title}</h3><p>{group.blurb}</p><ul>{group.skills.map(s=><li key={s}>{s}</li>)}</ul></article>})}</div>{filteredSkills.length===0&&<p className="ep-no-results">No matching skill found. Try a broader term.</p>}</section>

  <section className="ep-work-detail" id="all-projects"><div className="ep-section-head"><div><p className="ep-section-no">03. <span/></p><h2>Selected <em>work.</em></h2></div><p className="ep-section-aside">Independent technical projects. Test counts are project validation results-not production SOC performance metrics. Select a project to open its interactive case study.</p></div><div className="ep-project-list">{projects.map((p,i)=><article className="ep-project" key={p.id}><button className="ep-project-art-link" onClick={()=>setSelected(p)} aria-label={'Open '+p.title+' case study'}><ProjectArtwork index={i}/><span className="ep-art-open"><ArrowUpRight size={18}/></span></button><div className="ep-project-copy"><p className="ep-project-meta">0{i+1} / {p.kind}<span>{p.year}</span></p><h3>{p.title}</h3><p className="ep-project-summary">{p.summary}</p><div className="ep-project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="ep-project-metrics">{p.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><div className="ep-project-actions"><button onClick={()=>setSelected(p)}>Explore case study <ArrowUpRight size={14}/></button><a href={p.github} target="_blank" rel="noreferrer"><Github size={14}/> Source code</a></div></div></article>)}</div></section>

  <section className="ep-experience" id="experience"><div className="ep-experience-intro"><p className="ep-section-no">04. <span/></p><h2>Professional<br/><em>experience.</em></h2><p className="ep-section-aside">Security operations, technical support and trust-and-safety experience, in resume order.</p><p className="ep-availability-note">{profile.availability}</p></div><div className="ep-timeline">{experience.map((item,i)=><article key={item.company+item.role}><div className="ep-timeline-index">0{i+1}</div><div className="ep-timeline-main"><p className="ep-company">{item.company}<span>{item.tag}</span></p><h3>{item.role}</h3><p className="ep-period">{item.period}{item.note&&<span className="ep-period-note"> · {item.note}</span>}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></article>)}</div></section>

  <section className="ep-credentials"><div className="ep-credential-column"><p className="ep-section-no">05. <span/></p><h2>Credentials &amp;<br/><em>education.</em></h2><h3>Certifications &amp; training</h3><ul className="ep-cert-list">{certifications.map(c=><li key={c.name}><span>{c.name}</span><small>{c.detail||'Status as stated in resume'}</small><b className={c.status==='In progress'?'ep-inprogress':''}>{c.status}</b></li>)}</ul></div><div className="ep-education-column"><h3>Education</h3><h4>{education.degree}</h4><p>{education.institution}</p><div className="ep-education-meta"><span>{education.year}</span><strong>{education.result}</strong></div><h3>Languages</h3><div className="ep-language-list">{languages.map(l=><span key={l}>{l}</span>)}</div></div></section>

  <section className="ep-contact" id="contact"><p className="ep-section-no">06. <span/></p><h2>Let's build<br/>something <em>secure.</em></h2><p className="ep-contact-lead">For cybersecurity opportunities, project discussions and professional connections.</p><a className="ep-email" href={'mailto:'+profile.email}>{profile.email}<ArrowUpRight size={22}/></a><div className="ep-contact-links"><a href={'tel:'+profile.phone.replaceAll(' ','')}><Phone size={16}/>{profile.phone}</a><a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a><a href={'mailto:'+profile.email}><Mail size={16}/>Email</a><button onClick={()=>void downloadResume()}><Download size={16}/>Download resume</button></div><div className="ep-contact-qr"><img src="/portfolio-qr.png" alt="QR code linking to Sandhya Rani Guntuku's portfolio" loading="lazy"/><div><span className="ep-qr-kicker">TAKE THE PORTFOLIO WITH YOU</span><strong>Scan to explore my work</strong><p>Opens the live portfolio, selected projects and contact details.</p></div></div><footer><span>Copyright {new Date().getFullYear()} {profile.name}</span><a href="#top">BACK TO TOP</a><span>DESIGNED FOR CLARITY. BUILT FOR SECURITY.</span></footer></section>
 </main><ProjectDialog project={selected} onClose={()=>setSelected(null)}/></div>;
}