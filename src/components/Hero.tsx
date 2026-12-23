import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { scrollToId } from '../lib/scroll';
import SecurityVisual from './SecurityVisual';

export default function Hero({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion();
  const show = ready || reduce;
  return (
    <section id="home" className="cyber-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden px-4 pt-28 md:px-8 md:pt-32" aria-label="Introduction">
      <div aria-hidden="true" className="cyber-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 -z-10 h-[70vh] w-[65vw] rounded-full bg-sky-500/10 blur-[110px]" />
      <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 pb-12 lg:grid-cols-[1.04fr_.96fr] lg:gap-8">
        <motion.div initial={{opacity:0,y:24}} animate={show?{opacity:1,y:0}:{}} transition={{duration:.9,ease:[.16,1,.3,1]}}>
          <span className="cyber-kicker">Cybersecurity portfolio / Security operations</span>
          <p className="mt-8 font-mono text-xs tracking-[.2em] text-slate-400 uppercase">{profile.name}</p>
          <h1 className="cyber-headline mt-5 text-[clamp(4rem,8.4vw,8.7rem)]">
            <span className="block">DEFEND.</span><span className="block">DETECT.</span><span className="line-two block">RESPOND.</span>
          </h1>
          <p className="mt-8 flex items-center text-[clamp(1.1rem,2vw,1.65rem)] font-serif italic text-slate-200"><span className="cyber-rule" /> Security through signal, not noise.</p>
          <div className="mt-8"><p className="font-mono text-sm font-semibold tracking-[.34em] text-white">SOC ANALYST</p><p className="mt-3 max-w-[44rem] text-sm leading-7 text-slate-300 md:text-base">Security operations, endpoint telemetry and defensive-security projects focused on making detections testable and investigations easier to follow.</p></div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" onClick={e=>{e.preventDefault();scrollToId('projects')}} className="inline-flex items-center gap-3 rounded-full bg-[#ff304b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#ff5268]">Explore security work <ArrowDownRight size={16}/></a>
            <a href={profile.resume} download className="inline-flex items-center gap-3 rounded-full border border-slate-600 px-6 py-3.5 text-sm text-white transition hover:border-sky-400 hover:text-sky-200">Download résumé <ArrowUpRight size={15}/></a>
          </div>
          <div className="mt-7 flex items-center gap-6 text-xs text-slate-400">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sky-300"><Github size={14}/> GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sky-300"><Linkedin size={14}/> LinkedIn</a><span className="hidden sm:inline">{profile.location}</span>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,x:28}} animate={show?{opacity:1,x:0}:{}} transition={{duration:1.1,delay:.15,ease:[.16,1,.3,1]}}><SecurityVisual/></motion.div>
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-sky-950 py-5 font-mono text-[9px] tracking-[.18em] text-slate-500 uppercase"><span>Collect · Detect · Validate · Investigate</span><button type="button" onClick={()=>scrollToId('about')} className="text-slate-300 hover:text-white">Scroll to explore ↓</button></div>
    </section>
  );
}
