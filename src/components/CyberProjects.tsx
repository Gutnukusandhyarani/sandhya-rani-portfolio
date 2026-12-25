import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectVisual from './ProjectVisual';
import SectionLabel from './ui/SectionLabel';
import Reveal from './ui/Reveal';

export default function CyberProjects() {
  return (
    <section id="projects" className="relative px-4 py-24 md:px-8 md:py-32" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div><SectionLabel index="03">Selected security work</SectionLabel><h2 id="projects-title" className="mt-6 text-[clamp(2.3rem,5vw,4.8rem)] leading-[.95] font-medium tracking-[-.05em]">Systems built to <span className="font-serif italic cyber-accent">make signals useful.</span></h2></div>
          <p className="max-w-[36ch] text-sm leading-7 text-muted md:text-right">Independent defensive-security projects covering endpoint telemetry, detection validation and repeatable analyst workflows.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p,i)=><Reveal key={p.id} delay={i*.08}><article className="cyber-project-card group h-full overflow-hidden rounded-md">
            <a href={p.dashboardUrl || p.github} target="_blank" rel="noreferrer" className="cyber-project-art relative block aspect-[16/9] overflow-hidden" aria-label={`Open ${p.title} project`}><div className="absolute inset-0 opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"><ProjectVisual motif={p.motif} cover/></div><span className="absolute left-4 top-4 rounded-full border border-sky-700/70 bg-[#04111e]/90 px-3 py-1 font-mono text-[9px] tracking-[.16em] text-sky-200">PROJECT 0{i+1}</span><span className="absolute bottom-4 right-4 rounded-full bg-[#ff304b] p-2 text-white"><ArrowUpRight size={17}/></span></a>
            <div className="p-6 md:p-8"><div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] tracking-[.16em] text-sky-300 uppercase"><span>{p.kind}</span><span>{p.year}</span></div><h3 className="mt-3 text-3xl font-semibold tracking-[-.04em]">{p.title}</h3><p className="mt-4 max-w-[70ch] text-sm leading-7 text-slate-300">{p.summary}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-sky-950 py-4 sm:grid-cols-4">{p.metrics.map(m=><div key={m.label}><p className="text-2xl font-semibold tracking-[-.04em] text-white">{m.value}</p><p className="mt-1 text-[10px] leading-4 text-slate-400">{m.label}</p></div>)}</div>
              <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map(s=><li key={s} className="cyber-skill-chip rounded-full px-3 py-1 font-mono text-[10px] text-slate-300">{s}</li>)}</ul>
              <div className="mt-7 flex flex-wrap gap-5 text-sm">{p.dashboardUrl && <a href={p.dashboardUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-rose-400 hover:text-rose-300">Live dashboard <ArrowUpRight size={14}/></a>}{p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300"><Github size={14}/> Source code <ArrowUpRight size={13}/></a>}</div>
            </div>
          </article></Reveal>)}
        </div>
        <p className="mt-5 font-mono text-[9px] tracking-[.13em] text-slate-500 uppercase">Project test results and local fixtures are engineering checks, not production SOC performance metrics.</p>
      </div>
    </section>
  );
}
