import {useEffect,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {Rocket,BookOpen,Heart,Sprout,Play,Pause,RotateCcw,ArrowUpRight} from 'lucide-react'
import Reveal from './Reveal.jsx'
const TOTAL=3600
const options=[
 {id:'dreams',label:'Pursue Dreams',icon:Rocket,msg:'Sixty minutes is enough to take the first real step. Start the thing you keep postponing.'},
 {id:'learning',label:'Learning',icon:BookOpen,msg:'One focused hour a day adds up. Pick a skill and give it your full attention.'},
 {id:'family',label:'Family Time',icon:Heart,msg:'Put the phone down. An hour with the people you love is never wasted.'},
 {id:'growth',label:'Self Growth',icon:Sprout,msg:'Walk, write, breathe, reflect. Invest this hour in who you are becoming.'}
]
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`
export default function Experience(){
 const[sel,setSel]=useState(options[0]),[left,setLeft]=useState(TOTAL),[running,setRunning]=useState(false)
 useEffect(()=>{if(!running)return;const id=setInterval(()=>setLeft(l=>l<=1?0:l-1),1000);return()=>clearInterval(id)},[running])
 useEffect(()=>{if(left===0)setRunning(false)},[left])
 const done=left===0,C=2*Math.PI*130,reset=()=>{setRunning(false);setLeft(TOTAL)}
 return <section id="experience" className="bg-[#F5F0E8] text-[#171411]">
  <div className="section">
   <Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#8A7C70]"><span className="h-px w-9 bg-[#F4511E]"/> Try the experience</p><h2 className="h-section max-w-4xl">YOUR EXTRA HOUR.<br/><span className="text-[#F4511E]">YOUR RULES.</span></h2><p className="mt-6 max-w-xl text-base leading-relaxed text-[#70665E]">Choose what matters. Set aside a little time. See what one intentional hour can make possible.</p></Reveal>
   <Reveal delay={.12}><div className="mt-12 grid gap-8 overflow-hidden rounded-[2rem] bg-[#171411] p-5 text-[#F5F0E8] shadow-[0_35px_90px_-50px_rgba(0,0,0,.55)] sm:p-9 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
    <div className="grid place-items-center rounded-[1.5rem] bg-[#211D19] px-4 py-8"><div className="relative aspect-square w-full max-w-[21rem]"><svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden><circle cx="150" cy="150" r="130" fill="none" stroke="#39312B" strokeWidth="5"/><circle cx="150" cy="150" r="130" fill="none" stroke={done?'#FF8A60':'#F4511E'} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-left/TOTAL)} style={{transition:'stroke-dashoffset 1s linear,stroke .5s',filter:'drop-shadow(0 0 7px rgba(244,81,30,.55))'}}/></svg><div className="absolute inset-0 grid content-center text-center"><p className="font-display text-[clamp(3rem,12vw,5rem)] font-bold leading-none tracking-[-.07em] tabular-nums" role="timer" aria-label={`${fmt(left)} remaining`}>{fmt(left)}</p><p className="mt-3 text-[10px] uppercase tracking-[.2em] text-white/45">{done?'Hour complete':running?'In progress':'Ready when you are'}</p></div></div><div className="mt-7 flex flex-wrap justify-center gap-3">{!running?<button className="btn !bg-[#F4511E] !text-white" onClick={()=>{if(done)setLeft(TOTAL);setRunning(true)}}><Play size={17}/>{left<TOTAL&&!done?'Resume':'Start the hour'}</button>:<button className="btn !bg-[#F4511E] !text-white" onClick={()=>setRunning(false)}><Pause size={17}/>Pause</button>}<button className="btn !border-white/20 !text-white/75 hover:!border-[#F4511E]" onClick={reset} disabled={left===TOTAL&&!running}><RotateCcw size={17}/>Reset</button></div></div>
    <div className="flex flex-col justify-center py-3"><p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#FF8A60]">Choose your focus</p><div role="radiogroup" aria-label="Choose how to spend your extra hour" className="grid grid-cols-2 gap-3">{options.map(o=>{const on=sel.id===o.id,Icon=o.icon;return <button key={o.id} role="radio" aria-checked={on} onClick={()=>setSel(o)} className={`flex min-h-[105px] flex-col justify-between rounded-2xl border p-4 text-left transition duration-300 ${on?'border-[#F4511E] bg-[#F4511E]/15 shadow-[0_0_28px_-12px_rgba(244,81,30,.8)]':'border-white/10 bg-white/[.025] hover:border-white/30'}`}><Icon size={21} className={on?'text-[#FF8A60]':'text-white/50'}/><span className="mt-4 text-sm font-semibold">{o.label}</span></button>})}</div>
     <div className="mt-7 min-h-[8rem] border-l-2 border-[#F4511E] pl-5" aria-live="polite"><AnimatePresence mode="wait"><motion.div key={sel.id+done} initial={{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}} transition={{duration:.3}}><p className="font-display text-xl font-medium leading-snug sm:text-2xl">{done?`That's your hour of ${sel.label.toLowerCase()}. What will you do with the next one?`:sel.msg}</p></motion.div></AnimatePresence></div>
     <p className="mt-5 text-[11px] leading-relaxed text-white/35">A demonstration timer for a fictional concept. It runs only when you press Start and does not create extra time.</p>
    </div>
   </div></Reveal>
  </div>
 </section>
}
