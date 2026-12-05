import { Rocket,BookOpen,Hammer,Heart,ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
const items=[
 {icon:Rocket,title:'Pursue your dreams',text:'Build the future you have always imagined.',tag:'01'},
 {icon:BookOpen,title:'Learn something new',text:'Give curiosity the time and attention it deserves.',tag:'02'},
 {icon:Hammer,title:'Build something meaningful',text:'Turn the idea in your head into something real.',tag:'03'},
 {icon:Heart,title:'Be there for your people',text:'Make memories with the people who matter.',tag:'04'}
]
export default function Dreams(){
 return <section id="possibilities" className="bg-[#171411] text-[#F5F0E8]">
  <div className="section">
   <Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#FF9A73]"><span className="h-px w-9 bg-[#F4511E]"/> What could you do with an hour?</p><h2 className="h-section max-w-4xl">MAKE TIME FOR<br/><span className="text-[#F4511E]">WHAT MOVES YOU.</span></h2></Reveal>
   <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map((item,i)=>{const Icon=item.icon;return <Reveal key={item.tag} delay={i*.08}><article className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#211D19] p-6 transition duration-500 hover:-translate-y-2 hover:border-[#F4511E]/70 sm:min-h-[340px]"><span className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#F4511E]/10 blur-3xl transition group-hover:bg-[#F4511E]/30"/><div className="relative flex items-start justify-between"><span className="font-display text-xs tracking-[.2em] text-white/40">{item.tag} / 04</span><Icon size={28} strokeWidth={1.4} className="text-[#FF8A60]"/></div><div className="relative"><h3 className="font-display text-2xl font-semibold leading-tight">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p><div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-[9px] font-bold uppercase tracking-[.18em] text-[#FF8A60]"><span>Make it count</span><ArrowUpRight size={16}/></div></div></article></Reveal>})}</div>
  </div>
 </section>
}
