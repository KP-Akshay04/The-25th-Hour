import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'
export default function CTA() {
  const reduce=useReducedMotion()
  return <section id="cta" className="relative isolate overflow-hidden bg-[#171411] text-[#F5F0E8]">
    <motion.div aria-hidden className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full" style={{background:'radial-gradient(circle,rgba(244,81,30,.28),transparent 68%)'}} animate={reduce?undefined:{scale:[1,1.12,1],opacity:[.65,1,.65]}} transition={{duration:8,repeat:Infinity,ease:'easeInOut'}}/>
    <div aria-hidden className="absolute inset-0 opacity-[.12]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)',backgroundSize:'72px 72px'}}/>
    <div className="relative mx-auto grid min-h-[68svh] max-w-[1320px] items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
      <div><Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#FF9A73]"><span className="h-px w-9 bg-[#F4511E]"/> Your next chapter starts now</p><h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[.86] tracking-[-.08em]">MAKE ROOM<br/>FOR <span className="text-[#F4511E]">MORE.</span></h2></Reveal><Reveal delay={.15}><p className="mt-7 max-w-md text-base leading-relaxed text-white/60">Don't postpone your dreams. Give them an extra hour.</p><a href="/dashboard" className="btn mt-9 !bg-[#F4511E] !text-white hover:!bg-[#FF7043]">Enter your 25th hour ↗</a></Reveal></div>
      <Reveal delay={.2} className="relative mx-auto w-full max-w-md"><div className="relative aspect-square rounded-full border border-white/15 p-8"><div className="absolute inset-8 rounded-full border border-[#F4511E]/50"/><div className="absolute inset-16 rounded-full border border-white/10"/><div className="absolute inset-0 grid place-items-center"><span className="font-display text-[clamp(8rem,22vw,15rem)] font-bold leading-none tracking-[-.1em] text-[#F4511E]">25</span></div><span className="absolute right-5 top-8 h-3 w-3 rounded-full bg-[#F4511E] shadow-[0_0_24px_8px_rgba(244,81,30,.55)]"/></div></Reveal>
    </div>
  </section>
}
