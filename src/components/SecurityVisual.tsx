import { motion, useReducedMotion } from 'framer-motion';
import { Activity, AlertTriangle, Fingerprint } from 'lucide-react';

const signals = [
  { label:'Endpoint telemetry', value:'NORMALIZED', color:'blue' },
  { label:'Detection rules', value:'VALIDATION READY', color:'red' },
  { label:'Investigation evidence', value:'PRESERVED', color:'blue' },
];
const events = [
  { time:'14:02:18', source:'linux.auth', event:'SSH authentication event', level:'HIGH' },
  { time:'14:03:06', source:'windows.security', event:'Security event normalized', level:'INFO' },
  { time:'14:04:42', source:'file.integrity', event:'Baseline comparison', level:'LOW' },
];

export default function SecurityVisual() {
  const reduce=useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[680px]" aria-label="Illustrative security operations dashboard">
      <div className="absolute -inset-10 rounded-full bg-sky-500/10 blur-3xl"/>
      <div className="cyber-blue-glow relative overflow-hidden rounded-lg border border-sky-900/80 bg-[#04111e]/95 shadow-2xl">
        <div className="flex items-center justify-between border-b border-sky-900/80 px-4 py-3"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]"/><span className="font-mono text-[9px] tracking-[.2em] text-slate-300">SECURITY OPERATIONS VIEW</span></div><span className="font-mono text-[8px] tracking-[.15em] text-slate-500">ILLUSTRATIVE / LAB CONCEPT</span></div>
        <div className="grid grid-cols-3 gap-px bg-sky-950">{signals.map((s,i)=><div key={s.label} className="bg-[#061725] px-3 py-4 md:px-4"><div className="mb-3 flex items-center gap-2 text-sky-300">{i===0?<Activity size={15}/>:i===1?<AlertTriangle size={15}/>:<Fingerprint size={15}/>}<span className="font-mono text-[8px] tracking-[.14em]">{s.label}</span></div><p className={`font-mono text-[8px] tracking-[.08em] ${s.color==='red'?'text-rose-400':'text-sky-100'}`}>{s.value}</p></div>)}</div>
        <div className="grid gap-4 p-4 md:grid-cols-[1.15fr_.85fr] md:p-5">
          <div><div className="mb-3 flex items-center justify-between"><span className="font-mono text-[9px] tracking-[.18em] text-slate-300">EVENT STREAM</span><span className="font-mono text-[8px] text-slate-500">SAMPLE VIEW</span></div><div className="space-y-2">{events.map((e,i)=><motion.div key={e.time} animate={reduce?undefined:{opacity:[.72,1,.72]}} transition={{duration:4+i,repeat:Infinity,delay:i*.6}} className="grid grid-cols-[58px_1fr_auto] gap-2 border border-sky-950 bg-[#071a29] px-2.5 py-3"><span className="font-mono text-[8px] text-slate-500">{e.time}</span><span><span className="block font-mono text-[8px] text-sky-300">{e.source}</span><span className="mt-1 block text-[10px] text-slate-200">{e.event}</span></span><span className={`font-mono text-[8px] ${e.level==='HIGH'?'text-rose-400':'text-slate-400'}`}>{e.level}</span></motion.div>)}</div><p className="mt-3 font-mono text-[8px] tracking-[.12em] text-slate-500">COLLECT → NORMALIZE → DETECT</p></div>
          <div className="relative min-h-[230px] overflow-hidden rounded border border-sky-950 bg-[#061725] p-3"><div className="flex justify-between"><span className="font-mono text-[9px] tracking-[.16em] text-slate-300">SIGNAL CORRELATION</span><span className="font-mono text-[8px] text-slate-500">CONCEPT</span></div><div className="absolute inset-0 top-9 cyber-grid opacity-50"/><svg viewBox="0 0 280 200" className="absolute inset-x-0 top-12 h-[190px] w-full" role="img" aria-label="Illustrative connected security signal nodes"><g fill="none" stroke="#1678a8" strokeWidth="1.2" opacity=".8"><path d="M42 60 Q100 15 135 80 T235 45"/><path d="M42 60 Q70 140 140 120 T235 155"/><path d="M135 80 L140 120 L235 45"/><path d="M42 60 L140 120"/></g>{[[42,60],[135,80],[140,120],[235,45],[235,155]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===2?16:10} fill={i===2?'#7f172b':'#083b5a'} stroke={i===2?'#ff304b':'#38bdf8'} strokeWidth="1.5"/><circle cx={x} cy={y} r="3" fill={i===2?'#ff6479':'#7dd3fc'}/></g>)}<circle cx="140" cy="120" r="25" fill="none" stroke="#ff304b" opacity=".5" className={reduce?'':'cyber-pulse'}/></svg><div className="absolute bottom-3 left-3 right-3 flex items-center justify-between border-t border-sky-950 pt-2 font-mono text-[8px] text-slate-500"><span>TELEMETRY</span><span className="text-rose-400">SIGNAL PATH</span><span>DETECTION</span></div></div>
        </div>
        <div className="flex items-center justify-between border-t border-sky-900/80 px-4 py-3"><span className="font-mono text-[8px] tracking-[.14em] text-slate-500">DEFENSIVE SECURITY PORTFOLIO</span><span className="font-mono text-[8px] tracking-[.14em] text-sky-300">LAB / SAMPLE DATA</span></div>
      </div>
    </div>
  );
}
