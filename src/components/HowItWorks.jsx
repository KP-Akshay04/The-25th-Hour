import {motion,useReducedMotion} from 'framer-motion'
import Reveal from './Reveal.jsx'
const steps=[['01','Add a task','Choose one important activity you have been postponing.'],['02','Choose your focus','Give it a place in your day and decide what deserves your attention.'],['03','Start your session','Track the time you actually spend and build meaningful progress.']]
export default function HowItWorks(){
 const reduce=useReducedMotion()
 return <section id="about" className="bg-[#EAE1D6] text-[#171411]">
  <div className="section">
   <Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#8A7C70]"><span className="h-px w-9 bg-[#F4511E]"/> The simple ritual</p><h2 className="h-section max-w-4xl">A SIMPLE PROCESS.<br/><span className="text-[#F4511E]">A BIG IMPACT.</span></h2></Reveal>
   <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8"><motion.div aria-hidden className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-[#F4511E] to-[#171411]/10 md:left-0 md:top-[1.35rem] md:h-px md:w-full md:origin-left md:bg-gradient-to-r" initial={reduce?false:{scaleY:0,scaleX:0}} whileInView={{scaleY:1,scaleX:1}} viewport={{once:true}} transition={{duration:1.4}}/>{steps.map(([n,t,d],i)=><Reveal key={n} delay={i*.12} className="relative pl-16 md:pl-0 md:pt-16"><span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-[#F4511E] font-display text-sm font-bold text-white shadow-[0_8px_22px_-10px_rgba(244,81,30,.9)]">{n}</span><h3 className="font-display text-2xl font-bold">{t}</h3><p className="mt-2 max-w-xs text-sm leading-relaxed text-[#766C63]">{d}</p></Reveal>)}</div>
  </div>
 </section>
}
